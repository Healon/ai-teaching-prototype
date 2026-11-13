// 訂單 fixture。PM3 前只放「建立訂單」會回傳的固定示範短碼（工作計畫 §7.3：K7Q2M9 為範例課程的示範短碼）。
import { ATA_COURSE_ID, AWB_COURSE_ID } from "../catalog/courses";
import type { EvidenceFileDTO, OrderDTO, PaymentSubmissionDTO } from "@/lib/data/types";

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

export const orderStateSeeds: OrderDTO[] = [
  {
    id: "seed-H3X6CN", shortCode: "H3X6CN", userId: "u_m_chang", status: "submitted",
    createdAt: "2026-09-26T10:00:00+08:00", paymentDeadlineAt: "2026-10-03T23:59:59+08:00",
    approvedAt: null, closedAt: null,
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-09-26T10:00:00+08:00", termsVersion: "demo-v1",
  },
  {
    id: "seed-B9D2FE", shortCode: "B9D2FE", userId: "u_m_chang", status: "needs_correction",
    createdAt: "2026-10-08T09:00:00+08:00", paymentDeadlineAt: "2026-10-15T23:59:59+08:00",
    approvedAt: null, closedAt: null,
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-10-08T09:00:00+08:00", termsVersion: "demo-v1",
  },
  {
    id: "seed-T5G7VA", shortCode: "T5G7VA", userId: "u_m_chang", status: "needs_supplement",
    createdAt: "2026-10-07T09:00:00+08:00", paymentDeadlineAt: "2026-10-14T23:59:59+08:00",
    approvedAt: null, closedAt: null,
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-10-07T09:00:00+08:00", termsVersion: "demo-v1",
  },
  {
    id: "seed-M2R8KS", shortCode: "M2R8KS", userId: "u_m_chen", status: "approved",
    createdAt: "2026-10-09T13:00:00+08:00", paymentDeadlineAt: "2026-10-16T23:59:59+08:00",
    approvedAt: "2026-10-10T14:35:00+08:00", closedAt: null,
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-10-09T13:00:00+08:00", termsVersion: "demo-v1",
  },
  {
    id: "seed-Y6N3ZP", shortCode: "Y6N3ZP", userId: "u_m_chang", status: "expired",
    createdAt: "2026-09-20T10:00:00+08:00", paymentDeadlineAt: "2026-09-27T23:59:59+08:00",
    approvedAt: null, closedAt: "2026-09-28T00:00:00+08:00",
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-09-20T10:00:00+08:00", termsVersion: "demo-v1",
  },
  {
    id: "seed-W8J4QB", shortCode: "W8J4QB", userId: "u_m_chang", status: "cancelled",
    createdAt: "2026-10-02T10:00:00+08:00", paymentDeadlineAt: "2026-10-09T23:59:59+08:00",
    approvedAt: null, closedAt: "2026-10-05T10:00:00+08:00",
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-10-02T10:00:00+08:00", termsVersion: "demo-v1",
  },
  {
    id: "seed-C3V9XH", shortCode: "C3V9XH", userId: "u_m_chang", status: "refund_revoked",
    createdAt: "2026-08-28T10:00:00+08:00", paymentDeadlineAt: "2026-09-04T23:59:59+08:00",
    approvedAt: "2026-09-01T10:00:00+08:00", closedAt: "2026-09-15T10:00:00+08:00",
    kind: "course", courseId: ATA_COURSE_ID, bundleId: null, amountDueSnapshot: 2400, durationDaysSnapshot: 90,
    productTitleSnapshot: "學術教學 Agent：用 NotebookLM 與 Gemini Gem 做人機協作", paymentMethod: "bank_transfer",
    termsConsentAt: "2026-08-28T10:00:00+08:00", termsVersion: "demo-v1",
  },
];

export const seedEvidenceFiles: EvidenceFileDTO[] = [
  { id: "ev-P4W8RT-1", source: "member_upload", fileName: "evidence-sample-1.png", mime: "image/png", sizeBytes: 482133, uploadStatus: "uploaded" },
  { id: "ev-H3X6CN-bank", source: "bank_proof", fileName: "bank-proof-H3X6CN.pdf", mime: "application/pdf", sizeBytes: 120400, uploadStatus: "uploaded" },
  { id: "ev-B9D2FE-1", source: "member_upload", fileName: "evidence-sample-2.png", mime: "image/png", sizeBytes: 391022, uploadStatus: "uploaded" },
  { id: "ev-T5G7VA-1", source: "member_upload", fileName: "evidence-sample-3.jpg", mime: "image/jpeg", sizeBytes: 205817, uploadStatus: "uploaded" },
  { id: "ev-M2R8KS-1", source: "member_upload", fileName: "evidence-sample-4.png", mime: "image/png", sizeBytes: 455100, uploadStatus: "uploaded" },
  { id: "ev-C3V9XH-1", source: "member_upload", fileName: "evidence-sample-5.png", mime: "image/png", sizeBytes: 300000, uploadStatus: "uploaded" },
];

export const seedSubmissions: PaymentSubmissionDTO[] = [
  { orderId: "seed-P4W8RT", paidOn: "2026-10-10", amount: 2400, accountLast5: "24135", evidenceFileId: "ev-P4W8RT-1", submittedAt: "2026-10-10T21:14:00+08:00", version: 1, supersededAt: null, clientRequestId: "seed-req-P4W8RT" },
  { orderId: "seed-H3X6CN", paidOn: "2026-10-02", amount: 2400, accountLast5: "00000", evidenceFileId: "ev-H3X6CN-bank", submittedAt: "2026-10-08T11:20:00+08:00", version: 1, supersededAt: null, clientRequestId: "seed-req-H3X6CN" },
  { orderId: "seed-B9D2FE", paidOn: "2026-10-08", amount: 2040, accountLast5: "24680", evidenceFileId: "ev-B9D2FE-1", submittedAt: "2026-10-08T20:10:00+08:00", version: 1, supersededAt: null, clientRequestId: "seed-req-B9D2FE" },
  { orderId: "seed-T5G7VA", paidOn: "2026-10-07", amount: 2400, accountLast5: "13579", evidenceFileId: "ev-T5G7VA-1", submittedAt: "2026-10-07T19:30:00+08:00", version: 1, supersededAt: null, clientRequestId: "seed-req-T5G7VA" },
  { orderId: "seed-M2R8KS", paidOn: "2026-10-09", amount: 2400, accountLast5: "11223", evidenceFileId: "ev-M2R8KS-1", submittedAt: "2026-10-09T18:00:00+08:00", version: 1, supersededAt: null, clientRequestId: "seed-req-M2R8KS" },
  { orderId: "seed-C3V9XH", paidOn: "2026-08-28", amount: 2400, accountLast5: "33445", evidenceFileId: "ev-C3V9XH-1", submittedAt: "2026-08-28T15:00:00+08:00", version: 1, supersededAt: null, clientRequestId: "seed-req-C3V9XH" },
];

export const seedMemberNotes: Record<string, string> = { "seed-B9D2FE": "轉帳金額與入帳不符", "seed-T5G7VA": "轉帳截圖看不清楚" };
