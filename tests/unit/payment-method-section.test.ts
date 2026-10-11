import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { PaymentMethodSection } from "@/components/domain/PaymentMethodSection";
import type { PaymentMethodDTO } from "@/lib/data/types";

const transfer: PaymentMethodDTO = { id: "bank_transfer", label: "銀行轉帳", checkoutSummary: "示意付款說明", steps: [], ctaLabel: "建立訂單", afterCreate: "建立後顯示", invoiceMode: "manual_taxid" };
const online: PaymentMethodDTO = { ...transfer, id: "online_demo", label: "線上付款", checkoutSummary: "示意線上流程", ctaLabel: "前往付款", afterCreate: "前往付款頁" };
it("一種方式是靜態卡，不使用 radio", () => {
  const html = renderToStaticMarkup(createElement(PaymentMethodSection, { methods: [transfer] }));
  expect(html).not.toContain('type="radio"');
  expect(html).toContain("銀行轉帳");
});
it("兩種方式是 radio 群組，第一種預選，動作取自 ctaLabel", () => {
  const html = renderToStaticMarkup(createElement(PaymentMethodSection, { methods: [transfer, online] }));
  expect(html).toContain("fieldset");
  expect(html.match(/type="radio"/g)).toHaveLength(2);
  expect(html).toMatch(/checked="" value="bank_transfer"/);
  expect(html).toContain("前往付款");
  const other = renderToStaticMarkup(createElement(PaymentMethodSection, { methods: [online] }));
  expect(other).not.toMatch(/收款帳號|後五碼/);
});
