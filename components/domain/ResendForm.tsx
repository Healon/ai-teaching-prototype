'use client';

import { useActionState } from 'react';
import { resendAction } from '@/app/(auth)/actions';
import { Button } from '@/components/ui/Button';
import { authCopy } from '@/lib/copy';
import type { AuthFormState } from '@/lib/rules/auth';

export function ResendForm({ variant: _variant, email }: { variant: 'button'; email?: string }) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(resendAction, { errors: [] });
  const done = state.notice === 'resent';
  return <form action={action} className="space-y-4" onReset={event => event.preventDefault()} onSubmit={event => { if (pending) event.preventDefault(); }}>
    {email !== undefined ? <input type="hidden" name="email" value={email} /> : null}
    <Button type="submit" variant="secondary" data-testid="resend-submit" disabled={done} aria-disabled={pending || undefined}>{done ? authCopy.resend.done : authCopy.resend.button}</Button>
    {done ? <p role="status" data-testid="resend-message">{authCopy.resend.message}</p> : null}
  </form>;
}
