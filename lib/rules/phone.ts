/** T2a (a)：僅檢查 09 字頭與十碼，不驗證實際持有人或配號。 */
export const TW_MOBILE_PATTERN = /^09\d{8}$/;

export function normalizePhone(input: string): string {
  return input.normalize("NFKC").replace(/[\s\-－‐‑–—−]/gu, "");
}

export function validatePhone(input: string): { ok: true; value: string } | { ok: false; reason: "empty" | "format" } {
  const value = normalizePhone(input);
  if (!value) return { ok: false, reason: "empty" };
  return TW_MOBILE_PATTERN.test(value) ? { ok: true, value } : { ok: false, reason: "format" };
}
