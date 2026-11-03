'use server';

import { redirect } from 'next/navigation';
import { getRequestCtx, getSignupAccount } from '@/lib/auth-proto';
import { FIXED_AUTH_ACCOUNTS } from '@/lib/auth-demo';
import { authCopy } from '@/lib/copy';
import { appendSend, canResend, normalizeEmail, sanitizeNext, validateResendEmail, validateSignup, type AuthFormState, type SignupAccount } from '@/lib/rules/auth';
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
