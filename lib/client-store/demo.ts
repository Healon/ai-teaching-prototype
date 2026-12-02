"use client";

import { addDaysIso, diffMs } from '@/lib/clock';
import { CONTACT_EMAIL_DEMO, demoApprovalCopy } from '@/lib/copy';
import type { GrantDTO, MockMailDTO, OrderDTO, OrderEventDTO, ProtoIdentity, SeedBundle } from '@/lib/data/types';
import { formatExpiry } from '@/lib/format';
import { buildServiceConfirmedMail } from '@/lib/rules/service-order';
import { userIdFor } from '@/lib/identity';
import { entityKey, readJSON, storage, writeJSON } from './index';
import { readStoredReport } from './payment-report';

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

export function pendingOrder(identity: ProtoIdentity, injected?: Storage): OrderDTO | undefined {
 const userId = userIdFor(identity);
 const course = (readJSON<OrderDTO[]>(entityKey(identity, 'orders'), injected) ?? [])
  .filter(order => order.userId === userId && order.status === 'submitted');
 const service = (readJSON<OrderDTO[]>(entityKey('service', 'orders'), injected) ?? [])
  .filter(order => order.status === 'submitted')
  .reverse();
 const candidates = [...service, ...course].map(order => {
  const scope = order.kind === 'service' ? 'service' : identity;
  return { order, report: readStoredReport(scope, order.id, injected) };
 });
 return candidates.sort((a, b) => {
  if (a.report && b.report) {
   const byReport = diffMs(b.report.submittedAt, a.report.submittedAt) ||
    (b.report.writePosition ?? 0) - (a.report.writePosition ?? 0);
   if (byReport) return byReport;
  } else if (a.report || b.report) {
   // 種子訂單可能已待核准，但瀏覽器沒有對應的回報紀錄。
   return a.report ? -1 : 1;
  }
  return diffMs(b.order.createdAt, a.order.createdAt);
 })[0]?.order;
}

export function readServiceConfirmationMails(email: string | null, injected?: Storage): MockMailDTO[] {
 if (!email) return [];
 return (readJSON<MockMailDTO[]>(entityKey('service', 'mails'), injected) ?? []).filter(mail => mail.to === email);
}

export function simulateAdminApproval(
 identity: ProtoIdentity, nowIso: string, injected?: Storage, contactEmail = CONTACT_EMAIL_DEMO,
): { status: 'approved'; order: OrderDTO } | { status: 'no_pending' } {
 const order = pendingOrder(identity, injected);
 if (!order || (order.kind !== 'service' && !order.courseId)) return { status: 'no_pending' };
 const approved = { ...order, status: 'approved' as const, approvedAt: nowIso };
 const scope = order.kind === 'service' ? 'service' : identity;
 const orders = readJSON<OrderDTO[]>(entityKey(scope, 'orders'), injected) ?? [];
 const events = readJSON<OrderEventDTO[]>(entityKey(scope, `events:${order.id}`), injected) ?? [];
 const mails = readJSON<MockMailDTO[]>(entityKey(scope, 'mails'), injected) ?? [];
 let mail: MockMailDTO;
 if (order.kind === 'service') {
  mail = buildServiceConfirmedMail(order, contactEmail, nowIso);
 } else {
  const endsAt = order.durationDaysSnapshot === null ? null : addDaysIso(nowIso, order.durationDaysSnapshot);
  const grants = readJSON<GrantDTO[]>(entityKey(identity, 'grants'), injected) ?? [];
  const members = readJSON<SeedBundle['members']>(entityKey(identity, 'members'), injected) ?? [];
  const grant: GrantDTO = { userId: order.userId, courseId: order.courseId!, sourceKind: 'order', orderId: order.id, startsAt: nowIso, endsAt };
  writeJSON(entityKey(identity, 'grants'), [...grants, grant], injected);
  mail = {
   to: members[0]?.email ?? order.userId, subject: demoApprovalCopy.subject(order.productTitleSnapshot),
   bodyBlocks: [demoApprovalCopy.body, formatExpiry({ endsAt, now: nowIso })],
   cta: { label: demoApprovalCopy.cta, href: '/me' }, eventType: 'approved', at: nowIso,
  };
 }
 writeJSON(entityKey(scope, 'orders'), orders.map(row => row.id === order.id ? approved : row), injected);
 writeJSON(entityKey(scope, `events:${order.id}`), [...events, { event: 'approved', memberVisibleNote: demoApprovalCopy.body, adminNote: null, reason: null, actorId: 'demo-admin', at: nowIso }], injected);
 writeJSON(entityKey(scope, 'mails'), [...mails, mail], injected);
 return { status: 'approved', order: approved };
}
