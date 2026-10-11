import { Info } from "lucide-react";
import { PurchaseSteps } from "@/components/domain/PurchaseSteps";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";

export interface PurchaseCardProps {
  priceText: string;
  priceAriaLabel: string;
  /** 例：「管理員確認付款並開通後，可觀看 90 天」 */
  durationText: string;
  payeeName: string;
  buyHref: string;
  buyLabel: string;
  paymentNotice: string;
  refundNote: string;
  steps: Array<{ title: string; detail: string }>;
  /** 價格或期限為「佔位，待業主提供」時顯示標記 */
  placeholder?: boolean;
}

/** 購買資訊卡（桌機 340px 黏性；手機放 hero 之後）。純展示、只吃 props。 */
export function PurchaseCard(p: PurchaseCardProps) {
  return (
    <section aria-labelledby="purchase-title" data-testid="purchase-card" className="rounded-lg border border-line bg-surface p-5">
      <h2 id="purchase-title" className="sr-only">
        購買資訊
      </h2>
      <p
        data-testid="price"
        aria-label={p.priceAriaLabel}
        className="font-digits text-3xl font-bold leading-tight text-fg-strong"
      >
        {p.priceText}
      </p>
      {p.placeholder ? (
        <p className="mt-1">
          <PlaceholderTag />
        </p>
      ) : null}
      <p className="mt-3">{p.durationText}</p>
      <p className="mt-2 text-sm text-fg-muted">
        付款方式：銀行轉帳
        <br />
        收款方：{p.payeeName}
      </p>
      <p className="mt-3 flex gap-2 rounded-md bg-status-info-bg p-3 text-sm text-status-info-fg">
        <Info aria-hidden size={18} className="mt-1 flex-none" />
        <span>{p.paymentNotice}</span>
      </p>
      <ButtonLink href={p.buyHref} className="mt-4 w-full" data-testid="buy-desktop">
        {p.buyLabel}
      </ButtonLink>
      <p className="mt-3 text-sm text-fg-muted" data-testid="refund-note">
        {p.refundNote}
      </p>
      <div className="mt-5">
        <PurchaseSteps stacked label="購買 4 步驟（示意）" steps={p.steps.map((s, i) => ({ ...s, state: i === 0 ? "current" : "upcoming" }))} />
      </div>
    </section>
  );
}

/** 手機底部固定購買列（76px）。桌機隱藏；頁面底部需預留同高度空間。 */
export function MobilePurchaseBar({ priceText, priceAriaLabel, buyHref, buyLabel }: Pick<PurchaseCardProps, "priceText" | "priceAriaLabel" | "buyHref" | "buyLabel">) {
  return (
    <div
      data-testid="mobile-purchase-bar"
      data-mobile-purchase-bar
      className="fixed inset-x-0 bottom-0 z-40 flex h-mobile-cta items-center justify-between gap-3 border-t border-line bg-sticky px-4 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <p aria-label={priceAriaLabel} className="font-digits text-2xl font-bold text-fg-strong">
        {priceText}
      </p>
      <ButtonLink href={buyHref} className="flex-none" data-testid="buy-mobile">
        {buyLabel}
      </ButtonLink>
    </div>
  );
}
