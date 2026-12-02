import { diffMs } from "@/lib/clock";
import { formatCopy } from "@/lib/copy";
/**
 * 顯示格式（設計計畫 §8.4、004 AC-20）：Asia/Taipei、24 小時制（h23，午夜為 00:xx）、星期、NT$。
 * PM0 只放骨架與最常用的兩個函式；完整格式（期限、截止到秒、短碼）於 PM1 補齊並加單元測試。
 */

const TZ = "Asia/Taipei";
const yearOnly = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric" });

const dateTimeParts = new Intl.DateTimeFormat("zh-TW", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "narrow",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function parts(iso: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const p of dateTimeParts.formatToParts(new Date(iso))) out[p.type] = p.value;
  return out;
}

/** 2026/10/10（六）21:30；withSeconds 時為 21:30:00。 */
export function formatTaipeiDateTime(iso: string, opts: { withSeconds?: boolean; withWeekday?: boolean } = {}): string {
  const p = parts(iso);
  const time = opts.withSeconds ? `${p.hour}:${p.minute}:${p.second}` : `${p.hour}:${p.minute}`;
  const separator = opts.withWeekday === false ? " " : `（${p.weekday}）`;
  return `${p.year}/${p.month}/${p.day}${separator}${time}`;
}

/** NT$ 2,400（整數元）。 */
export function formatNtd(amount: number): string {
  return `NT$ ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatTaipeiDate(iso: string): string {
  const p = parts(iso);
  return `${p.year}/${p.month}/${p.day}（${p.weekday}）`;
}
export function formatTaipeiYear(iso: string): string {
  return yearOnly.format(new Date(iso));
}
export function formatDeadline(iso: string): string {
  return formatTaipeiDateTime(iso, { withSeconds: true });
}
export function formatExpiry({ endsAt, now }: { endsAt: string | null; now: string }): string {
  if (endsAt === null) return formatCopy.permanent;
  if (diffMs(endsAt, now) <= 0) return formatCopy.expired;
  return formatCopy.viewUntil(formatTaipeiDateTime(endsAt));
}
export function formatDurationDays(days: 30 | 60 | 90 | null): string {
  return days === null ? formatCopy.permanent : formatCopy.days(days);
}
export function formatShortCode(code: string): string { return `#${code.toUpperCase()}`; }
export function isValidShortCode(code: string): boolean { return /^[2-9A-HJKMNP-TV-Z]{6}$/i.test(code); }

/** 檔案大小：未滿 1 MB 顯示「N KB」（四捨五入，最少 1）；其餘「N.N MB」（小數一位）。 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
