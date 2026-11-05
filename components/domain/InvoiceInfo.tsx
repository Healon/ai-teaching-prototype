import { SectionTitle } from '@/components/ui/SectionTitle';
import { PlaceholderTag } from '@/components/ui/PlaceholderTag';
import { invoiceInfoCopy } from '@/lib/copy';
import type { OrderDTO } from '@/lib/data/types';
export function InvoiceInfo({ order, contactEmail }: { order: OrderDTO; contactEmail: string }) {
  return <section aria-labelledby="invoice-info-title" className="mt-8" data-testid="invoice-info">
    <SectionTitle id="invoice-info-title">{invoiceInfoCopy.title}</SectionTitle>
    <div className="rounded-lg border border-line bg-surface p-5 space-y-2">
      <p>{invoiceInfoCopy.how}</p><PlaceholderTag/>
      {order.taxId ? <p data-testid="invoice-company">{invoiceInfoCopy.company(order.taxId, order.invoiceTitle ?? '')}</p> : <p data-testid="invoice-personal">{invoiceInfoCopy.personal}</p>}
      <p>{invoiceInfoCopy.change(contactEmail)}</p>
      <p className="text-sm text-fg-muted">{invoiceInfoCopy.carrier}</p><PlaceholderTag/>
    </div>
  </section>;
}
