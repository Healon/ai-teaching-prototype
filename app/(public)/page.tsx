import { CircleCheck, CircleMinus, CircleX, Hourglass, Pencil, Wallet } from "lucide-react";
import type { Metadata } from "next";
import { PurchaseSteps } from "@/components/domain/PurchaseSteps";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { authCopy, instructorModeLabels } from "@/lib/copy";
import { instructorLabel, resolveInstructorMode } from "@/lib/instructor";

export const metadata: Metadata = { title: "PM0 殼頁" };

const typeScale = [
  { cls: "text-xs", px: 15, note: "最小字級：時間戳、註記" },
  { cls: "text-sm", px: 16, note: "表格、徽章、次要說明" },
  { cls: "text-base", px: 18, note: "內文預設、按鈕、輸入框" },
  { cls: "text-lg", px: 20, note: "卡片標題" },
  { cls: "text-xl", px: 24, note: "區塊標題" },
  { cls: "text-2xl", px: 28, note: "手機 h1、手機價格" },
  { cls: "text-3xl", px: 32, note: "桌機頁面標題、桌機價格" },
  { cls: "text-4xl", px: 40, note: "桌機 hero h1" },
] as const;

export default async function HomeShellPage({ searchParams }: { searchParams: Promise<{ signedOut?: string | string[] }> }) {
  const mode = resolveInstructorMode();
  const signedOut = (await searchParams).signedOut === "1";

  return (
    <>
      <section
        aria-labelledby="hero-title"
        data-testid="hero"
        className="fixed-dark border-b border-line-subtle bg-[radial-gradient(60%_90%_at_82%_40%,rgba(227,38,82,.38),transparent_70%),linear-gradient(180deg,#0B0C0D,#000)]"
      >
        <Container className="py-12 md:py-16">
          <p className="inline-flex min-h-8 items-center rounded-pill border border-line bg-input px-3.5 text-sm">
            PM0 骨架與守門｜殼頁
          </p>
          {signedOut ? <div role="status" data-testid="signed-out-notice"><Alert tone="success">{authCopy.signout.done}</Alert></div> : null}
          <h1 id="hero-title" className="mt-4 mb-3 text-2xl font-bold text-fg-strong md:text-4xl">
            示範課程網原型：
            <span className="block">設計系統與守門骨架</span>
          </h1>
          <p className="max-w-measure text-lg">
            這一頁只展示 PM0 的骨架：深色預設、淺色切換、原型色帶與基本元件。內容全部為示意，不是正式產品。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/courses/academic-teaching-agent">看示範課程頁</ButtonLink>
            <ButtonLink href="#components" variant="secondary">
              看元件樣式
            </ButtonLink>
            <ButtonLink href="/courses" variant="ghost">
              所有課程
            </ButtonLink>
            <ButtonLink href="/dev" variant="ghost">
              示範工具
            </ButtonLink>
          </div>
          <p className="mt-5 text-xs text-fg-muted">Hero 為固定深色帶，兩種主題相同（焦點環為琥珀色）。</p>
        </Container>
      </section>

      <Container className="flex flex-col gap-12 pt-10">
        <section aria-labelledby="steps-title">
          <SectionTitle id="steps-title">購買 4 步驟</SectionTitle>
          <PurchaseSteps
            label="購買 4 步驟（示意）"
            steps={[
              { title: "建立訂單", detail: "確認課程與金額", state: "done" },
              { title: "7 天內轉帳", detail: "收款帳號在訂單頁", state: "current" },
              { title: "回報轉帳", detail: "上傳截圖與後五碼", state: "upcoming" },
              { title: "核款後開通", detail: "管理員確認後開始計時", state: "upcoming" },
            ]}
          />
        </section>

        <section aria-labelledby="components" id="components">
          <SectionTitle id="components-title">按鈕</SectionTitle>
          <div className="flex flex-col gap-4 rounded-lg border border-line-subtle bg-surface p-5">
            <div className="flex flex-wrap gap-3">
              <Button>主要按鈕</Button>
              <Button variant="secondary">次要按鈕</Button>
              <Button variant="ghost">文字按鈕</Button>
              <Button variant="danger">破壞性操作</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">小按鈕</Button>
              <Button variant="secondary" size="sm">
                小次要按鈕
              </Button>
              <Button disabled>停用</Button>
              <Button loading variant="secondary">
                送出
              </Button>
            </div>
            <p className="text-xs text-fg-muted">主要按鈕 48px 高、小按鈕 44px；焦點環 3px＋2px offset。</p>
          </div>
        </section>

        <section aria-labelledby="type-title">
          <SectionTitle id="type-title">字級</SectionTitle>
          <ul className="flex flex-col divide-y divide-line-subtle rounded-lg border border-line-subtle bg-surface">
            {typeScale.map((t) => (
              <li key={t.cls} className="flex flex-col gap-1 px-5 py-3 md:flex-row md:items-baseline md:gap-6">
                <span className="w-40 flex-none font-digits text-sm text-fg-muted">
                  {t.cls}・{t.px}px
                </span>
                <span className={`${t.cls} text-fg-strong`} data-testid={`type-${t.cls}`}>
                  {t.note}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="status-title">
          <SectionTitle id="status-title">狀態語彙</SectionTitle>
          <div className="flex flex-wrap gap-3 rounded-lg border border-line-subtle bg-surface p-5">
            <Badge tone="info" icon={<Wallet aria-hidden size={16} />}>待付款</Badge>
            <Badge tone="neutral" icon={<Hourglass aria-hidden size={16} />}>待核准</Badge>
            <Badge tone="warning" icon={<Pencil aria-hidden size={16} />}>需更正資料</Badge>
            <Badge tone="success" icon={<CircleCheck aria-hidden size={16} />}>已開通</Badge>
            <Badge tone="muted" icon={<CircleMinus aria-hidden size={16} />}>已失效</Badge>
            <Badge tone="danger" icon={<CircleX aria-hidden size={16} />}>已退款／撤銷</Badge>
          </div>
        </section>

        <section aria-labelledby="instructor-title">
          <SectionTitle id="instructor-title">講師顯示</SectionTitle>
          <dl className="grid gap-2 rounded-lg border border-line-subtle bg-surface p-5 md:grid-cols-[12rem_1fr]">
            <dt className="text-fg-muted">目前模式</dt>
            <dd data-testid="instructor-mode">{instructorModeLabels[mode]}</dd>
            <dt className="text-fg-muted">範例課程講師</dt>
            <dd data-testid="instructor-names">
              {instructorLabel("A", mode)}、{instructorLabel("B", mode)}
            </dd>
          </dl>
          <p className="mt-2 text-xs text-fg-muted">講師顯示只由部署設定決定，瀏覽器無法切換。</p>
        </section>
      </Container>
    </>
  );
}
