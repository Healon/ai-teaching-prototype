import Link from "next/link";
import { checkoutCopy } from "@/lib/copy";

export function CheckoutRefund({ href, label, linkClassName }: { href: string; label: string; linkClassName?: string }) {
  return (
    <section aria-labelledby="refund-title" className="rounded-lg border border-line bg-surface p-5">
      <h2 id="refund-title" className="mb-3 text-lg font-bold text-fg-strong">退款說明</h2>
      <p data-testid="checkout-refund">{checkoutCopy.refundNote}</p>
      <p className="mt-3"><Link data-testid="checkout-faq-link" href={href} className={linkClassName}>{label}</Link></p>
    </section>
  );
}
