import { describe, expect, it } from "vitest";
import { normalizePhone, validatePhone, TW_MOBILE_PATTERN } from "@/lib/rules/phone";

describe("台灣手機正規化與格式", () => {
  it.each(["0912345678", "0912-345-678", "0912 345 678", "0912-345678", " 0912 345 678 ", "０９１２－３４５－６７８", "0912‑345‑678", "0912−345−678", "0912‐345–678", "0912—345\t678"])("接受 %s", (input) => {
    expect(normalizePhone(input)).toBe("0912345678");
    expect(validatePhone(input)).toEqual({ ok: true, value: "0912345678" });
  });
  it.each(["", " \t　 "])("空值 %s", (input) => expect(validatePhone(input)).toEqual({ ok: false, reason: "empty" }));
  it.each(["abc", "0912-abc-678", "091234567", "09123456789", "0112345678", "0812345678", "02-2345-6789", "(02)23456789", "037-123456", "+886912345678", "886912345678", "0912#345678", "0912345678 轉 12", "(0912)345678", "0912.345.678"])("拒絕 %s", (input) => expect(validatePhone(input)).toEqual({ ok: false, reason: "format" }));
  it("T2a (a)：09 字頭共十碼", () => {
    // T2a 若決定排除 099，改這一筆為拒絕。
    expect(TW_MOBILE_PATTERN.test("0990123456")).toBe(true);
  });
});
