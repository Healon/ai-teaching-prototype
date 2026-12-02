"use client";
import { useEffect,useState } from 'react';
import { Drawer } from '@/components/ui/Drawer';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Radio } from '@/components/ui/Radio';
import { Link } from '@/components/ui/Link';
import { Toast,ToastProvider } from '@/components/ui/Toast';
import { ensureSeeded,pendingOrder,simulateAdminApproval } from '@/lib/client-store/demo';
import { readNextUploadResult,setNextUploadResult } from '@/lib/client-store/payment-report';
import type { NextUploadResult,ProtoIdentity,SeedBundle } from '@/lib/data/types';
import { demoPanelCopy as c,identityNames } from '@/lib/copy';
import { serviceOrderCopy } from '@/lib/copy/service-order';
import { formatTaipeiDateTime } from '@/lib/format';
export function DemoPanel({identity,now,seed,instructor,verifyBranch,contactEmail}:{identity:ProtoIdentity;now:string;seed:SeedBundle;instructor:string;verifyBranch:'a'|'b';contactEmail:string}) {
 const [open,setOpen]=useState(false),[confirm,setConfirm]=useState(false),[ready,setReady]=useState(false),[pending,setPending]=useState(false),[result,setResult]=useState(''),[toast,setToast]=useState(false);
 const [uploadChoice,setUploadChoice]=useState<NextUploadResult>('success'),[uploadMsg,setUploadMsg]=useState('');
 useEffect(()=>{ensureSeeded(identity,seed);const hasPending=Boolean(pendingOrder(identity));Promise.resolve().then(()=>{setPending(hasPending);setReady(true);});},[identity,seed]);
 useEffect(()=>{if(!open)return;const choice=readNextUploadResult();const hasPending=Boolean(pendingOrder(identity));Promise.resolve().then(()=>{setUploadChoice(choice);setPending(hasPending);});},[open,identity]);
 function applyUpload(){setNextUploadResult(uploadChoice);const labels={success:c.uploadSuccess,fail:c.uploadFail,interrupted:c.uploadInterrupted};setUploadMsg(c.uploadApplied(labels[uploadChoice]));}
 function approve(){
  const outcome=simulateAdminApproval(identity,now,undefined,contactEmail);
  const approved=outcome.status==='approved';
  if (approved) {
   const message = outcome.order.kind === 'service' ? serviceOrderCopy.demoApproved : c.approved;
   setResult(c.approvedOrder(message, outcome.order.shortCode));
  } else {
   setResult(c.noPending);
  }
  setPending(Boolean(pendingOrder(identity)));
  setToast(approved);
 }
 return <ToastProvider><div data-testid="demo-panel" data-ready={ready}><Drawer open={open} onOpenChange={setOpen} title={c.title} trigger={<Button size="sm" variant="secondary" className="whitespace-nowrap">{c.title}</Button>}>
 <section><h2 className="font-bold">{c.state}</h2><dl><dt>{c.identity}</dt><dd>{identityNames[identity]}</dd><dt>{c.time}</dt><dd>{formatTaipeiDateTime(now)}</dd><dt>{c.instructor}</dt><dd>{instructor}</dd></dl></section>
 <form action="/dev/identity" method="post" className="space-y-3"><fieldset><legend className="font-bold">{c.switchIdentity}</legend>{(Object.keys(identityNames) as ProtoIdentity[]).map(id=><Radio key={id} label={identityNames[id]} name="identity" value={id} defaultChecked={id===identity}/>)}</fieldset><Button type="submit">{c.apply}</Button></form>
 <section><form action="/dev/verify-branch" method="post" data-testid="demo-verify-branch" className="space-y-3"><fieldset><legend className="font-bold">{c.branchLegend}</legend><Radio name="branch" value="a" label={c.branchA} defaultChecked={verifyBranch==='a'}/><Radio name="branch" value="b" label={c.branchB} defaultChecked={verifyBranch==='b'}/></fieldset><Button type="submit">{c.applyBranch}</Button></form></section>
 <section data-testid="demo-upload-result" className="space-y-3">
 <fieldset><legend className="font-bold">{c.uploadLegend}</legend>
 <Radio name="upload-result" value="success" label={c.uploadSuccess} checked={uploadChoice==='success'} onChange={()=>setUploadChoice('success')}/>
 <Radio name="upload-result" value="fail" label={c.uploadFail} checked={uploadChoice==='fail'} onChange={()=>setUploadChoice('fail')}/>
 <Radio name="upload-result" value="interrupted" label={c.uploadInterrupted} checked={uploadChoice==='interrupted'} onChange={()=>setUploadChoice('interrupted')}/>
 </fieldset>
 <Button onClick={applyUpload}>{c.applyUpload}</Button>
 <p aria-live="polite" aria-atomic="true" data-testid="demo-upload-result-status" className="text-sm">{uploadMsg}</p>
 </section>
 <section><h2 className="mb-2 font-bold">{c.data}</h2><Dialog open={confirm} onOpenChange={setConfirm} title={c.confirmReset} description={c.resetDescription} trigger={<Button variant="danger">{c.reset}</Button>}><form action="/dev/reset" method="post"><Button type="submit" variant="danger">{c.resetConfirm}</Button></form></Dialog></section>
 <section className="space-y-2"><h2 className="font-bold">{c.approve}</h2><Button onClick={approve} disabled={!ready||!pending}>{c.approve}</Button>{!pending&&<p>{c.noPending}</p>}<p role="status">{result}</p><Link href="/dev/mailbox" onClick={()=>setOpen(false)}>{c.mailbox}</Link></section>
 </Drawer></div><Toast open={toast} onOpenChange={setToast} title={result} tone="success"/></ToastProvider>;
}
