import { expect, it } from "vitest";
import { createCheckoutPhoneHold } from "@/lib/client-store/checkout-phone";

function memory() {
  const values = new Map<string, string>();
  return { values, getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); }, removeItem: (key: string) => { values.delete(key); } };
}
it("只存手機字串，登入交接僅還原一次且消耗標記", () => {
  const storage = memory();
  const hold = createCheckoutPhoneHold("/checkout/course/demo", storage);
  hold.write("０９１２－３４５－６７８");
  expect([...storage.values.values()]).toEqual(["０９１２－３４５－６７８"]);
  hold.markLogin();
  hold.leave(true);
  expect(hold.restore()).toBe("０９１２－３４５－６７８");
  expect(hold.restore()).toBeNull();
  expect(storage.values.size).toBe(0);
});
it("一般離開、取消購買、成功建立均清除", () => {
  const storage = memory();
  const hold = createCheckoutPhoneHold("/checkout/course/demo", storage);
  hold.write("0912-345-678");
  hold.leave(false);
  expect(hold.restore()).toBeNull();
  hold.write("0912-345-678");
  hold.markLogin();
  hold.clear();
  expect(hold.restore()).toBeNull();
  expect(storage.values.size).toBe(0);
});
it("不帶入別門課；未經登入標記的草稿不可還原", () => {
  const storage = memory();
  const a = createCheckoutPhoneHold("/checkout/course/a", storage);
  const b = createCheckoutPhoneHold("/checkout/course/b", storage);
  a.write("0912-345-678");
  expect(a.restore()).toBeNull();
  a.write("0912-345-678");
  a.markLogin();
  expect(b.restore()).toBeNull();
  expect(a.restore()).toBe("0912-345-678");
});
it("storage 被封鎖不影響表單", () => {
  const blocked = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); }, removeItem() { throw new Error("blocked"); } };
  const hold = createCheckoutPhoneHold("demo", blocked);
  expect(() => { hold.write("0912-345-678"); hold.markLogin(); hold.leave(false); hold.clear(); }).not.toThrow();
  expect(hold.restore()).toBeNull();
});
