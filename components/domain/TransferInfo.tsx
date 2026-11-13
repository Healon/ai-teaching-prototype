import { SectionTitle } from '@/components/ui/SectionTitle';
import { CopyButton } from './CopyButton';
import type { PaymentInfoDTO } from '@/lib/data/types';
import { formatNtd } from '@/lib/format';
function groupDigits(n: string) { return n.replace(/(\d{4})(?=\d)/g, '$1 '); }
export function TransferInfo({ payment, amountDue }: { payment: PaymentInfoDTO; amountDue: number }) {
  return <section aria-labelledby="transfer-title" className="mb-8">
    <SectionTitle id="transfer-title">轉帳資訊（示範值）</SectionTitle>
    <dl data-testid="transfer-info" className="grid gap-x-4 gap-y-3 rounded-lg border border-line bg-surface p-5 sm:grid-cols-[8rem_1fr_auto] sm:items-center">
      <dt>銀行</dt><dd>{payment.bankName}（{payment.bankCode}）</dd><dd><CopyButton value={payment.bankCode} label="複製銀行代碼" testId="copy-bank-code"/></dd>
      <dt>帳號</dt><dd><span data-testid="account-number" className="font-digits text-lg font-bold text-fg-strong">{groupDigits(payment.accountNumber)}</span></dd><dd><CopyButton value={payment.accountNumber} label="複製帳號" testId="copy-account"/></dd>
      <dt>戶名</dt><dd>{payment.accountName}</dd><dd><CopyButton value={payment.accountName} label="複製戶名" testId="copy-account-name"/></dd>
      <dt>應付</dt><dd className="font-digits text-lg font-bold">{formatNtd(amountDue)}</dd><dd><CopyButton value={String(amountDue)} label="複製金額" testId="copy-amount"/></dd>
    </dl>
  </section>;
}
