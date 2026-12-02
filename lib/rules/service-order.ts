import { diffMs, taipeiDate } from "@/lib/clock";
import { authCopy, TERMS_VERSION } from "@/lib/copy";
import { COMPANY_SHORT_NAME } from "@/lib/copy/company";
import { serviceMailCopy as mail, serviceOrderCopy as copy, serviceQuoteAdminCopy as admin } from "@/lib/copy/service-order";
import type { CompanyServicesDTO, MockMailDTO, RequestCtx, ServiceOrderDTO, ServiceQuoteDTO, ServiceQuoteStatus } from "@/lib/data/types";
import { formatNtd, formatTaipeiDateTime } from "@/lib/format";
import { paymentDeadlineAt } from "@/lib/rules";
import { validateCheckoutInput, type CheckoutInput } from "./checkout";
import { stepStatesFor, type OrderView } from "./payment-report";
import { validateResendEmail } from "./auth";

const demoAmounts = [1234, 2345, 3456];

export function serviceProductGroups({ stats, coaching, experts, ltc }: CompanyServicesDTO) {
  return [
    { id: stats.id, title: stats.title, items: [stats] },
    { id: coaching.id, title: coaching.title, items: coaching.items },
    { id: experts.id, title: experts.title, items: experts.items },
    { id: ltc.id, title: ltc.title, items: [ltc.item] },
  ].map(({ id, title, items }) => ({ id, title, items: items.map(({ id, title }) => ({ id, title })) }));
}

export function serviceQuoteStatus(quote: ServiceQuoteDTO, now: string): ServiceQuoteStatus {
  if (quote.status !== "unused") return quote.status;
  const remaining = diffMs(quote.expiresAt, now);
  return Number.isFinite(remaining) && remaining >= 0 ? "unused" : "expired";
}

export function isUsableServiceQuote(quote: ServiceQuoteDTO | null, now: string): quote is ServiceQuoteDTO {
  return quote !== null && serviceQuoteStatus(quote, now) === "unused" &&
    Number.isSafeInteger(quote.amount) && quote.amount > 0;
}

export function createServiceOrder(
  ctx: RequestCtx, quote: ServiceQuoteDTO | null, serviceTitle: string, shortCode: string, input: CheckoutInput,
): ServiceOrderDTO | null {
  if (!isUsableServiceQuote(quote, ctx.now)) return null;
  const checked = validateCheckoutInput(input);
  if (!checked.ok) return null;
  const { taxId, invoiceTitle } = checked.value;
  return {
    id: `service-${shortCode}`, shortCode, userId: ctx.userId ?? "guest", kind: "service",
    courseId: null, bundleId: null, serviceId: quote.serviceId, quoteCode: quote.code,
    scheduleNote: quote.scheduleNote, buyerEmail: quote.buyerEmail,
    productTitleSnapshot: serviceTitle, amountDueSnapshot: quote.amount, durationDaysSnapshot: null,
    status: "pending_payment", createdAt: ctx.now, paymentDeadlineAt: paymentDeadlineAt(ctx.now),
    approvedAt: null, closedAt: null, paymentMethod: "bank_transfer",
    termsConsentAt: ctx.now, termsVersion: TERMS_VERSION,
    ...(taxId ? { taxId, invoiceTitle } : {}),
  };
}

export function serviceStepStatesFor(view: OrderView): ReturnType<typeof stepStatesFor> {
  if (view === "pending_payment" || view === "needs_correction") return ["done", "done", "current", "upcoming"];
  return stepStatesFor(view);
}

export type ServiceQuoteField = "serviceId" | "amount" | "scheduleNote" | "buyerEmail" | "expiresOn";
export type ServiceQuoteInput = Record<ServiceQuoteField, string>;
export type ServiceQuoteError = { field: ServiceQuoteField; message: string };
export type ServiceQuoteResult = { ok: true; quote: ServiceQuoteDTO } | { ok: false; errors: ServiceQuoteError[] };

export function validateServiceQuote(ctx: RequestCtx, input: ServiceQuoteInput, serviceExists: boolean) {
  const errors: ServiceQuoteError[] = [];
  const add = (field: ServiceQuoteField, message: string) => { errors.push({ field, message }); };
  const { serviceId, expiresOn } = input;
  const scheduleNote = input.scheduleNote.trim();
  const rawAmount = input.amount.trim().normalize("NFKC");
  const amount = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(rawAmount) ? Number(rawAmount.replaceAll(",", "")) : NaN;
  const email = validateResendEmail(input.buyerEmail);
  const expiresAt = `${expiresOn}T23:59:59+08:00`;

  if (!serviceExists) add("serviceId", admin.errors.service);
  if (!rawAmount) add("amount", admin.errors.amountMissing);
  else if (!Number.isInteger(amount) || amount <= 0 || amount > 9999999) add("amount", admin.errors.amountInvalid);
  else if (!demoAmounts.includes(amount)) add("amount", admin.errors.amountDemoOnly);
  if (!scheduleNote) add("scheduleNote", admin.errors.schedule);
  if (!email.ok) add("buyerEmail", email.errors[0]!.message);
  else if (!email.value.endsWith("@example.com")) add("buyerEmail", authCopy.errors.emailDemoOnly);
  if (!expiresOn) add("expiresOn", admin.errors.expiresMissing);
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(expiresOn) || !Number.isFinite(diffMs(expiresAt, ctx.now)) || taipeiDate(expiresAt) !== expiresOn) {
    add("expiresOn", admin.errors.expiresInvalid);
  } else if (expiresOn < taipeiDate(ctx.now)) add("expiresOn", admin.errors.expiresPast);

  if (errors.length || !email.ok) return { ok: false as const, errors };
  return { ok: true as const, value: { serviceId, amount, scheduleNote, buyerEmail: email.value, expiresAt } };
}

export function formatServiceQuoteExpiry(iso: string): string {
  return `${formatTaipeiDateTime(iso, { withWeekday: false })}（台北時間）`;
}

export function buildServiceQuoteMail(quote: ServiceQuoteDTO, title: string, now: string): MockMailDTO {
  return {
    to: quote.buyerEmail, sender: COMPANY_SHORT_NAME,
    subject: mail.quoteSubject(COMPANY_SHORT_NAME, title), eventType: "service_quote", at: now,
    bodyBlocks: [
      mail.greeting, mail.quoteIntro, copy.service(title), mail.quoteAmount(copy.amount(formatNtd(quote.amount))),
      `${copy.schedule}：${quote.scheduleNote}`, `${copy.expiresAt}：${formatServiceQuoteExpiry(quote.expiresAt)}`, mail.quotePayment,
    ],
    cta: { label: copy.title, href: `/services/order/${quote.code}` },
  };
}

export function buildServiceConfirmedMail(order: ServiceOrderDTO, contactEmail: string, now: string): MockMailDTO {
  return {
    to: order.buyerEmail, sender: COMPANY_SHORT_NAME,
    subject: mail.confirmedSubject(COMPANY_SHORT_NAME, order.productTitleSnapshot),
    eventType: "service_confirmed", at: now,
    bodyBlocks: [
      mail.greeting, mail.confirmedIntro, copy.service(order.productTitleSnapshot),
      mail.orderCode(order.shortCode), `${copy.schedule}：${order.scheduleNote}`, copy.reschedule(contactEmail), mail.noVideos,
    ],
    cta: { label: copy.viewOrder, href: `/orders/${order.shortCode}` },
  };
}
