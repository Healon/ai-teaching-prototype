import { describe, expect, it, vi } from "vitest";
import { validateCheckoutInput, decideCheckoutSubmission } from "@/lib/rules/checkout";

const valid = { phone: "0912-345-678", taxId: "", invoiceTitle: "", termsAccepted: true };
describe("結帳驗證", () => {
  it("錯誤依手機、統編、抬頭、同意排序", () => {
    const result = validateCheckoutInput({ ...valid, phone: "", taxId: "12345678", termsAccepted: false });
    expect(result.errors.map((e) => e.field)).toEqual(["phone", "invoiceTitle", "terms"]);
    expect(validateCheckoutInput({ ...valid, phone: "", taxId: "123", termsAccepted: false }).errors.map((e) => e.field)).toEqual(["phone", "taxId", "terms"]);
  });
  it.each(["1234567", "123456789", "1234567a"])("拒絕統編 %s", (taxId) => {
    expect(validateCheckoutInput({ ...valid, taxId, invoiceTitle: "示範單位" }).errors.map((e) => e.field)).toEqual(["taxId"]);
  });
  it("抬頭無統編、兩者皆空、完整資料均通過並回傳正規化手機", () => {
    for (const input of [valid, { ...valid, invoiceTitle: "示範單位" }, { ...valid, taxId: "12345678", invoiceTitle: "示範單位" }]) {
      expect(validateCheckoutInput(input)).toMatchObject({ ok: true, value: { phone: "0912345678" } });
    }
  });
  it("僅缺同意時拒絕", () => expect(validateCheckoutInput({ ...valid, termsAccepted: false }).errors.map((e) => e.field)).toEqual(["terms"]));
});

describe("Server Action 共用決策（FormData 直接呼叫）", () => {
  it.each([undefined, "true", "false", "1"])("同意必須嚴格等於 on：%s，不建立、不導向", async (consent) => {
    const data = new FormData();
    data.set("phone", valid.phone);
    if (consent !== undefined) data.set("termsAccepted", consent);
    const create = vi.fn();
    const result = await decideCheckoutSubmission(data, create);
    expect(result).toMatchObject({ ok: false });
    expect(result).not.toHaveProperty("redirectTo");
    expect(create).not.toHaveBeenCalled();
  });
  it("無效手機不建立、不導向", async () => {
    const data = new FormData();
    data.set("phone", "+886912345678");
    data.set("termsAccepted", "on");
    const create = vi.fn();
    expect(await decideCheckoutSubmission(data, create)).toMatchObject({ ok: false });
    expect(create).not.toHaveBeenCalled();
  });
  it("通過才以正規化資料建立並提供導向", async () => {
    const data = new FormData();
    data.set("phone", valid.phone);
    data.set("termsAccepted", "on");
    const create = vi.fn().mockResolvedValue({ shortCode: "K7Q2M9" });
    expect(await decideCheckoutSubmission(data, create)).toEqual({ ok: true, redirectTo: "/orders/K7Q2M9" });
    expect(create).toHaveBeenCalledWith(expect.objectContaining({ phone: "0912345678", termsAccepted: true }));
  });
  it("商品不存在也不導向", async () => {
    const data = new FormData();
    data.set("phone", valid.phone);
    data.set("termsAccepted", "on");
    expect(await decideCheckoutSubmission(data, async () => null)).toMatchObject({ ok: false });
  });
});
it("全空僅回報手機與同意", () => {
  expect(validateCheckoutInput({ phone: "", taxId: "", invoiceTitle: "", termsAccepted: false }).errors.map((error) => error.field)).toEqual(["phone", "terms"]);
});
