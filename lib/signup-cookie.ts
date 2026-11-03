import 'server-only';
import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';
import type { SignupAccount } from '@/lib/rules/auth';
export function hashDemoPassword(pw:string):string { return createHash('sha256').update('proto-pm2:'+pw).digest('base64url'); }
export function encodeSignup(account:SignupAccount):string { return Buffer.from(JSON.stringify(account)).toString('base64url'); }
export function decodeSignup(raw:string|undefined|null):SignupAccount|null {
 try {
  if (!raw || !/^[A-Za-z0-9_-]+$/.test(raw)) return null;
  const a: unknown=JSON.parse(Buffer.from(raw,'base64url').toString('utf8'));
  if (!a || typeof a!=='object') return null;
  const o=a as Record<string,unknown>;
  if (o.v!==1 || !['name','email','pwHash','createdAt'].every(k=>typeof o[k]==='string') || !(o.verifiedAt===null||typeof o.verifiedAt==='string') || typeof o.registered!=='boolean' || !(o.returnTo===null||typeof o.returnTo==='string') || !Array.isArray(o.sends)) return null;
  if (!o.sends.every(s=>s!==null&&typeof s==='object'&&typeof s.token==='string'&&typeof s.at==='string'&&(s.usedAt===null||typeof s.usedAt==='string'))) return null;
  return a as SignupAccount;
 } catch { return null; }
}
export async function writeSignup(account:SignupAccount):Promise<void> {
 (await cookies()).set('proto_signup',encodeSignup(account),{path:'/',sameSite:'lax',httpOnly:true,maxAge:604800});
}
