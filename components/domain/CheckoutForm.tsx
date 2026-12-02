"use client";

import Link from "next/link";
import { useActionState, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { withServiceMutation } from "@/lib/client-store/service-order";
import { createCheckoutPhoneHold } from "@/lib/client-store/checkout-phone";
import { checkoutCopy } from "@/lib/copy";
import { validateCheckoutInput, type CheckoutField, type CheckoutState } from "@/lib/rules/checkout";

const ids: Record<CheckoutField, string> = { phone: "buyer-phone", taxId: "tax-id", invoiceTitle: "invoice-title", terms: "terms-consent" };
const errorIds: Record<CheckoutField, string> = { phone: "phone-error", taxId: "tax-id-error", invoiceTitle: "invoice-title-error", terms: "terms-error" };
const linkIds: Record<CheckoutField, string> = { phone: "phone", taxId: "taxid", invoiceTitle: "invoice-title", terms: "terms" };
const inputClass = "min-h-tap-lg w-full rounded-md border border-line-input bg-input px-3 text-base text-fg-strong placeholder:text-fg-placeholder";
const panelClass = "rounded-lg border border-line bg-surface p-5";

/** 瀏覽器返回可能以表單狀態還原把同意與發票寫回 DOM；掛載時一律清空（PM2 §8.0.8）。 */
function clearCarryOver(form: HTMLFormElement) {
  for (const name of ["termsAccepted", "taxId", "invoiceTitle"]) {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLInputElement) {
      if (field.type === "checkbox") field.checked = false;
      else field.value = "";
    }
  }
}

/** 一個 form 包住兩欄；靜態區塊由伺服端經 slot 傳入。 */
export function CheckoutForm({ action, orderRef, checkoutPath, backHref, backLabel = checkoutCopy.back, buyerTitle = checkoutCopy.buyerTitle, productTitle, priceText, ctaLabel, guest, defaultPhone, heading, steps, children, refund }: {
  action: (previous: CheckoutState, data: FormData) => Promise<CheckoutState>;
  orderRef: { name: "courseId" | "quoteCode"; value: string };
  checkoutPath: string;
  backHref: string;
  backLabel?: string;
  buyerTitle?: string;
  productTitle: string;
  priceText: string;
  ctaLabel: string;
  guest: boolean;
  defaultPhone?: string;
  heading: ReactNode;
  steps: ReactNode;
  children: ReactNode;
  refund: ReactNode;
}) {
  const [phone, setPhone] = useState(defaultPhone ?? "");
  const [taxId, setTaxId] = useState("");
  const [invoiceTitle, setInvoiceTitle] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [edited, setEdited] = useState<CheckoutField[]>([]);
  const summaryRef = useRef<HTMLDivElement>(null);
  const goingToLogin = useRef(false);
  const hold = useMemo(() => createCheckoutPhoneHold(checkoutPath), [checkoutPath]);

  // callback ref 在 hydration 後同步外部暫存，cleanup 同時涵蓋 SPA unmount。
  const mount = useCallback((node: HTMLFormElement | null) => {
    if (!node) return;
    goingToLogin.current = false;
    const restored = hold.restore();
    if (restored !== null) { setPhone(restored); hold.write(restored); }
    setTaxId(""); setInvoiceTitle(""); setTermsAccepted(false);
    clearCarryOver(node);
    setReady(true);
    const leave = () => hold.leave(goingToLogin.current);
    const resume = (event: PageTransitionEvent) => {
      if (event.persisted) {
        const returned = hold.restore();
        setPhone(returned ?? defaultPhone ?? "");
        setTaxId(""); setInvoiceTitle(""); setTermsAccepted(false);
        clearCarryOver(node);
        goingToLogin.current = false;
      }
    };
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", resume);
    return () => { leave(); window.removeEventListener("pagehide", leave); window.removeEventListener("pageshow", resume); };
  }, [hold, defaultPhone]);

  const [state, formAction, pending] = useActionState<CheckoutState, FormData>(async (previous, data) => {
    setEdited([]);
    const input = { phone: String(data.get("phone") ?? ""), taxId: String(data.get("taxId") ?? ""), invoiceTitle: String(data.get("invoiceTitle") ?? ""), termsAccepted: data.get("termsAccepted") === "on" };
    const result = validateCheckoutInput(input);
    if (!result.ok) return { errors: result.errors };
    return orderRef.name === "quoteCode" ? withServiceMutation(() => action(previous, data)) : action(previous, data);
  }, { errors: [] });

  useEffect(() => {
    if (state.errors.length || state.formError) summaryRef.current?.focus();
  }, [state]);

  const edit = (field: CheckoutField) => setEdited((fields) => fields.includes(field) ? fields : [...fields, field]);
  const error = (field: CheckoutField) => edited.includes(field) ? undefined : state.errors.find((e) => e.field === field)?.message;
  const errorNode = (field: CheckoutField) => error(field) ? <p id={errorIds[field]} data-testid={errorIds[field]} className="text-status-danger-fg">{error(field)}</p> : null;
  const clearHold = () => { goingToLogin.current = false; hold.clear(); };

  return (
    <form ref={mount} action={formAction} noValidate data-testid="checkout-form" data-ready={ready ? "true" : "false"} onReset={(event) => event.preventDefault()} onSubmit={(event) => { if (pending) event.preventDefault(); }}>
      <input type="hidden" name={orderRef.name} value={orderRef.value} />
      {state.errors.length || state.formError ? (
        <div ref={summaryRef} role="alert" tabIndex={-1} data-testid="checkout-errors" className="mb-6 scroll-mt-24 rounded-lg border border-status-danger-fg bg-status-danger-bg p-5 text-status-danger-fg">
          {state.errors.length ? <h2 className="mb-2 text-lg font-bold">{checkoutCopy.errorSummary(state.errors.length)}</h2> : null}
          {state.formError ? <p>{state.formError}</p> : null}
          <ul className="list-disc pl-5">
            {state.errors.map((item) => (
              <li key={item.field}>
                <a href={`#${ids[item.field]}`} data-testid={`checkout-error-link-${linkIds[item.field]}`} onClick={(event) => {
                  event.preventDefault();
                  if (item.field === "taxId" || item.field === "invoiceTitle") setInvoiceOpen(true);
                  // details 已展開時同步聚焦；若收合，等下一次繪製。
                  requestAnimationFrame(() => document.getElementById(ids[item.field])?.focus());
                }}>{item.message}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <div onClick={(event) => { if ((event.target as HTMLElement).closest("a")) clearHold(); }}>{heading}</div>
      {steps}
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-5">
          <section aria-labelledby="buyer-title" data-testid="checkout-buyer" className={panelClass}>
            <h2 id="buyer-title" className="mb-3 text-lg font-bold text-fg-strong">{buyerTitle}</h2>
            <dl className="mb-3 grid gap-x-4 gap-y-2 sm:grid-cols-[8rem_1fr]">
              <dt className="text-fg-muted">{checkoutCopy.buyerName}</dt><dd>登入後帶入</dd>
              <dt className="text-fg-muted">{checkoutCopy.buyerEmail}</dt><dd>登入後帶入</dd>
            </dl>
            <p className="mb-4 text-sm text-fg-muted">
              {checkoutCopy.guestHint} {checkoutCopy.guestDemoHint}
              {guest ? <> <a href={`/login?next=${encodeURIComponent(checkoutPath)}`} data-testid="checkout-login" className={orderRef.name === "quoteCode" ? "inline-flex min-h-tap items-center" : undefined} onClick={(event) => {
                if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                  hold.write(phone); hold.markLogin(); goingToLogin.current = true;
                }
              }}>{checkoutCopy.login}</a></> : null}
            </p>
            <div className="flex flex-col gap-2">
              <label htmlFor="buyer-phone" className="font-bold text-fg-strong">{checkoutCopy.phoneLabel}（必填）</label>
              <p id="phone-hint" className="text-sm text-fg-muted">{checkoutCopy.phoneHint}</p>
              <input id="buyer-phone" data-testid="buyer-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" required aria-required="true" value={phone} onChange={(event) => {
                setPhone(event.target.value); hold.write(event.target.value); edit("phone");
              }} aria-invalid={!!error("phone") || undefined} aria-describedby={`phone-hint${error("phone") ? " phone-error" : ""}`} placeholder={checkoutCopy.phonePlaceholder} className={inputClass} />
              {errorNode("phone")}
            </div>
          </section>
          {children}
          <details open={invoiceOpen} onToggle={(event) => setInvoiceOpen(event.currentTarget.open)} className={panelClass}>
            <summary data-testid="invoice-toggle" className="min-h-tap cursor-pointer font-bold text-fg-strong">{checkoutCopy.invoiceToggle}</summary>
            <p id="invoice-hint" className="mb-4 text-sm text-fg-muted">{checkoutCopy.invoiceHint}</p>
            <div className="flex flex-col gap-2">
              <label htmlFor="tax-id" className="font-bold text-fg-strong">{checkoutCopy.taxIdLabel}</label>
              <input id="tax-id" data-testid="tax-id" name="taxId" autoComplete="off" inputMode="numeric" value={taxId} onChange={(event) => { setTaxId(event.target.value); edit("taxId"); }} aria-invalid={!!error("taxId") || undefined} aria-describedby={`invoice-hint${error("taxId") ? " tax-id-error" : ""}`} className={inputClass} />
              {errorNode("taxId")}
              <label htmlFor="invoice-title" className="mt-2 font-bold text-fg-strong">{checkoutCopy.invoiceTitleLabel}</label>
              <input id="invoice-title" data-testid="invoice-title" name="invoiceTitle" autoComplete="off" value={invoiceTitle} onChange={(event) => { setInvoiceTitle(event.target.value); edit("invoiceTitle"); }} aria-invalid={!!error("invoiceTitle") || undefined} aria-describedby={error("invoiceTitle") ? "invoice-title-error" : undefined} className={inputClass} />
              {errorNode("invoiceTitle")}
            </div>
          </details>
          {refund}
          <section aria-labelledby="terms-title" className={panelClass}>
            <h2 id="terms-title" className="mb-3 text-lg font-bold text-fg-strong">同意條款（必填）</h2>
            <label htmlFor="terms-consent" className="flex min-h-tap cursor-pointer items-center gap-3 font-bold text-fg-strong">
              <input id="terms-consent" data-testid="terms-consent" name="termsAccepted" autoComplete="off" type="checkbox" required aria-required="true" checked={termsAccepted} onChange={(event) => { setTermsAccepted(event.target.checked); edit("terms"); }} aria-invalid={!!error("terms") || undefined} aria-describedby={`terms-box${error("terms") ? " terms-error" : ""}`} className="size-5 flex-none accent-cta" />
              {checkoutCopy.termsLabel}
            </label>
            <div id="terms-box" data-testid="terms-box" className="mt-3 rounded-md border border-line bg-input p-4">
              <h3 className="mb-2 font-bold text-fg-strong">{checkoutCopy.termsTitle}</h3>
              <p>{checkoutCopy.termsBody ?? checkoutCopy.termsPlaceholder}</p>
              {checkoutCopy.termsBody === null ? <PlaceholderTag /> : null}
            </div>
            {errorNode("terms")}
          </section>
        </div>
        <aside aria-labelledby="summary-title" data-testid="checkout-summary" className={`${panelClass} md:sticky md:top-24`}>
          <h2 id="summary-title" className="mb-4 text-lg font-bold text-fg-strong">{checkoutCopy.summaryTitle}</h2>
          <p>{productTitle}</p><p className="mt-2 font-digits">{priceText}</p>
          <p className="my-5 flex justify-between border-t border-line pt-4 font-bold text-fg-strong"><span>{checkoutCopy.total}</span><span className="font-digits">{priceText}</span></p>
          <Button type="submit" data-testid="create-order" aria-busy={pending || undefined} className="w-full">{pending ? checkoutCopy.pending : ctaLabel}</Button>
          <Link href={backHref} onClick={clearHold} className="mt-3 flex min-h-tap items-center justify-center">{backLabel}</Link>
        </aside>
      </div>
    </form>
  );
}
