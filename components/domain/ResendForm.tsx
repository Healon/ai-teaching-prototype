'use client';

import { useActionState } from 'react';
import { resendAction } from '@/app/(auth)/actions';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { FormErrorSummary } from '@/components/domain/FormErrorSummary';
import { authCopy } from '@/lib/copy';
import type { AuthFormState } from '@/lib/rules/auth';

export function ResendForm({ variant, email }: { variant: 'button' | 'email'; email?: string }) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(resendAction, { errors: [] });
  const done = state.notice === 'resent';
  return <form action={action} noValidate className="space-y-4" onReset={event => event.preventDefault()} onSubmit={event => { if (pending) event.preventDefault(); }}>
    <FormErrorSummary errors={state.errors} idMap={{ email: 'resend-email' }} />
    {variant === 'email' ? <TextField id="resend-email" data-testid="resend-email" name="email" type="email" autoComplete="email" label={authCopy.resend.emailLabel} error={state.errors.find(item => item.field === 'email')?.message} defaultValue={email} /> : email !== undefined ? <input type="hidden" name="email" value={email} /> : null}
    <Button type="submit" variant="secondary" data-testid="resend-submit" disabled={done} aria-disabled={pending || undefined}>{done ? authCopy.resend.done : authCopy.resend.button}</Button>
    {done ? <p role="status" data-testid="resend-message">{authCopy.resend.message}</p> : null}
  </form>;
}
