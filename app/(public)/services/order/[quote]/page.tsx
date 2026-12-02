import { Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutForm } from "@/components/domain/CheckoutForm";
import { CheckoutRefund } from "@/components/domain/CheckoutRefund";
import { PaymentMethodSection } from "@/components/domain/PaymentMethodSection";
import { ServiceSteps } from "@/components/domain/ServiceSteps";
import { Alert } from "@/components/ui/Alert";
import { Container } from "@/components/ui/Container";
import { getRequestCtx } from "@/lib/auth-proto";
import { checkoutCopy } from "@/lib/copy";
import { servicesCopy } from "@/lib/copy/company";
import { serviceOrderCopy as copy } from "@/lib/copy/service-order";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";
import { formatServiceQuoteExpiry, isUsableServiceQuote, serviceProductGroups, serviceStepStatesFor } from "@/lib/rules/service-order";
import { createServiceOrderAction } from "./actions";

export const metadata: Metadata = { title: copy.pageTitle };
const inlineTap = "inline-flex min-h-tap items-center";
const titleClass = "mb-2 text-2xl font-bold text-fg-strong md:text-3xl";

export default async function ConfirmQuotePage({ params }: { params: Promise<{ quote: string }> }) {
  const { quote: code } = await params;
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const quote = await repos.quotes.getByCode(ctx, code);
  const groups = serviceProductGroups((await repos.company.get(ctx)).services);
  const item = groups.flatMap(({ items }) => items).find(({ id }) => id === quote?.serviceId);

  if (!isUsableServiceQuote(quote, ctx.now) || !item) {
    return <Container className="py-10">
      <h1 className={titleClass}>{copy.title}</h1>
      <Alert tone="warning">{copy.invalid}</Alert>
      <Link href="/services#how" className={inlineTap}>{servicesCopy.how}</Link>
    </Container>;
  }

  const methods = (await repos.settings.listPaymentMethods(ctx)).map(method => ({
    ...method, checkoutSummary: copy.paymentNotice, ctaLabel: copy.submit, steps: [...copy.steps],
  }));
  const price = formatNtd(quote.amount);
  const service = copy.service(item.title);
  return (
    <Container className="py-10">
      <CheckoutForm
        action={createServiceOrderAction}
        orderRef={{ name: "quoteCode", value: quote.code }}
        checkoutPath={`/services/order/${quote.code}`}
        backHref="/services"
        backLabel={copy.cancel}
        buyerTitle={copy.buyer}
        productTitle={service}
        priceText={copy.amount(price)}
        ctaLabel={copy.submit}
        guest={ctx.userId === null}
        heading={<>
          <p className="mb-2 text-fg-muted"><Link href="/services" className={inlineTap}>{copy.back}</Link></p>
          <h1 className={titleClass}>{copy.title}</h1>
          <p className="mb-6 text-fg-muted text-pretty">{checkoutCopy.demoNotice}</p>
        </>}
        steps={<div data-testid="checkout-steps" className="mb-6"><ServiceSteps states={serviceStepStatesFor("pending_payment")!} /></div>}
        refund={<CheckoutRefund href="/services#how" label={servicesCopy.how} linkClassName={inlineTap} />}
      >
        <section aria-labelledby="item-title" className="rounded-lg border border-line bg-surface p-5">
          <h2 id="item-title" className="mb-3 text-lg font-bold text-fg-strong">{copy.content}</h2>
          <p className="mb-3 text-lg font-bold text-fg-strong" data-testid="checkout-title">{service}</p>
          <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="text-fg-muted">{copy.quoteCode}</dt><dd className="font-digits">{quote.code}</dd>
            <dt className="text-fg-muted">{copy.schedule}</dt><dd className="whitespace-pre-line break-words">{quote.scheduleNote}</dd>
            <dt className="text-fg-muted">{copy.expiresAt}</dt><dd>{formatServiceQuoteExpiry(quote.expiresAt)}</dd>
          </dl>
          <p className="mt-4 flex flex-wrap items-baseline gap-2" data-testid="checkout-price">
            <span className="font-digits text-3xl font-bold text-fg-strong">{price}</span>
            <span className="text-fg-muted">{copy.demoAmount}</span>
          </p>
        </section>
        <section aria-labelledby="timing-title" className="rounded-lg bg-status-info-bg p-5 text-status-info-fg">
          <h2 id="timing-title" className="mb-2 flex items-center gap-2 text-lg font-bold"><Info aria-hidden size={20} />{copy.timingTitle}</h2>
          <p>{copy.timingBody}</p>
        </section>
        <PaymentMethodSection methods={methods} bank={methods[0]?.bank} />
      </CheckoutForm>
    </Container>
  );
}
