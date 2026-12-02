import { Wallet, Hourglass, Pencil, Mail, CircleCheck, CircleMinus, Undo2 } from 'lucide-react';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { ButtonLink, buttonClasses } from '@/components/ui/Button';
import { CopyButton } from './CopyButton';
import { orderCopy } from '@/lib/copy';
import { serviceOrderCopy as service } from '@/lib/copy/service-order';
import { addDaysIso } from '@/lib/clock';
import { formatExpiry, formatShortCode, formatTaipeiDateTime } from '@/lib/format';
import type { OrderDTO } from '@/lib/data/types';
import type { OrderView } from '@/lib/rules/payment-report';
const tones: Record<BadgeTone, string> = {
  info: 'bg-status-info-bg text-status-info-fg', neutral: 'bg-status-neutral-bg text-status-neutral-fg',
  warning: 'bg-status-warning-bg text-status-warning-fg', success: 'bg-status-success-bg text-status-success-fg',
  muted: 'bg-status-muted-bg text-status-muted-fg', danger: 'bg-status-danger-bg text-status-danger-fg',
};
const views = {
  pending_payment: { tone: 'info', Icon: Wallet, badge: orderCopy.status.pending.badge },
  submitted: { tone: 'neutral', Icon: Hourglass, badge: orderCopy.status.submitted.badge },
  submitted_bank_proof: { tone: 'neutral', Icon: Hourglass, badge: orderCopy.status.bankProof.badge },
  needs_correction: { tone: 'warning', Icon: Pencil, badge: orderCopy.status.correction.badge },
  needs_supplement: { tone: 'warning', Icon: Mail, badge: orderCopy.status.supplement.badge },
  approved: { tone: 'success', Icon: CircleCheck, badge: orderCopy.status.approved.badge },
  expired: { tone: 'muted', Icon: CircleMinus, badge: orderCopy.status.expired.badge },
  cancelled: { tone: 'muted', Icon: CircleMinus, badge: orderCopy.status.cancelled.badge },
  refund_revoked: { tone: 'danger', Icon: Undo2, badge: orderCopy.status.revoked.badge },
} as const;
export function OrderStatusView({ view, order, memberNote, approvedAt, now, contactEmail, rebuyHref }: { view: OrderView; order: OrderDTO; memberNote: string | null; approvedAt: string | null; now: string; contactEmail: string; rebuyHref: string }) {
  const { tone, Icon, badge } = views[view], c = orderCopy.status;
  return <div data-testid="order-status" data-view={view} className={`mb-6 rounded-lg p-5 ${tones[tone]}`}>
    <p className="mb-2"><Badge tone={tone} icon={<Icon aria-hidden size={16}/>}>{view === 'approved' && order.kind === 'service' ? service.confirmed : badge}</Badge></p>
    {view === 'pending_payment' && <p>{c.pending.before}<strong data-testid="order-deadline">{formatTaipeiDateTime(order.paymentDeadlineAt, { withSeconds: true })}</strong>{c.pending.after}</p>}
    {view === 'submitted' && <p>{c.submitted.body}</p>}
    {view === 'submitted_bank_proof' && <p>{c.bankProof.body}</p>}
    {view === 'needs_correction' && <><p>{c.correction.lead}</p>{memberNote !== null && <p data-testid="order-member-note">「{memberNote}」</p>}<p>{c.correction.body}</p></>}
    {view === 'needs_supplement' && <><p>{c.supplement.body(memberNote ?? '', contactEmail, formatShortCode(order.shortCode))}</p><div className="my-3 flex flex-wrap gap-3"><a data-testid="supplement-mailto" className={buttonClasses('primary')} href={`mailto:${contactEmail}?subject=${encodeURIComponent(orderCopy.supplementSubject(formatShortCode(order.shortCode)))}`}>{c.supplement.mailto}</a><CopyButton value={contactEmail} label={c.supplement.copyEmail} testId="copy-contact-email"/><CopyButton value={formatShortCode(order.shortCode)} label={c.supplement.copyCode} testId="copy-order-code"/></div><p data-testid="supplement-sent-hint">{c.supplement.sentHint}</p></>}
    {view === 'approved' && (order.kind === 'service' ? <>
      <p>{service.confirmedBody(order.scheduleNote)}</p>
      <p className="mt-2">{service.noVideos}</p>
      <p>{service.reschedule(contactEmail)}</p>
    </> : <><p>{c.approved.body(formatExpiry({ endsAt: order.durationDaysSnapshot === null ? null : addDaysIso(approvedAt ?? order.createdAt, order.durationDaysSnapshot), now }))}</p><ButtonLink href="/me" data-testid="order-start-learning">{c.approved.cta}</ButtonLink></>)}
    {view === 'expired' && <p>{c.expired.body(formatTaipeiDateTime(order.paymentDeadlineAt, { withSeconds: true }), contactEmail)}</p>}
    {view === 'cancelled' && <p>{c.cancelled.body(contactEmail)}</p>}
    {(view === 'expired' || view === 'cancelled') && <ButtonLink href={rebuyHref} data-testid="order-rebuy">{order.kind === 'service' ? service.inquireAgain : orderCopy.rebuy}</ButtonLink>}
    {view === 'refund_revoked' && <p>{order.kind === 'service' ? service.revoked : c.revoked.body}</p>}
  </div>;
}
