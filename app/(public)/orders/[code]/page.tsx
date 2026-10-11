// 訂單已建立（P1-10 的最小版）：收款帳號自此才顯示（OD-14）。訂單不保存；短碼為固定示範值。
import { Wallet } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PurchaseSteps } from "@/components/domain/PurchaseSteps";
import { ReportPaymentForm } from "@/components/domain/ReportPaymentForm";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getRequestCtx } from "@/lib/auth-proto";
import { courseCopy } from "@/lib/copy";
import { getRepos } from "@/lib/data/get-repos";
import { formatNtd, formatTaipeiDateTime } from "@/lib/format";
import Link from "next/link";

export const metadata: Metadata = { title: "訂單已建立（示範）" };

function groupDigits(n: string): string {
  return n.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const order = await repos.orders.getDemoOrderByCode(ctx, code);
  if (!order) notFound();
  const payment = await repos.settings.getPaymentInfo(ctx);
  const course = order.courseId ? await repos.catalog.getCourseById(ctx, order.courseId) : null;

  const steps = courseCopy.steps.map((s, i) => ({ ...s, state: i === 0 ? ("done" as const) : i === 1 ? ("current" as const) : ("upcoming" as const) }));

  return (
    <Container className="max-w-content py-10">
      <p className="mb-4 text-sm text-fg-muted">
        <Link href="/courses">← 所有課程</Link>
      </p>
      <h1 className="mb-2 text-2xl font-bold text-fg-strong md:text-3xl">
        訂單 <span className="font-digits" data-testid="order-code">#{order.shortCode}</span>
      </h1>
      <p className="mb-5 text-fg-muted">示範頁面：這張訂單不會被保存，轉帳資訊也都是假資料。請勿真的轉帳。</p>

      <div className="mb-6 rounded-lg bg-status-info-bg p-5 text-status-info-fg" data-testid="order-status">
        <p className="mb-2">
          <Badge tone="info" icon={<Wallet aria-hidden size={16} />}>
            待付款
          </Badge>
        </p>
        <p>
          請於 <strong data-testid="order-deadline">{formatTaipeiDateTime(order.paymentDeadlineAt, { withSeconds: true })}</strong>（台北時間）前轉帳並回報。逾期未回報，訂單會自動失效，不會收費。
        </p>
      </div>

      <div className="mb-8">
        <PurchaseSteps label="購買 4 步驟（示意）" steps={steps} />
      </div>

      <section aria-labelledby="transfer-title" className="mb-8">
        <SectionTitle id="transfer-title">轉帳資訊（示範值）</SectionTitle>
        <dl className="grid gap-x-4 gap-y-2 rounded-lg border border-line bg-surface p-5 sm:grid-cols-[8rem_1fr]" data-testid="transfer-info">
          <dt className="text-fg-muted">銀行</dt>
          <dd>
            {payment.bankName}（{payment.bankCode}）
          </dd>
          <dt className="text-fg-muted">帳號</dt>
          <dd className="font-digits text-lg font-bold text-fg-strong" data-testid="account-number">
            {groupDigits(payment.accountNumber)}
          </dd>
          <dt className="text-fg-muted">戶名</dt>
          <dd>{payment.accountName}</dd>
          <dt className="text-fg-muted">應付</dt>
          <dd className="font-digits text-lg font-bold text-fg-strong">{formatNtd(order.amountDueSnapshot)}</dd>
        </dl>
      </section>

      <section aria-labelledby="report-title" className="mb-8">
        <SectionTitle id="report-title">回報轉帳</SectionTitle>
        <div className="rounded-lg border border-line bg-surface p-5">
          <ReportPaymentForm />
        </div>
      </section>

      <section aria-labelledby="content-title">
        <SectionTitle id="content-title">訂單內容</SectionTitle>
        <p data-testid="order-product">
          {order.productTitleSnapshot}｜{order.durationDaysSnapshot ? `${order.durationDaysSnapshot} 天` : "永久觀看"}｜{formatNtd(order.amountDueSnapshot)}
        </p>
        {course ? <p className="mt-4"><Link data-testid="order-faq-link" href={`/courses/${course.slug}#faq`}>付款與退款常見問題</Link></p> : null}
      </section>
    </Container>
  );
}
