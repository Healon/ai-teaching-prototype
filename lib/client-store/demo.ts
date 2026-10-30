"use client";

import { addDaysIso } from '@/lib/clock';
import { demoApprovalCopy } from '@/lib/copy';
import type { GrantDTO, MockMailDTO, OrderDTO, OrderEventDTO, ProtoIdentity, SeedBundle } from '@/lib/data/types';
import { formatExpiry } from '@/lib/format';
import { userIdFor } from '@/lib/identity';
import { entityKey, readJSON, storage, writeJSON } from './index';

export function ensureSeeded(identity: ProtoIdentity, seed: SeedBundle, injected?: Storage): void {
 const s=storage(injected);
 if(!s || readJSON(entityKey(identity,'meta:seeded'),s)) return;
 const userId=userIdFor(identity);
 const members=seed.members.filter(m=>m.userId===userId);
 const data={members,orders:seed.orders.filter(o=>o.userId===userId),grants:seed.grants.filter(g=>g.userId===userId),progress:seed.progress.filter(p=>p.userId===userId),mails:seed.mails.filter(m=>members.some(member=>member.email===m.to))};
 for(const [entity,rows] of Object.entries(data)) writeJSON(entityKey(identity,entity),rows,s);
 writeJSON(entityKey(identity,'meta:seeded'),seed.version,s);
}

export function resetDemoData({identity,seed,local,session}: {identity:ProtoIdentity;seed:SeedBundle;local?:Storage;session?:Storage}): void {
 const localStore=storage(local);
 let sessionStore=session;
 if(!sessionStore) { try { if(typeof window!=='undefined') sessionStore=window.sessionStorage; } catch { /* unavailable */ } }
 for(const store of [localStore,sessionStore]) {
  if(!store) continue;
  for(let i=store.length-1;i>=0;i--) {const key=store.key(i);if(key?.startsWith('proto:v1:') && key!=='proto:v1:prefs:theme') store.removeItem(key);}
 }
 ensureSeeded(identity,seed,localStore??undefined);
}

export function pendingOrder(identity:ProtoIdentity,injected?:Storage): OrderDTO | undefined {
 return (readJSON<OrderDTO[]>(entityKey(identity,'orders'),injected)??[]).filter(o=>o.userId===userIdFor(identity)&&o.status==='submitted').sort((a,b)=>b.createdAt.localeCompare(a.createdAt))[0];
}

export function simulateAdminApproval(identity:ProtoIdentity,nowIso:string,injected?:Storage): {status:'approved';order:OrderDTO}|{status:'no_pending'} {
 const order=pendingOrder(identity,injected);
 if(!order || !order.courseId) return {status:'no_pending'};
 const approved:OrderDTO={...order,status:'approved',approvedAt:nowIso};
 const orders=readJSON<OrderDTO[]>(entityKey(identity,'orders'),injected)??[];
 const grants=readJSON<GrantDTO[]>(entityKey(identity,'grants'),injected)??[];
 const events=readJSON<OrderEventDTO[]>(entityKey(identity,`events:${order.id}`),injected)??[];
 const mails=readJSON<MockMailDTO[]>(entityKey(identity,'mails'),injected)??[];
 const members=readJSON<SeedBundle['members']>(entityKey(identity,'members'),injected)??[];
 const endsAt=order.durationDaysSnapshot===null?null:addDaysIso(nowIso,order.durationDaysSnapshot);
 const grant:GrantDTO={userId:order.userId,courseId:order.courseId,sourceKind:'order',orderId:order.id,startsAt:nowIso,endsAt};
 writeJSON(entityKey(identity,'orders'),orders.map(o=>o.id===order.id?approved:o),injected);
 writeJSON(entityKey(identity,`events:${order.id}`),[...events,{event:'approved',memberVisibleNote:demoApprovalCopy.body,adminNote:null,reason:null,actorId:'demo-admin',at:nowIso}],injected);
 writeJSON(entityKey(identity,'grants'),[...grants,grant],injected);
 writeJSON(entityKey(identity,'mails'),[...mails,{to:members[0]?.email??order.userId,subject:demoApprovalCopy.subject(order.productTitleSnapshot),bodyBlocks:[demoApprovalCopy.body,formatExpiry({endsAt,now:nowIso})],cta:{label:demoApprovalCopy.cta,href:'/me'},eventType:'approved',at:nowIso}],injected);
 return {status:'approved',order:approved};
}
