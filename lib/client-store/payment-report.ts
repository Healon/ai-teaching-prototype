'use client';
import { entityKey, readJSON, writeJSON, removeKey, storage, type StorageScope } from './index';
import type { OrderDTO, ReportRecord, NextUploadResult } from '@/lib/data/types';

export const NEXT_UPLOAD_RESULT_KEY = 'proto:v1:demo:next-upload-result';
const REPORT_WRITE_ORDER_KEY = 'proto:v1:demo:report-write-order';
type StoredReport = ReportRecord & { writePosition?: number };

export function reportKey(identity: StorageScope, orderId: string): string { return entityKey(identity, `report:${orderId}`); }
export function reportDraftKey(identity: StorageScope, orderId: string): string { return entityKey(identity, `draft:report:${orderId}`); }

/** 兩種訂單共用寫入順序，支援 Web Locks 時跨分頁也依序送出。 */
export async function withReportSubmission(submit: () => void): Promise<void> {
  return navigator.locks ? navigator.locks.request('proto-report-submission', submit) : submit();
}

export function readStoredReport(identity: StorageScope, orderId: string, injected?: Storage): StoredReport | null {
  const r = readJSON<StoredReport>(reportKey(identity, orderId), injected);
  return r && typeof r === 'object' && r.orderId === orderId && typeof r.version === 'number' ? r : null;
}
export function readReport(identity: StorageScope, orderId: string, injected?: Storage): ReportRecord | null {
  const stored = readStoredReport(identity, orderId, injected);
  if (!stored) return null;
  const { writePosition: _writePosition, ...record } = stored;
  return record;
}
export function saveReport(identity: StorageScope, order: OrderDTO, record: ReportRecord, injected?: Storage): boolean {
  if (!storage(injected)) return false;
  try {
    const previousPosition = readJSON<number>(REPORT_WRITE_ORDER_KEY, injected) ?? 0;
    const writePosition = (Number.isSafeInteger(previousPosition) ? previousPosition : 0) + 1;
    writeJSON(REPORT_WRITE_ORDER_KEY, writePosition, injected);
    writeJSON(reportKey(identity, order.id), { ...record, writePosition }, injected);
    const orders = readJSON<OrderDTO[]>(entityKey(identity, 'orders'), injected) ?? [];
    writeJSON(entityKey(identity, 'orders'), [...orders.filter(o => o.id !== order.id), { ...order, status: 'submitted' }], injected);
    const r = readReport(identity, order.id, injected);
    return r !== null && r.version === record.version && r.submittedAt === record.submittedAt && r.confirmPending === record.confirmPending;
  } catch { return false; }
}
export function confirmReport(identity: StorageScope, orderId: string, injected?: Storage): ReportRecord | null {
  const r = readStoredReport(identity, orderId, injected);
  if (!r) return null;
  writeJSON(reportKey(identity, orderId), { ...r, confirmPending: false }, injected);
  return readReport(identity, orderId, injected);
}
export function readStoredOrder(identity: StorageScope, orderId: string, injected?: Storage): OrderDTO | null {
  return readJSON<OrderDTO[]>(entityKey(identity, 'orders'), injected)?.find(o => o.id === orderId) ?? null;
}
export function readReportDraft(identity: StorageScope, orderId: string, injected?: Storage): { paidOn: string; amount: string; last5: string } | null {
  const d = readJSON<{ paidOn: string; amount: string; last5: string }>(reportDraftKey(identity, orderId), injected);
  return d && typeof d.paidOn === 'string' && typeof d.amount === 'string' && typeof d.last5 === 'string' ? d : null;
}
export function writeReportDraft(identity: StorageScope, orderId: string, draft: { paidOn: string; amount: string; last5: string }, injected?: Storage): void {
  try { writeJSON(reportDraftKey(identity, orderId), draft, injected); } catch { /* 草稿無法儲存時繼續填表。 */ }
}
export function clearReportDraft(identity: StorageScope, orderId: string, injected?: Storage): void { removeKey(reportDraftKey(identity, orderId), injected); }
export function readNextUploadResult(injected?: Storage): NextUploadResult {
  const v = readJSON<unknown>(NEXT_UPLOAD_RESULT_KEY, injected);
  return v === 'success' || v === 'fail' || v === 'interrupted' ? v : 'success';
}
export function setNextUploadResult(value: NextUploadResult, injected?: Storage): void { writeJSON(NEXT_UPLOAD_RESULT_KEY, value, injected); }
export function consumeNextUploadResult(injected?: Storage): NextUploadResult {
  const v = readNextUploadResult(injected);
  removeKey(NEXT_UPLOAD_RESULT_KEY, injected);
  return v;
}
