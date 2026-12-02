import { Shield } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { CopyButton } from './CopyButton';
import type { PaymentInfoDTO } from '@/lib/data/types';
import { transferCopy } from '@/lib/copy';
import { formatNtd } from '@/lib/format';
function groupDigits(n: string) { return n.replace(/(\d{4})(?=\d)/g, '$1 '); }
export function TransferInfo({ payment, amountDue, contactEmail, amountLabel }: { payment: PaymentInfoDTO; amountDue: number; contactEmail: string; amountLabel?: string }) {
  return <section aria-labelledby="transfer-title" className="mb-8">
    <SectionTitle id="transfer-title">轉帳資訊（示範值）</SectionTitle>
    <p className="mb-3">{transferCopy.verify(payment.accountName)}</p>
    <dl data-testid="transfer-info" className="grid gap-x-4 gap-y-3 rounded-lg border border-line bg-surface p-5 sm:grid-cols-[8rem_1fr_auto] sm:items-center">
      <dt>銀行</dt><dd>{payment.bankName}（{payment.bankCode}）</dd><dd><CopyButton value={payment.bankCode} label="複製銀行代碼" testId="copy-bank-code"/></dd>
      <dt>帳號</dt>
      <dd>
        <span aria-hidden data-testid="account-number" className="font-digits text-lg font-bold text-fg-strong select-text">{groupDigits(payment.accountNumber)}</span>
        <span className="sr-only">{payment.accountNumber}</span>
      </dd>
      <dd><CopyButton value={payment.accountNumber} label="複製帳號" testId="copy-account"/></dd>
      <dt>戶名</dt><dd>{payment.accountName}</dd><dd><CopyButton value={payment.accountName} label="複製戶名" testId="copy-account-name"/></dd>
      <dt>應付</dt><dd className="font-digits text-lg font-bold">{amountLabel ?? formatNtd(amountDue)}</dd><dd><CopyButton value={String(amountDue)} label="複製金額" testId="copy-amount"/></dd>
    </dl>
    <p className="mt-4 flex max-w-measure gap-2 text-base text-fg-muted">
      <Shield aria-hidden size={18} className="mt-1 flex-none" />
      <span>{transferCopy.fraudNotice(contactEmail)}</span>
    </p>
  </section>;
}
