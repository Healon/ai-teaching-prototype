import { describe, it, expect } from 'vitest';
import { createMockRepos } from '@/lib/data/mock';
import { DEFAULT_PROTO_NOW } from '@/lib/clock';
import { ensureSeeded, readServiceConfirmationMails, simulateAdminApproval } from '@/lib/client-store/demo';
import { clearAllDraftsOnSignOut, entityKey, readJSON } from '@/lib/client-store';
import { NEXT_UPLOAD_RESULT_KEY, reportKey, reportDraftKey, saveReport, readReport, confirmReport, readStoredOrder, writeReportDraft, readReportDraft, clearReportDraft, readNextUploadResult, setNextUploadResult, consumeNextUploadResult } from '@/lib/client-store/payment-report';
import type { MockMailDTO, OrderDTO, ReportRecord } from '@/lib/data/types';
function fakeStorage(): Storage { const data=new Map<string,string>();return {get length(){return data.size;},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,setItem:(k,v)=>{data.set(k,v);},removeItem:k=>{data.delete(k);},clear:()=>data.clear()}; }
async function setup() {
  const s=fakeStorage(), repos=createMockRepos(), ctx={userId:'u_m_wang',now:DEFAULT_PROTO_NOW};
  ensureSeeded('m_wang',await repos.seed.get(ctx),s);
  const order=(await repos.orders.getDemoOrderByCode(ctx,'K7Q2M9'))!;
  const record: ReportRecord={orderId:order.id,shortCode:order.shortCode,version:1,paidOn:'2026-10-10',amount:2400,accountLast5:'54321',evidence:{fileName:'evidence-demo.png',mime:'image/png',sizeBytes:1200},submittedAt:DEFAULT_PROTO_NOW,confirmPending:false};
  return {s,order,record};
}
describe('PM3 report store',()=>{
  it('saves, reads back and upserts one submitted order',async()=>{const {s,order,record}=await setup();expect(saveReport('m_wang',order,record,s)).toBe(true);expect(readReport('m_wang',order.id,s)).toEqual(record);expect(saveReport('m_wang',order,record,s)).toBe(true);expect(readJSON<OrderDTO[]>(entityKey('m_wang','orders'),s)).toHaveLength(1);expect(readStoredOrder('m_wang',order.id,s)?.status).toBe('submitted');});
  it('setItem failure returns false',async()=>{const {s,order,record}=await setup();s.setItem=()=>{throw Error('storage full');};expect(saveReport('m_wang',order,record,s)).toBe(false);});
  it('bad JSON returns null',async()=>{const {s,order}=await setup();s.setItem(reportKey('m_wang',order.id),'{bad');expect(readReport('m_wang',order.id,s)).toBeNull();});
  it('wrong orderId returns null',async()=>{const {s,order,record}=await setup();s.setItem(reportKey('m_wang',order.id),JSON.stringify({...record,orderId:'other'}));expect(readReport('m_wang',order.id,s)).toBeNull();});
  it('non-object returns null',async()=>{const {s,order}=await setup();s.setItem(reportKey('m_wang',order.id),'3');expect(readReport('m_wang',order.id,s)).toBeNull();});
  it('non-numeric version returns null',async()=>{const {s,order,record}=await setup();s.setItem(reportKey('m_wang',order.id),JSON.stringify({...record,version:'1'}));expect(readReport('m_wang',order.id,s)).toBeNull();});
  it('confirms interrupted record',async()=>{const {s,order,record}=await setup();saveReport('m_wang',order,{...record,confirmPending:true},s);expect(confirmReport('m_wang',order.id,s)?.confirmPending).toBe(false);});
  it('missing confirmation returns null',()=>{expect(confirmReport('m_wang','missing',fakeStorage())).toBeNull();});
  it('draft writes reads and clears three fields',async()=>{const {s,order}=await setup();const draft={paidOn:'2026-10-10',amount:'2400',last5:'54321'};expect(reportDraftKey('m_wang',order.id)).toContain(':draft:');writeReportDraft('m_wang',order.id,draft,s);expect(readReportDraft('m_wang',order.id,s)).toEqual(draft);clearReportDraft('m_wang',order.id,s);expect(readReportDraft('m_wang',order.id,s)).toBeNull();});
  it('invalid draft returns null',()=>{const s=fakeStorage();s.setItem(reportDraftKey('m_wang','x'),JSON.stringify({paidOn:'x',amount:2400,last5:'54321'}));expect(readReportDraft('m_wang','x',s)).toBeNull();});
  it('sign out clears draft but preserves report',async()=>{const {s,order,record}=await setup();saveReport('m_wang',order,record,s);writeReportDraft('m_wang',order.id,{paidOn:'x',amount:'x',last5:'x'},s);clearAllDraftsOnSignOut(s,fakeStorage());expect(readReportDraft('m_wang',order.id,s)).toBeNull();expect(readReport('m_wang',order.id,s)).toEqual(record);});
  it('next result defaults to success',()=>{expect(readNextUploadResult(fakeStorage())).toBe('success');});
  it('next result consumed once',()=>{const s=fakeStorage();setNextUploadResult('fail',s);expect(consumeNextUploadResult(s)).toBe('fail');expect(s.getItem(NEXT_UPLOAD_RESULT_KEY)).toBeNull();expect(consumeNextUploadResult(s)).toBe('success');});
  it('invalid next result defaults to success',()=>{const s=fakeStorage();s.setItem(NEXT_UPLOAD_RESULT_KEY,'"bad"');expect(readNextUploadResult(s)).toBe('success');});
  it('PM1 can approve saved report',async()=>{const {s,order,record}=await setup();saveReport('m_wang',order,record,s);expect(simulateAdminApproval('m_wang',DEFAULT_PROTO_NOW,s).status).toBe('approved');});
  it('核准服務訂單後保留既有觀看權限，並寄出上課確認示範信', async () => {
    const { s, order, record } = await setup();
    expect(saveReport('m_wang', order, record, s)).toBe(true);
    expect(simulateAdminApproval('m_wang', DEFAULT_PROTO_NOW, s).status).toBe('approved');
    const grantsKey = entityKey('m_wang', 'grants');
    const grantsBefore = readJSON<unknown[]>(grantsKey, s);
    expect(grantsBefore).toHaveLength(1);

    const ctx = { userId: order.userId, now: DEFAULT_PROTO_NOW, serviceSessionId: 'approval-store-test' };
    const serviceOrder = await createMockRepos().orders.createServiceOrder(ctx, 'S7Q2M9', {
      phone: '0912345678', termsAccepted: true,
    });
    if (!serviceOrder) throw Error('找不到有效的示範服務報價');
    expect(saveReport('service', serviceOrder, {
      ...record, orderId: serviceOrder.id, shortCode: serviceOrder.shortCode, amount: serviceOrder.amountDueSnapshot,
    }, s)).toBe(true);

    expect(simulateAdminApproval('m_wang', DEFAULT_PROTO_NOW, s)).toMatchObject({
      status: 'approved', order: { id: serviceOrder.id, status: 'approved' },
    });
    expect(readJSON(grantsKey, s)).toEqual(grantsBefore);
    expect(s.getItem(entityKey('service', 'grants'))).toBeNull();
    const mails = readServiceConfirmationMails(serviceOrder.buyerEmail, s);
    expect(mails).toHaveLength(1);
    expect(mails[0]?.eventType).toBe('service_confirmed');
    expect(mails[0]?.subject).not.toMatch(/開通|開始觀看/);
    expect(mails[0]).toMatchObject({ sender: '仁品創課', subject: '【已確認上課】仁品創課｜統計諮詢' });
    expect(mails[0]?.subject).not.toContain('示範課程網');
  });

  it('課程開通信沿用預設寄件人，主旨沿用示範課程網', async () => {
    const { s, order, record } = await setup();
    expect(saveReport('m_wang', order, record, s)).toBe(true);
    expect(simulateAdminApproval('m_wang', DEFAULT_PROTO_NOW, s).status).toBe('approved');
    const [mail] = readJSON<MockMailDTO[]>(entityKey('m_wang', 'mails'), s) ?? [];
    expect(mail).toMatchObject({ eventType: 'approved', subject: expect.stringContaining('示範課程網') });
    expect(mail?.sender).toBeUndefined();
    expect(mail?.subject).not.toContain('仁品創課');
  });

  it.each([
    { title: '送出時間優先於寫入及建單順序', courseAt: '2026-10-10T21:40:00+08:00', first: 'course', winner: 'course' },
    { title: '同一時刻最後寫入課程', courseAt: '2026-10-10T13:30:00Z', first: 'service', winner: 'course' },
    { title: '同一時刻最後寫入服務', courseAt: DEFAULT_PROTO_NOW, first: 'course', winner: 'service' },
  ] as const)('兩筆待核准時依回報挑選：$title', async ({ title, courseAt, first, winner }) => {
    const { s, order, record } = await setup();
    const ctx = { userId: order.userId, now: DEFAULT_PROTO_NOW, serviceSessionId: title };
    const serviceOrder = await createMockRepos().orders.createServiceOrder(ctx, 'S7Q2M9', {
      phone: '0912345678', termsAccepted: true,
    });
    if (!serviceOrder) throw Error('找不到有效的示範服務報價');
    const submissions = {
      course: () => saveReport('m_wang', order, { ...record, submittedAt: courseAt }, s),
      service: () => saveReport('service', serviceOrder, {
        ...record, orderId: serviceOrder.id, shortCode: serviceOrder.shortCode, amount: serviceOrder.amountDueSnapshot,
        confirmPending: true,
      }, s),
    };
    const second = first === 'course' ? 'service' : 'course';
    expect(submissions[first]()).toBe(true);
    expect(submissions[second]()).toBe(true);
    expect(confirmReport('service', serviceOrder.id, s)?.confirmPending).toBe(false);

    const accordingToKind = { course: order, service: serviceOrder };
    const other = winner === 'course' ? 'service' : 'course';
    expect(simulateAdminApproval('m_wang', DEFAULT_PROTO_NOW, s)).toMatchObject({
      status: 'approved', order: { id: accordingToKind[winner].id },
    });
    expect(simulateAdminApproval('m_wang', DEFAULT_PROTO_NOW, s)).toMatchObject({
      status: 'approved', order: { id: accordingToKind[other].id },
    });
    expect(simulateAdminApproval('m_wang', DEFAULT_PROTO_NOW, s)).toEqual({ status: 'no_pending' });
  });
});
