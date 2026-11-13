/**
 * Clock：原型的時間唯一來源（ctx.now）。
 * ESLint `proto/no-direct-time` 只允許本檔與 lib/format/** 直接使用 Date／Intl.DateTimeFormat。
 * 伺服端由 cookie `proto_now` 建立 ctx.now；缺省或格式錯誤時用預設模擬時間。
 */

/** 預設模擬時間（工作計畫 §4.2、§7.1）：2026/10/10（六）21:30 台北時間。 */
export const DEFAULT_PROTO_NOW = "2026-10-10T21:30:00+08:00";

export const PROTO_NOW_COOKIE = "proto_now";

export interface Clock {
  /** 目前模擬時間，ISO 8601 字串（含時區位移）。 */
  now(): string;
}

export function fixedClock(iso: string): Clock {
  return { now: () => iso };
}

const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/;

/** 驗證並回傳 cookie 帶來的模擬時間；無效時回傳預設值。 */
export function resolveProtoNow(cookieValue: string | undefined | null): string {
  if (!cookieValue) return DEFAULT_PROTO_NOW;
  const value = decodeURIComponent(cookieValue).trim();
  if (!ISO_WITH_OFFSET.test(value)) return DEFAULT_PROTO_NOW;
  if (Number.isNaN(new Date(value).getTime())) return DEFAULT_PROTO_NOW;
  return value;
}

/** 是否與預設模擬時間為同一時刻（決定頁首是否強調「目前為模擬時間」）。 */
export function isDefaultProtoNow(iso: string): boolean {
  return new Date(iso).getTime() === new Date(DEFAULT_PROTO_NOW).getTime();
}

/** 兩個 ISO 時刻比較（毫秒差，a − b）。 */
export function diffMs(a: string, b: string): number {
  return new Date(a).getTime() - new Date(b).getTime();
}

const TAIPEI_OFFSET = "+08:00";
const TAIPEI_OFFSET_MS = 8 * 60 * 60 * 1000;

/** 取得某時刻在台北時區的日期（YYYY-MM-DD）。台灣無日光節約時間，固定 +08:00。 */
export function taipeiDate(iso: string): string {
  const shifted = new Date(new Date(iso).getTime() + TAIPEI_OFFSET_MS);
  return shifted.toISOString().slice(0, 10);
}

/** 台北日期加 N 天後當日 23:59:59（+08:00）。供 lib/rules 付款截止計算使用。 */
export function taipeiEndOfDayAfter(iso: string, days: number): string {
  const [y, m, d] = taipeiDate(iso).split("-").map(Number) as [number, number, number];
  const base = new Date(Date.UTC(y, m - 1, d + days));
  return `${base.toISOString().slice(0, 10)}T23:59:59${TAIPEI_OFFSET}`;
}

/** 固定天數，不讀取系統時間。 */
export function addDaysIso(iso: string, days: number): string {
  return new Date(new Date(iso).getTime() + days * 86400000).toISOString();
}
export function isBefore(a: string, b: string): boolean { return diffMs(a, b) < 0; }
export function isAfter(a: string, b: string): boolean { return diffMs(a, b) > 0; }
export function isWithinLastHours(now: string, deadline: string, hours: number): boolean {
  const remaining = diffMs(deadline, now);
  return remaining > 0 && remaining <= hours * 3600000;
}

/** 固定小時數，不讀取系統時間。 */
export function addHoursIso(iso: string, hours: number): string {
 return new Date(new Date(iso).getTime() + hours * 3600000).toISOString();
}
