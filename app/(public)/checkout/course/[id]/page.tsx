// 確認購買（P1-06 的最小版）。**不含收款帳號**（OD-14／DQ-27）：只顯示收款方名稱與銀行；帳號於建立訂單後才顯示。
// 放在 (public)：登入／註冊於 PM2，原型此處不要求登入（偏離：正式流程需先登入，見 docs/course-page-notes.md）。
import { Info } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getRequestCtx } from "@/lib/auth-proto";
import { COMPANY_NAME_DEMO, courseCopy } from "@/lib/copy";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd } from "@/lib/format";
import { createDemoOrderAction } from "./actions";
import Link from "next/link";

export const metadata: Metadata = { title: "確認購買（示範）" };

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const course = await repos.catalog.getCourseById(ctx, id);
  if (!course) notFound();
  const [lessons, payment] = await Promise.all([repos.catalog.listLessons(ctx, course.id), repos.settings.getPaymentInfo(ctx)]);
  const days = course.durationDays;

  return (
    <Container className="max-w-content py-10">
      <p className="mb-4 text-sm text-fg-muted">
        <Link href={`/courses/${course.slug}`}>← 回到課程介紹</Link>
      </p>
      <h1 className="mb-2 text-2xl font-bold text-fg-strong md:text-3xl">確認購買</h1>
      <p className="mb-6 text-fg-muted">示範頁面：不會真的建立訂單，也不會收款。</p>

      <section aria-labelledby="item-title" className="mb-5 rounded-lg border border-line bg-surface p-5">
        <h2 id="item-title" className="mb-3 text-lg font-bold text-fg-strong">
          商品
        </h2>
        <p className="text-lg font-bold text-fg-strong" data-testid="checkout-title">
          {course.title}
        </p>
        <p className="text-fg-muted">{course.subtitle}</p>
        <p className="mt-2 text-sm text-fg-muted">
          {lessons.length} 個單元｜{days ? `可觀看 ${days} 天` : "永久觀看"}
        </p>
        <p className="mt-4 font-digits text-3xl font-bold text-fg-strong" data-testid="checkout-price" aria-label={`新台幣 ${course.price.toLocaleString("en-US")} 元`}>
          {formatNtd(course.price)}
        </p>
      </section>

      <section aria-labelledby="timing-title" className="mb-5 rounded-lg bg-status-info-bg p-5 text-status-info-fg">
        <h2 id="timing-title" className="mb-2 flex items-center gap-2 text-lg font-bold">
          <Info aria-hidden size={20} />
          什麼時候開始計時？
        </h2>
        <p>
          轉帳後須等管理員確認付款。
          {days ? `從確認開通當下起算 ${days} 天。` : "開通後可永久觀看。"}
        </p>
      </section>

      <section aria-labelledby="pay-title" className="mb-5 rounded-lg border border-line bg-surface p-5">
        <h2 id="pay-title" className="mb-3 text-lg font-bold text-fg-strong">
          付款方式
        </h2>
        <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[8rem_1fr]" data-testid="checkout-payment">
          <dt className="text-fg-muted">付款方式</dt>
          <dd>銀行轉帳</dd>
          <dt className="text-fg-muted">收款方</dt>
          <dd>{COMPANY_NAME_DEMO}</dd>
          <dt className="text-fg-muted">收款銀行</dt>
          <dd>
            {payment.bankName}（{payment.bankCode}）
          </dd>
          <dt className="text-fg-muted">收款帳號</dt>
          <dd>建立訂單後，會在訂單頁顯示。</dd>
        </dl>
        <p className="mt-4 text-sm text-fg-muted">{courseCopy.paymentNotice}</p>
        <p className="mt-2 text-sm text-fg-muted" data-testid="checkout-refund">
          {courseCopy.refundNote}
        </p>
      </section>

      <form action={createDemoOrderAction} className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input type="hidden" name="courseId" value={course.id} />
        <Button type="submit" data-testid="create-order">
          建立訂單
        </Button>
        <Link href={`/courses/${course.slug}`} className="min-h-tap leading-[44px]">
          先不購買，回到課程
        </Link>
      </form>
    </Container>
  );
}
