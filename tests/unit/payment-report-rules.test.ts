import { describe, it, expect } from 'vitest';
import { checkEvidenceFiles, normalizeDigits, validateReport, amountDiffers, deriveOrderView, stepStatesFor, type ReportInput, type OrderView } from '@/lib/rules/payment-report';
import { formatFileSize } from '@/lib/format';
import { reportCopy, orderCopy, invoiceInfoCopy, organizerCopy, courseCopy, PLACEHOLDER_TEXT } from '@/lib/copy';
import { createMockRepos } from '@/lib/data/mock';
import { DEFAULT_PROTO_NOW } from '@/lib/clock';
import type { ReportRecord, OrderDTO } from '@/lib/data/types';
const file = { name: 'a.png', type: 'image/png', size: 1200 };
const bounds = { today: '2026-10-10', minDate: '2026-10-08' };
const valid: ReportInput = { mode: 'new', evidenceState: 'uploaded', paidOn: '2026-10-10', amount: '2400', last5: '54321', ack: true };
function strings(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'function') return String(value('X', 'X', 'X'));
  if (value && typeof value === 'object') return Object.values(value).map(strings).join(' ');
  return '';
}
describe('PM3 evidence rules', () => {
  const cases: Array<[string, typeof file[], string | null]> = [
    ['zero', [], 'count'], ['two', [file,file], 'count'], ['gif', [{...file,type:'image/gif'}], 'type'],
    ['empty MIME uppercase PNG', [{...file,type:'',name:'a.PNG'}], null], ['empty MIME HEIC', [{...file,type:'',name:'a.heic'}], 'type'],
    ['HEIC MIME', [{...file,type:'image/heic'}], 'type'], ['empty file', [{...file,size:0}], 'empty'],
    ['exact 10 MB', [{...file,size:10485760}], null], ['10 MB plus one', [{...file,size:10485761}], 'size'],
    ['type before size', [{...file,type:'image/gif',size:20971520}], 'type'], ['PDF', [{name:'a.pdf',type:'application/pdf',size:1024}], null],
  ];
  for (const [name,files,reason] of cases) it(name, () => { expect(checkEvidenceFiles(files)).toEqual(reason ? {ok:false,reason} : {ok:true}); });
  for (const [raw,expected] of [['２，４００','2400'],[' 2 400 元','2400'],['abc','']] as const) it(`normalize ${raw}`, () => { expect(normalizeDigits(raw)).toBe(expected); });
});
describe('PM3 report validation', () => {
  const empty: ReportInput = {mode:'new',evidenceState:'none',paidOn:'',amount:'',last5:'',ack:false};
  it('new empty field order', () => { const r=validateReport(empty,bounds); expect(r.ok).toBe(false); if(!r.ok) expect(r.errors.map(e=>e.field)).toEqual(['evidence','paidOn','amount','last5','ack']); });
  it('correction ignores evidence', () => { const r=validateReport({...empty,mode:'correction'},bounds); if(r.ok) throw Error('expected errors'); expect(r.errors.map(e=>e.field)).toEqual(['paidOn','amount','last5','ack']); });
  const cases: Array<[string, Partial<ReportInput>, string]> = [
    ['uploading',{evidenceState:'uploading'},reportCopy.errors.evidenceUploading],['checking',{evidenceState:'checking'},reportCopy.errors.evidenceUploading],
    ['error',{evidenceState:'error'},reportCopy.errors.evidenceMissing],['future',{paidOn:'2026-10-11'},reportCopy.errors.paidOnFuture],
    ['before order',{paidOn:'2026-10-07'},reportCopy.errors.paidOnBeforeOrder],['invalid date',{paidOn:'2026/10/10'},reportCopy.errors.paidOnInvalid],
    ['zero amount',{amount:'0'},reportCopy.errors.amountInvalid],['long amount',{amount:'12345678'},reportCopy.errors.amountInvalid],
    ['short last5',{last5:'1234'},reportCopy.errors.last5Invalid],
  ];
  for (const [name,change,message] of cases) it(name, () => { const r=validateReport({...valid,...change},bounds); if(r.ok) throw Error('expected error'); expect(r.errors).toHaveLength(1); expect(r.errors[0]!.message).toBe(message); });
  it('valid normalized numeric amount', () => { expect(validateReport(valid,bounds)).toEqual({ok:true,value:{paidOn:'2026-10-10',amount:2400,accountLast5:'54321'}}); });
  for (const [raw,expected] of [['2400',false],['2040',true],['',false]] as const) it(`amount differs ${raw}`, () => { expect(amountDiffers(raw,2400)).toBe(expected); });
});
describe('PM3 order view', () => {
  async function order(): Promise<OrderDTO> { return (await createMockRepos().orders.getDemoOrderByCode({userId:'u_m_wang',now:DEFAULT_PROTO_NOW},'K7Q2M9'))!; }
  const record: ReportRecord = {orderId:'demo-K7Q2M9',shortCode:'K7Q2M9',version:1,paidOn:'2026-10-10',amount:2400,accountLast5:'54321',evidence:{fileName:'a.png',mime:'image/png',sizeBytes:1200},submittedAt:DEFAULT_PROTO_NOW,confirmPending:false};
  it('stored approval', async () => { expect(deriveOrderView({order:await order(),restoredByBankProof:false,record:null,storedStatus:'approved',now:DEFAULT_PROTO_NOW})).toBe('approved'); });
  it('record gives submitted', async () => { expect(deriveOrderView({order:await order(),restoredByBankProof:false,record,storedStatus:null,now:DEFAULT_PROTO_NOW})).toBe('submitted'); });
  it('server submission', async () => { expect(deriveOrderView({order:{...await order(),status:'submitted'},restoredByBankProof:false,record:null,storedStatus:null,now:DEFAULT_PROTO_NOW})).toBe('submitted'); });
  it('bank proof submission', async () => { expect(deriveOrderView({order:{...await order(),status:'submitted'},restoredByBankProof:true,record:null,storedStatus:null,now:DEFAULT_PROTO_NOW})).toBe('submitted_bank_proof'); });
  it('pending past deadline', async () => { expect(deriveOrderView({order:{...await order(),paymentDeadlineAt:'2026-10-09T23:59:59+08:00'},restoredByBankProof:false,record:null,storedStatus:null,now:DEFAULT_PROTO_NOW})).toBe('expired'); });
  it('other server status', async () => { expect(deriveOrderView({order:{...await order(),status:'cancelled'},restoredByBankProof:false,record:null,storedStatus:null,now:DEFAULT_PROTO_NOW})).toBe('cancelled'); });
  it('approval has priority over record', async () => { expect(deriveOrderView({order:await order(),restoredByBankProof:false,record,storedStatus:'approved',now:DEFAULT_PROTO_NOW})).toBe('approved'); });
  it('one second after deadline expires', async () => { const o=await order(); expect(deriveOrderView({order:o,restoredByBankProof:false,record:null,storedStatus:null,now:'2026-10-18T00:00:00+08:00'})).toBe('expired'); });
  it('deadline instant remains pending', async () => { const o=await order(); expect(deriveOrderView({order:o,restoredByBankProof:false,record:null,storedStatus:null,now:o.paymentDeadlineAt})).toBe('pending_payment'); });
  const steps: Array<[OrderView, string[] | null]> = [
    ['pending_payment',['done','current','upcoming','upcoming']],['needs_correction',['done','current','upcoming','upcoming']],
    ['submitted',['done','done','done','current']],['submitted_bank_proof',['done','done','done','current']],['needs_supplement',['done','done','done','current']],
    ['approved',['done','done','done','done']],['expired',null],['cancelled',null],['refund_revoked',null],
  ];
  for(const [view,expected] of steps) it(`steps ${view}`,()=>{expect(stepStatesFor(view)).toEqual(expected);});
});
describe('PM3 formatting and copy guards', () => {
  for(const [bytes,expected] of [[1,'1 KB'],[1536,'2 KB'],[1258291,'1.2 MB'],[10485761,'10.0 MB']] as const) it(`file size ${bytes}`,()=>{expect(formatFileSize(bytes)).toBe(expected);});
  const invoice=[invoiceInfoCopy.how,invoiceInfoCopy.personal,invoiceInfoCopy.change('x'),invoiceInfoCopy.carrier];
  it('文案禁字掃描',()=>{expect(strings([orderCopy.demoNotice,orderCopy.loading,orderCopy.status.pending,reportCopy,invoice,organizerCopy])).not.toMatch(/12345678|示範單位|0912|手機|同意|統一編號|原則上不提供自願性退款/);});
  it('失敗類文案',()=>{expect(strings([reportCopy.evidenceProblem.failed('x'),reportCopy.interrupted,reportCopy.saveFailed('x')])).not.toMatch(/成功|已送出|已收到您的付款截圖/);expect(reportCopy.evidenceProblem.failed('a@b')).toContain('a@b');});
  it('常駐文案禁字掃描',()=>{const persistent=Object.fromEntries(Object.entries(reportCopy).filter(([k])=>k!=='success'&&k!=='summary'));expect(strings([persistent,orderCopy.demoNotice,orderCopy.loading,orderCopy.status.pending,orderCopy.status.correction,courseCopy.steps,invoice,organizerCopy,PLACEHOLDER_TEXT])).not.toMatch(/成功|已送出|已付款|已核准|已收到您的付款截圖/);});
});
