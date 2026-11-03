'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getRequestCtx, getSignupAccount, getVerifyBranch } from '@/lib/auth-proto';
import { DEMO_PASSWORD, FIXED_AUTH_ACCOUNTS } from '@/lib/auth-demo';
import { authCopy } from '@/lib/copy';
import { appendSend, canResend, decideLogin, isSendUsable, normalizeEmail, sanitizeNext, validateLoginInput, validateResendEmail, validateSignup, type AuthFormState, type SignupAccount } from '@/lib/rules/auth';
import { hashDemoPassword, writeSignup } from '@/lib/signup-cookie';

export async function signupAction(_previous: AuthFormState, data: FormData): Promise<AuthFormState> {
  const ctx = await getRequestCtx();
  if (ctx.identity !== 'guest') return { errors: [], formError: authCopy.signup.alreadySignedIn };
  const input = { name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), password: String(data.get('password') ?? '') };
  const result = validateSignup(input);
  if (!result.ok) return { errors: result.errors, values: { name: input.name, email: input.email } };
  const { name, email, password } = result.value;
  const existing = await getSignupAccount();
  if (existing?.email === email && existing.verifiedAt !== null && !existing.registered) redirect('/signup/check-email');
  const registered = Object.hasOwn(FIXED_AUTH_ACCOUNTS, email);
  const account: SignupAccount = {
    v: 1, name, email, pwHash: hashDemoPassword(password), createdAt: ctx.now,
    verifiedAt: null, registered, returnTo: sanitizeNext(data.get('next')),
    sends: registered ? [] : [{ token: crypto.randomUUID(), at: ctx.now, usedAt: null }],
  };
  await writeSignup(account);
  redirect('/signup/check-email');
}

export async function resendAction(_previous: AuthFormState, data: FormData): Promise<AuthFormState> {
  const email = String(data.get('email') ?? '');
  if (data.has('email')) {
    const result = validateResendEmail(email);
    if (!result.ok) return { errors: result.errors };
  }
  const account = await getSignupAccount();
  if (account && canResend(account) && (!data.has('email') || normalizeEmail(email) === account.email)) {
    const ctx = await getRequestCtx();
    await writeSignup(appendSend(account, crypto.randomUUID(), ctx.now));
  }
  return { errors: [], notice: 'resent' };
}

export async function confirmAction(data: FormData): Promise<void> {
  const account = await getSignupAccount();
  const ctx = await getRequestCtx();
  const token = String(data.get('token') ?? '');
  if (!account || !isSendUsable(account, token, ctx.now)) redirect('/auth/link-expired');
  await writeSignup({ ...account, verifiedAt: ctx.now, sends: account.sends.map(send => send.token === token ? { ...send, usedAt: ctx.now } : send) });
  if (await getVerifyBranch() === 'b') {
    (await cookies()).set('proto_identity', 'm_new', { path: '/', sameSite: 'lax' });
    redirect('/auth/confirm?status=signed-in');
  }
  redirect('/auth/confirm?status=verified');
}

export async function loginAction(_previous: AuthFormState, data: FormData): Promise<AuthFormState> {
  const email = String(data.get('email') ?? '');
  const result = validateLoginInput({ email, password: String(data.get('password') ?? '') });
  if (!result.ok) return { errors: result.errors, values: { email } };
  const decision = decideLogin({ ...result.value, account: await getSignupAccount(), fixed: FIXED_AUTH_ACCOUNTS, demoPassword: DEMO_PASSWORD, pwHashOf: hashDemoPassword });
  if (decision.kind === 'invalid') return { errors: [], formError: authCopy.login.invalid, values: { email } };
  if (decision.kind === 'unverified') return { errors: [], notice: 'unverified', values: { email } };
  (await cookies()).set('proto_identity', decision.identity, { path: '/', sameSite: 'lax' });
  redirect(sanitizeNext(data.get('next')) ?? '/');
}
