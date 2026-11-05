import { describe, it, expect } from 'vitest';
import { createMockRepos } from '@/lib/data/mock';
import { DEFAULT_PROTO_NOW } from '@/lib/clock';
import { ensureSeeded, simulateAdminApproval } from '@/lib/client-store/demo';
import { clearAllDraftsOnSignOut, entityKey, readJSON } from '@/lib/client-store';
import { NEXT_UPLOAD_RESULT_KEY, reportKey, reportDraftKey, saveReport, readReport, confirmReport, readStoredOrder, writeReportDraft, readReportDraft, clearReportDraft, readNextUploadResult, setNextUploadResult, consumeNextUploadResult } from '@/lib/client-store/payment-report';
import type { OrderDTO, ReportRecord } from '@/lib/data/types';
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
});
