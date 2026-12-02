import { describe, expect, it } from "vitest";
import { DEFAULT_PROTO_NOW } from "@/lib/clock";
import type { RequestCtx, ServiceQuoteDTO } from "@/lib/data/types";
import { createServiceOrder, serviceStepStatesFor } from "@/lib/rules/service-order";

const ctx: RequestCtx = { userId: "u_m_wang", now: DEFAULT_PROTO_NOW };
const quote: ServiceQuoteDTO = {
  code: "S7Q2M9", serviceId: "stats", amount: 1234, scheduleNote: "示意時段",
  buyerEmail: "student@example.com", expiresAt: "2026-10-12T23:59:59+08:00",
  status: "unused", orderCode: null,
};
const input = { phone: "0912345678", termsAccepted: true, taxId: "12345678", invoiceTitle: "示範單位" };
const build = (source: ServiceQuoteDTO | null, now = ctx.now) =>
  createServiceOrder({ ...ctx, now }, source, "統計諮詢", "S5K8BH", input);

describe("服務訂單規則", () => {
  it("以報價建立服務訂單，保存同意與時段，不回傳觀看權限", () => {
    const order = build(quote);
    expect(order).toMatchObject({
      kind: "service", userId: ctx.userId, courseId: null, bundleId: null,
      serviceId: quote.serviceId, quoteCode: quote.code, buyerEmail: quote.buyerEmail,
      scheduleNote: quote.scheduleNote, amountDueSnapshot: 1234, productTitleSnapshot: "統計諮詢",
      durationDaysSnapshot: null, status: "pending_payment", createdAt: ctx.now, termsConsentAt: ctx.now,
      paymentDeadlineAt: "2026-10-17T23:59:59+08:00", taxId: input.taxId, invoiceTitle: input.invoiceTitle,
    });
    expect(order).not.toHaveProperty("grant");
    expect(order).not.toHaveProperty("phone");
  });

  it.each([null, { ...quote, amount: 0 }, { ...quote, amount: -1 }, { ...quote, amount: NaN }, { ...quote, expiresAt: "invalid" }, { ...quote, status: "used" as const }, { ...quote, status: "expired" as const }])(
    "拒絕缺少有效報價或金額的建單", (source) => { expect(build(source)).toBeNull(); },
  );

  it("在台北到期當日最後一秒仍可建單，依 ctx.now 判斷過期", () => {
    expect(build(quote, "2026-10-12T15:59:59Z")?.createdAt).toBe("2026-10-12T15:59:59Z");
    expect(build(quote, "2026-10-12T16:00:00Z")).toBeNull();
  });

  it("無效表單不會建立訂單", () => {
    expect(createServiceOrder(ctx, quote, "統計諮詢", "S5K8BH", { ...input, termsAccepted: false })).toBeNull();
  });
});

describe("服務訂單的步驟狀態", () => {
  it.each(["pending_payment", "needs_correction"] as const)("%s 時是第 3 步", (view) => {
    expect(serviceStepStatesFor(view)).toEqual(["done", "done", "current", "upcoming"]);
  });
  it.each(["submitted", "submitted_bank_proof", "needs_supplement"] as const)("%s 時是第 4 步", (view) => {
    expect(serviceStepStatesFor(view)).toEqual(["done", "done", "done", "current"]);
  });
  it("已確認全部完成，已關閉不顯示進度", () => {
    expect(serviceStepStatesFor("approved")).toEqual(["done", "done", "done", "done"]);
    for (const view of ["expired", "cancelled", "refund_revoked"] as const) expect(serviceStepStatesFor(view)).toBeNull();
  });
});
