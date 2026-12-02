import { checkoutCopy } from "@/lib/copy";
import { validatePhone } from "./phone";

export interface CheckoutInput {
  phone: string;
  taxId?: string;
  invoiceTitle?: string;
  termsAccepted: boolean;
}
export type CheckoutField = "phone" | "taxId" | "invoiceTitle" | "terms";
export interface CheckoutError { field: CheckoutField; message: string }
export interface CheckoutState { errors: CheckoutError[]; formError?: string }
type CheckoutResult = { ok: true; value: CheckoutInput; errors: CheckoutError[] } | { ok: false; errors: CheckoutError[] };

export function validateCheckoutInput(input: CheckoutInput): CheckoutResult {
  const errors: CheckoutError[] = [];
  const phone = validatePhone(input.phone);
  const taxId = (input.taxId ?? "").trim();
  const invoiceTitle = (input.invoiceTitle ?? "").trim();
  if (!phone.ok) errors.push({ field: "phone", message: phone.reason === "empty" ? checkoutCopy.phoneEmpty : checkoutCopy.phoneFormat });
  if (taxId && !/^\d{8}$/.test(taxId)) errors.push({ field: "taxId", message: checkoutCopy.taxIdError });
  // 抬頭依八碼統編才要求，避免格式錯誤時同時多報一項。
  if (/^\d{8}$/.test(taxId) && !invoiceTitle) errors.push({ field: "invoiceTitle", message: checkoutCopy.invoiceTitleError });
  if (input.termsAccepted !== true) errors.push({ field: "terms", message: checkoutCopy.termsError });
  if (errors.length || !phone.ok) return { ok: false, errors };
  return { ok: true, value: { phone: phone.value, taxId, invoiceTitle, termsAccepted: true }, errors };
}

/** Action 的可測核心：未通過驗證時完全不呼叫 create，也不產生導向。 */
export async function decideCheckoutSubmission(
  data: FormData,
  create: (input: CheckoutInput) => Promise<{ shortCode: string } | null>,
  unavailable: string = checkoutCopy.productUnavailable,
): Promise<({ ok: false } & CheckoutState) | { ok: true; redirectTo: string }> {
  const text = (name: string) => typeof data.get(name) === "string" ? String(data.get(name)) : "";
  const result = validateCheckoutInput({ phone: text("phone"), taxId: text("taxId"), invoiceTitle: text("invoiceTitle"), termsAccepted: data.get("termsAccepted") === "on" });
  if (!result.ok) return { ok: false, errors: result.errors };
  const order = await create(result.value);
  if (!order) return { ok: false, errors: [], formError: unavailable };
  return { ok: true, redirectTo: `/orders/${order.shortCode}` };
}
