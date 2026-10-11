/**
 * 顯示格式（設計計畫 §8.4、004 AC-20）：Asia/Taipei、24 小時制（h23，午夜為 00:xx）、星期、NT$。
 * PM0 只放骨架與最常用的兩個函式；完整格式（期限、截止到秒、短碼）於 PM1 補齊並加單元測試。
 */

const TZ = "Asia/Taipei";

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
export function formatTaipeiDateTime(iso: string, opts: { withSeconds?: boolean } = {}): string {
  const p = parts(iso);
  const time = opts.withSeconds ? `${p.hour}:${p.minute}:${p.second}` : `${p.hour}:${p.minute}`;
  return `${p.year}/${p.month}/${p.day}（${p.weekday}）${time}`;
}

/** NT$ 2,400（整數元）。 */
export function formatNtd(amount: number): string {
  return `NT$ ${Math.round(amount).toLocaleString("en-US")}`;
}
