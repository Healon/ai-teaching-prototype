"use client";
import { useEffect,useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { Link } from '@/components/ui/Link';
import { entityKey,readJSON } from '@/lib/client-store';
import { ensureSeeded } from '@/lib/client-store/demo';
import { mailboxCopy as c,SITE_NAME_DEMO,uiCopy } from '@/lib/copy';
import type { MockMailDTO,ProtoIdentity,SeedBundle } from '@/lib/data/types';
import { formatTaipeiDateTime } from '@/lib/format';

export function MockMailbox({identity,seed,extraMails=[]}:{identity:ProtoIdentity;seed:SeedBundle;extraMails?:MockMailDTO[]}) {
 const [mails,setMails]=useState<MockMailDTO[]>([]),[ready,setReady]=useState(false),[selected,setSelected]=useState<number|null>(null);
 useEffect(()=>{
  ensureSeeded(identity,seed);
  const rows=readJSON<MockMailDTO[]>(entityKey(identity,'mails'))??[];
  Promise.resolve().then(()=>{setMails(rows);setReady(true);});
  const refresh=()=>setMails(readJSON<MockMailDTO[]>(entityKey(identity,'mails'))??[]);
  window.addEventListener('proto-store-change',refresh);
  window.addEventListener('storage',refresh);
  return ()=>{window.removeEventListener('proto-store-change',refresh);window.removeEventListener('storage',refresh);};
 },[identity,seed]);
 const mergedMails=[...extraMails,...mails];
 return <div data-testid="mock-mailbox" data-ready={ready}>
 {!ready?<p role="status">{c.loading}</p>:mergedMails.length===0?<EmptyState title={c.empty}>{c.emptyHint}</EmptyState>:<ul className="space-y-4">{mergedMails.map((mail,index)=><li key={`${mail.at}-${index}`} className="rounded-lg border border-line p-4">
 <Dialog open={selected===index} onOpenChange={open=>setSelected(open?index:null)} title={mail.subject} trigger={<Button variant="secondary">{mail.subject}</Button>}>
 <article data-testid="mail-content" className="fixed-light space-y-4 rounded-lg bg-surface p-4 text-fg">
 <p>{c.sender}：{SITE_NAME_DEMO}</p><p className="break-all">{c.recipient}：{mail.to}</p><p>{formatTaipeiDateTime(mail.at)}</p>
 {mail.bodyBlocks.map((block,i)=><p key={i}>{block}</p>)}{mail.cta&&<Link href={mail.cta.href}>{mail.cta.label}</Link>}<footer>{uiCopy.contact}</footer>
 </article></Dialog><p className="break-all">{c.recipient}：{mail.to}</p><p>{formatTaipeiDateTime(mail.at)}</p>
 </li>)}</ul>}
 </div>;
}
