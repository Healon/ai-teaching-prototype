// 階段 A：前端示範結帳，單品單單，不要求登入、不保存訂單。
import { Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { ResendForm } from "@/components/domain/ResendForm";
import { CheckoutForm } from "@/components/domain/CheckoutForm";
import { PaymentMethodSection } from "@/components/domain/PaymentMethodSection";
import { PurchaseSteps } from "@/components/domain/PurchaseSteps";
import { Container } from "@/components/ui/Container";
import { getRequestCtx, getSignupAccount, isMemberVerified } from "@/lib/auth-proto";
import { authCopy, checkoutCopy } from "@/lib/copy";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";
import { createDemoOrderAction } from "./actions";

export const metadata: Metadata = { title: "確認購買（示範）" };

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const course = await repos.catalog.getCourseById(ctx, id);
  if (!course) notFound();
  if (ctx.identity === "m_new" && !isMemberVerified("m_new", await getSignupAccount())) {
    return <Container className="py-10"><div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">{checkoutCopy.title}</h1>
      <div data-testid="checkout-unverified"><Alert tone="warning">{authCopy.checkout.unverified}</Alert></div>
      <ResendForm variant="button" /><Link href={`/courses/${course.slug}`} data-testid="checkout-unverified-back">{authCopy.checkout.backToCourse}</Link>
    </div></Container>;
  }
  const [lessons, methods] = await Promise.all([repos.catalog.listLessons(ctx, id), repos.settings.listPaymentMethods(ctx)]);
  const method = methods[0]!;
  const courseHref = `/courses/${course.slug}`;
  const days = course.durationDays;

  return (
    <Container className="py-10">
      <CheckoutForm action={createDemoOrderAction} courseId={course.id} checkoutPath={`/checkout/course/${id}`} courseHref={courseHref} productTitle={course.title} priceText={formatNtd(course.price)} ctaLabel={method.ctaLabel} guest={ctx.userId === null}
        heading={<><p className="mb-4 text-sm text-fg-muted"><Link href={courseHref}>← 回到課程</Link></p><h1 className="mb-2 text-2xl font-bold text-fg-strong md:text-3xl">{checkoutCopy.title}</h1><p className="mb-6 text-fg-muted">{checkoutCopy.demoNotice}</p></>}
        steps={<div data-testid="checkout-steps" className="mb-6"><PurchaseSteps label="購買 4 步驟（示意）" steps={method.steps.map((step, i) => ({ ...step, state: i === 0 ? "current" : "upcoming" }))} /></div>}
        refund={<section aria-labelledby="refund-title" className="rounded-lg border border-line bg-surface p-5"><h2 id="refund-title" className="mb-3 text-lg font-bold text-fg-strong">退款說明</h2><p data-testid="checkout-refund">{checkoutCopy.refundNote}</p><p className="mt-3"><Link data-testid="checkout-faq-link" href={`${courseHref}#faq`}>{checkoutCopy.faq}</Link></p></section>}
      >
        <section aria-labelledby="item-title" className="rounded-lg border border-line bg-surface p-5">
          <h2 id="item-title" className="mb-3 text-lg font-bold text-fg-strong">商品</h2>
          <p className="text-lg font-bold text-fg-strong" data-testid="checkout-title">{course.title}</p>
          <p className="text-fg-muted">{course.subtitle}</p>
          <p className="mt-2 text-sm text-fg-muted">{lessons.length} 個單元｜{days ? `可觀看 ${days} 天` : "永久觀看"}</p>
          <p className="mt-4 font-digits text-3xl font-bold text-fg-strong" data-testid="checkout-price" aria-label={`新台幣 ${course.price.toLocaleString("en-US")} 元`}>{formatNtd(course.price)}</p>
        </section>
        <section aria-labelledby="timing-title" className="rounded-lg bg-status-info-bg p-5 text-status-info-fg">
          <h2 id="timing-title" className="mb-2 flex items-center gap-2 text-lg font-bold"><Info aria-hidden size={20} />什麼時候開始計時？</h2>
          <p>轉帳後須等管理員確認付款。{days ? `從確認開通當下起算 ${days} 天。` : "開通後可永久觀看。"}</p>
        </section>
        <PaymentMethodSection methods={methods} bank={method.bank} />
      </CheckoutForm>
    </Container>
  );
}
