// 訂單 fixture。PM3 前只放「建立訂單」會回傳的固定示範短碼（工作計畫 §7.3：K7Q2M9 為範例課程的示範短碼）。
import { ATA_COURSE_ID, AWB_COURSE_ID } from "../catalog/courses";
import type { OrderDTO } from "@/lib/data/types";

/** courseId → 固定示範短碼（字元集排除 0、O、1、I、L、U）。 */
export const demoOrderCodes: Record<string, string> = {
  [ATA_COURSE_ID]: "K7Q2M9",
  [AWB_COURSE_ID]: "W4N8HC",
};

export const seedOrders: OrderDTO[] = [{
 id: "seed-P4W8RT", shortCode: "P4W8RT", userId: "u_m_chang", kind: "course",
 courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400,
 durationDaysSnapshot: 90, productTitleSnapshot: "範例課程", status: "submitted",
 createdAt: "2026-10-10T20:00:00+08:00", paymentDeadlineAt: "2026-10-16T23:59:59+08:00",
 approvedAt: null, closedAt: null, paymentMethod: "bank_transfer", termsConsentAt: "2026-10-10T20:00:00+08:00", termsVersion: "demo-v1",
}];
