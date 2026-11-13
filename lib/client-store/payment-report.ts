'use client';
import { entityKey, readJSON, writeJSON, removeKey, storage } from './index';
import type { ProtoIdentity, OrderDTO, ReportRecord, NextUploadResult } from '@/lib/data/types';

export const NEXT_UPLOAD_RESULT_KEY = 'proto:v1:demo:next-upload-result';
export function reportKey(identity: ProtoIdentity, orderId: string): string { return entityKey(identity, `report:${orderId}`); }
export function reportDraftKey(identity: ProtoIdentity, orderId: string): string { return entityKey(identity, `draft:report:${orderId}`); }
export function readReport(identity: ProtoIdentity, orderId: string, injected?: Storage): ReportRecord | null {
  const r = readJSON<ReportRecord>(reportKey(identity, orderId), injected);
  return r && typeof r === 'object' && r.orderId === orderId && typeof r.version === 'number' ? r : null;
}
export function saveReport(identity: ProtoIdentity, order: OrderDTO, record: ReportRecord, injected?: Storage): boolean {
  if (!storage(injected)) return false;
  try {
    writeJSON(reportKey(identity, order.id), record, injected);
    const orders = readJSON<OrderDTO[]>(entityKey(identity, 'orders'), injected) ?? [];
    writeJSON(entityKey(identity, 'orders'), [...orders.filter(o => o.id !== order.id), { ...order, status: 'submitted' }], injected);
    const r = readReport(identity, order.id, injected);
    return r !== null && r.version === record.version && r.submittedAt === record.submittedAt && r.confirmPending === record.confirmPending;
  } catch { return false; }
}
export function confirmReport(identity: ProtoIdentity, orderId: string, injected?: Storage): ReportRecord | null {
  const r = readReport(identity, orderId, injected);
  if (!r) return null;
  writeJSON(reportKey(identity, orderId), { ...r, confirmPending: false }, injected);
  return readReport(identity, orderId, injected);
}
export function readStoredOrder(identity: ProtoIdentity, orderId: string, injected?: Storage): OrderDTO | null {
  return readJSON<OrderDTO[]>(entityKey(identity, 'orders'), injected)?.find(o => o.id === orderId) ?? null;
}
export function readReportDraft(identity: ProtoIdentity, orderId: string, injected?: Storage): { paidOn: string; amount: string; last5: string } | null {
  const d = readJSON<{ paidOn: string; amount: string; last5: string }>(reportDraftKey(identity, orderId), injected);
  return d && typeof d.paidOn === 'string' && typeof d.amount === 'string' && typeof d.last5 === 'string' ? d : null;
}
export function writeReportDraft(identity: ProtoIdentity, orderId: string, draft: { paidOn: string; amount: string; last5: string }, injected?: Storage): void {
  try { writeJSON(reportDraftKey(identity, orderId), draft, injected); } catch { /* 草稿無法儲存時繼續填表。 */ }
}
export function clearReportDraft(identity: ProtoIdentity, orderId: string, injected?: Storage): void { removeKey(reportDraftKey(identity, orderId), injected); }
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
