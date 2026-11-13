import { isAfter } from '@/lib/clock';
import { reportCopy } from '@/lib/copy';
import type { OrderDTO, OrderStatus, ReportRecord } from '@/lib/data/types';

export const MAX_EVIDENCE_BYTES = 10 * 1024 * 1024;
export const EVIDENCE_MIME = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'] as const;
export const EVIDENCE_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'] as const;
export const EVIDENCE_ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf';
export const UPLOAD_CHECK_MS = 300;
export const UPLOAD_SIM_MS = 1200;
export const CONFIRM_SIM_MS = 800;
export type EvidenceState = 'none' | 'checking' | 'uploading' | 'uploaded' | 'error';
export type ReportField = 'evidence' | 'paidOn' | 'amount' | 'last5' | 'ack';
export interface ReportFieldError { field: ReportField; message: string }
export interface ReportInput {
  mode: 'new' | 'correction'; evidenceState: EvidenceState; paidOn: string; amount: string; last5: string; ack: boolean;
}
export type OrderView = 'pending_payment' | 'submitted' | 'submitted_bank_proof' | 'needs_correction'
  | 'needs_supplement' | 'approved' | 'expired' | 'cancelled' | 'refund_revoked';

export function checkEvidenceFiles(files: ReadonlyArray<{ name: string; type: string; size: number }>): { ok: true } | { ok: false; reason: 'count' | 'type' | 'empty' | 'size' } {
  if (files.length !== 1) return { ok: false, reason: 'count' };
  const f = files[0]!;
  if (!EVIDENCE_MIME.some(m => m === f.type) && !(f.type === '' && EVIDENCE_EXT.some(ext => f.name.toLowerCase().endsWith(ext)))) return { ok: false, reason: 'type' };
  if (f.size === 0) return { ok: false, reason: 'empty' };
  if (f.size > MAX_EVIDENCE_BYTES) return { ok: false, reason: 'size' };
  return { ok: true };
}
export function normalizeDigits(raw: string): string { return raw.normalize('NFKC').replace(/\D/g, ''); }
export function validateReport(input: ReportInput, bounds: { today: string; minDate: string }): { ok: true; value: { paidOn: string; amount: number; accountLast5: string } } | { ok: false; errors: ReportFieldError[] } {
  const errors: ReportFieldError[] = [];
  const e = reportCopy.errors;
  const add = (field: ReportField, message: string) => { errors.push({ field, message }); };
  if (input.mode === 'new') {
    if (input.evidenceState === 'none' || input.evidenceState === 'error') add('evidence', e.evidenceMissing);
    else if (input.evidenceState === 'checking' || input.evidenceState === 'uploading') add('evidence', e.evidenceUploading);
  }
  if (!input.paidOn) add('paidOn', e.paidOnMissing);
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.paidOn)) add('paidOn', e.paidOnInvalid);
  else if (input.paidOn > bounds.today) add('paidOn', e.paidOnFuture);
  else if (input.paidOn < bounds.minDate) add('paidOn', e.paidOnBeforeOrder);
  const amount = normalizeDigits(input.amount), last5 = normalizeDigits(input.last5);
  if (!amount) add('amount', e.amountMissing);
  else if (amount.length > 7 || Number(amount) === 0) add('amount', e.amountInvalid);
  if (!last5) add('last5', e.last5Missing);
  else if (last5.length !== 5) add('last5', e.last5Invalid);
  if (input.ack !== true) add('ack', e.ackMissing);
  return errors.length ? { ok: false, errors } : { ok: true, value: { paidOn: input.paidOn, amount: Number(amount), accountLast5: last5 } };
}
export function amountDiffers(amountRaw: string, due: number): boolean {
  const digits = normalizeDigits(amountRaw);
  return digits !== '' && Number(digits) !== due;
}
export function deriveOrderView(a: { order: OrderDTO; restoredByBankProof: boolean; record: ReportRecord | null; storedStatus: OrderStatus | null; now: string }): OrderView {
  if (a.storedStatus === 'approved') return 'approved';
  if (a.record !== null) return 'submitted';
  if (a.order.status === 'submitted') return a.restoredByBankProof ? 'submitted_bank_proof' : 'submitted';
  if (a.order.status === 'pending_payment' && isAfter(a.now, a.order.paymentDeadlineAt)) return 'expired';
  return a.order.status;
}
export function stepStatesFor(view: OrderView): Array<'done' | 'current' | 'upcoming'> | null {
  if (view === 'pending_payment' || view === 'needs_correction') return ['done', 'current', 'upcoming', 'upcoming'];
  if (view === 'submitted' || view === 'submitted_bank_proof' || view === 'needs_supplement') return ['done', 'done', 'done', 'current'];
  if (view === 'approved') return ['done', 'done', 'done', 'done'];
  return null;
}
