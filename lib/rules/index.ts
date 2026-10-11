/**
 * 規則示範純函式（工作計畫 §4.1 lib/rules）。只吃 ISO 字串、只回 ISO 字串，不讀系統時間。
 * PM0：付款截止；授權期限計算（entitlement-cases）於 PM3／PM4 補。
 */
import { taipeiEndOfDayAfter } from "@/lib/clock";

/** 付款截止：訂單成立日（台北）起算第 7 日 23:59:59（例：10/09 成立 → 10/16 23:59:59）。 */
export function paymentDeadlineAt(createdAtIso: string): string {
  return taipeiEndOfDayAfter(createdAtIso, 7);
}

export * from "./phone";
export * from "./checkout";
