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
import { orderCopy } from "@/lib/copy";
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
  const rebuyHref = course ? `/courses/${course.slug}` : "/courses";
  return (
    <Container className="max-w-content py-10">
      <p className="mb-4 text-sm text-fg-muted"><Link href="/courses">← 所有課程</Link></p>
      <h1 className="mb-2 text-2xl font-bold text-fg-strong md:text-3xl">訂單 <span className="font-digits" data-testid="order-code">#{order.shortCode}</span></h1>
      <p className="mb-5 text-fg-muted" data-testid="order-demo-notice">{orderCopy.demoNotice}</p>
      <OrderLive identity={ctx.identity} now={ctx.now} seed={seed} detail={detail} contactEmail={organizer.contactEmail} rebuyHref={rebuyHref} transferSlot={<TransferInfo payment={payment} amountDue={order.amountDueSnapshot} />} />
      <section aria-labelledby="content-title">
        <SectionTitle id="content-title">訂單內容</SectionTitle>
        <p data-testid="order-product">
          {order.productTitleSnapshot}｜{order.durationDaysSnapshot ? `${order.durationDaysSnapshot} 天` : "永久觀看"}｜{formatNtd(order.amountDueSnapshot)}
        </p>
        {course ? <p className="mt-4"><Link data-testid="order-faq-link" href={`/courses/${course.slug}#faq`}>付款常見問題</Link></p> : null}
      </section>
      <InvoiceInfo order={order} contactEmail={organizer.contactEmail} />
      <OrganizerInfo info={organizer} />
    </Container>
  );
}
