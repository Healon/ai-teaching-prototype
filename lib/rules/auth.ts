import { addHoursIso, isBefore } from '@/lib/clock';
import { authCopy } from '@/lib/copy';
import type { IsoDateTime, ProtoIdentity } from '@/lib/data/types';

export interface VerifySend { token: string; at: IsoDateTime; usedAt: IsoDateTime | null }
export interface SignupAccount {
 v: 1; name: string; email: string; pwHash: string; createdAt: IsoDateTime;
 verifiedAt: IsoDateTime | null; registered: boolean; returnTo: string | null; sends: VerifySend[];
}
export type AuthFieldError = { field: 'name' | 'email' | 'password'; message: string };
export type AuthFormState = { errors: AuthFieldError[]; formError?: string; notice?: 'resent' | 'unverified'; values?: { name?: string; email?: string } };
export const normalizeEmail = (raw: string) => raw.normalize('NFKC').trim().toLowerCase();
export const normalizeName = (raw: string) => raw.normalize('NFKC').trim().replace(/\s+/g, ' ');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateSignup(input: { name: string; email: string; password: string }) {
 const value = { name: normalizeName(input.name), email: normalizeEmail(input.email), password: input.password };
 const errors: AuthFieldError[] = [];
 const c = authCopy.errors;
 if (!value.name) errors.push({field:'name',message:c.nameRequired});
 else if ([...value.name].length > 50) errors.push({field:'name',message:c.nameTooLong});
 if (!value.email) errors.push({field:'email',message:c.emailRequired});
 else if (!emailPattern.test(value.email)) errors.push({field:'email',message:c.emailInvalid});
 else if (!value.email.endsWith('@example.com')) errors.push({field:'email',message:c.emailDemoOnly});
 if ([...value.password].length < 8) errors.push({field:'password',message:c.passwordTooShort});
 else if ([...value.password].length > 72) errors.push({field:'password',message:c.passwordTooLong});
 return errors.length ? {ok:false as const,errors} : {ok:true as const,value};
}
export function validateLoginInput(input: {email:string;password:string}) {
 const errors: AuthFieldError[] = [];
 if (!normalizeEmail(input.email)) errors.push({field:'email',message:authCopy.errors.emailRequired});
 if (input.password === '') errors.push({field:'password',message:authCopy.errors.passwordRequired});
 return errors.length ? {ok:false as const,errors} : {ok:true as const,value:{email:normalizeEmail(input.email),password:input.password}};
}
export function validateResendEmail(raw:string) {
 const email=normalizeEmail(raw);
 const message=!email?authCopy.errors.emailRequired:!emailPattern.test(email)?authCopy.errors.emailInvalid:null;
 return message?{ok:false as const,errors:[{field:'email' as const,message}]}:{ok:true as const,value:email};
}
export function sanitizeNext(raw:unknown):string|null {
 if (typeof raw !== 'string' || !raw || raw.length > 512 || !raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\') || /[\x00-\x1f\x7f]/.test(raw)) return null;
 const path=raw.split('?')[0] ?? ''; 
 if (path.startsWith('/login') || path.startsWith('/signup') || path.startsWith('/auth/')) return null;
 return raw;
}
export function isSendUsable(account:SignupAccount|null,token:string,now:IsoDateTime):boolean {
 const send=account?.sends.at(-1);
 return !!account && !account.registered && account.verifiedAt===null && !!send && send.token===token && send.usedAt===null && isBefore(now,addHoursIso(send.at,24));
}
export function appendSend(account:SignupAccount,token:string,now:IsoDateTime):SignupAccount {
 return {...account,sends:[...account.sends,{token,at:now,usedAt:null}].slice(-5)};
}
export function canResend(account:SignupAccount|null):boolean { return account!==null && !account.registered && account.verifiedAt===null; }
export function decideLogin({email,password,account,fixed,demoPassword,pwHashOf}:{email:string;password:string;account:SignupAccount|null;fixed:Readonly<Record<string,ProtoIdentity>>;demoPassword:string;pwHashOf:(pw:string)=>string}):{kind:'ok';identity:ProtoIdentity}|{kind:'invalid'}|{kind:'unverified'} {
 const fixedIdentity=Object.hasOwn(fixed,email)?fixed[email]:undefined;
 if (fixedIdentity) return password===demoPassword?{kind:'ok',identity:fixedIdentity}:{kind:'invalid'};
 if (account && !account.registered && account.email===email) {
  if (pwHashOf(password)!==account.pwHash) return {kind:'invalid'};
  return account.verifiedAt===null?{kind:'unverified'}:{kind:'ok',identity:'m_new'};
 }
 return {kind:'invalid'};
}
