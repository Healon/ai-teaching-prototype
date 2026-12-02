import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { InvoiceInfo } from "@/components/domain/InvoiceInfo";
import { OrderLive } from "@/components/domain/OrderLive";
import { OrganizerInfo } from "@/components/domain/OrganizerInfo";
import { TransferInfo } from "@/components/domain/TransferInfo";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { CONTACT_EMAIL_DEMO, orderCopy } from "@/lib/copy";
import { servicesCopy } from "@/lib/copy/company";
import { serviceOrderCopy as service } from "@/lib/copy/service-order";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";

export const metadata: Metadata = { title: "訂單已建立（示範）" };

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const detail = await repos.orders.getOrderDetailByCode(ctx, code);
  if (!detail) notFound();
  const { order } = detail;
  const payment = await repos.settings.getPaymentInfo(ctx);
  const organizer = await repos.settings.getOrganizerInfo(ctx);
  const course = order.courseId ? await repos.catalog.getCourseById(ctx, order.courseId) : null;
  const seed = await repos.seed.get(ctx);
  const isService = order.kind === "service";
  const rebuyHref = isService ? "/services#how" : course ? `/courses/${course.slug}` : "/courses";
  const contactEmail = isService ? organizer.contactEmail : CONTACT_EMAIL_DEMO;
  const amount = formatNtd(order.amountDueSnapshot);
  return (
    <Container className="max-w-content py-10">
      <p className="mb-4 text-sm text-fg-muted">
        {isService ? <Link href="/services" className="inline-flex min-h-tap items-center">{service.back}</Link> : <Link href="/courses">← 所有課程</Link>}
      </p>
      <h1 className="mb-2 text-2xl font-bold text-fg-strong md:text-3xl">訂單 <span className="font-digits" data-testid="order-code">#{order.shortCode}</span></h1>
      <p className="mb-5 text-fg-muted" data-testid="order-demo-notice">{orderCopy.demoNotice}</p>
      <OrderLive
        identity={ctx.identity}
        now={ctx.now}
        seed={seed}
        detail={detail}
        contactEmail={contactEmail}
        rebuyHref={rebuyHref}
        transferSlot={<TransferInfo payment={payment} amountDue={order.amountDueSnapshot} contactEmail={organizer.contactEmail} amountLabel={isService ? service.amount(amount) : undefined} />}
      />
      <section aria-labelledby="content-title">
        <SectionTitle id="content-title">訂單內容</SectionTitle>
        <p data-testid="order-product">
          {isService
            ? `${service.service(order.productTitleSnapshot)}｜${service.amount(amount)}`
            : `${order.productTitleSnapshot}｜${order.durationDaysSnapshot ? `${order.durationDaysSnapshot} 天` : "永久觀看"}｜${amount}`}
        </p>
        {order.kind === "service" ? <>
          <dl className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="text-fg-muted">{service.schedule}</dt><dd className="whitespace-pre-line break-words">{order.scheduleNote}</dd>
            <dt className="text-fg-muted">{service.quoteCode}</dt><dd className="font-digits">{order.quoteCode}</dd>
          </dl>
          <Link className="mt-3 inline-flex min-h-tap items-center" href="/services#how">{servicesCopy.how}</Link>
        </> : course && <p className="mt-4"><Link data-testid="order-faq-link" href={`/courses/${course.slug}#faq`}>付款常見問題</Link></p>}
      </section>
      <InvoiceInfo order={order} contactEmail={contactEmail} />
      <OrganizerInfo info={organizer} note={isService ? service.organizerNote : undefined} />
    </Container>
  );
}
