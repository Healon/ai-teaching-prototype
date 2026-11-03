'use client';

import { useActionState, useState } from 'react';
import { loginAction } from '@/app/(auth)/actions';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { FormErrorSummary } from '@/components/domain/FormErrorSummary';
import { PasswordField } from '@/components/domain/PasswordField';
import { ResendForm } from '@/components/domain/ResendForm';
import { authCopy } from '@/lib/copy';
import type { AuthFormState } from '@/lib/rules/auth';

const ids = { email: 'login-email', password: 'login-password' };
export function LoginForm({ defaultEmail = '', next }: { defaultEmail?: string; next?: string | null }) {
  const [password, setPassword] = useState('');
  const [state, action, pending] = useActionState<AuthFormState, FormData>(async (previous, data) => {
    const result = await loginAction(previous, data);
    if (result.formError || result.notice === 'unverified') setPassword('');
    return result;
  }, { errors: [] });
  const error = (field: keyof typeof ids) => state.errors.find(item => item.field === field)?.message;
  return <div className="space-y-5">
    <form action={action} noValidate data-testid="login-form" className="space-y-5" onReset={event => event.preventDefault()} onSubmit={event => { if (pending) event.preventDefault(); }}>
      <input type="hidden" name="next" value={next ?? ''} data-testid="login-next" />
      <FormErrorSummary errors={state.errors} formError={state.formError} idMap={ids} />
      <TextField id={ids.email} data-testid={ids.email} name="email" type="email" autoComplete="email" label={authCopy.login.emailLabel} defaultValue={state.values?.email ?? defaultEmail} error={error('email')} />
      <PasswordField id={ids.password} data-testid={ids.password} name="password" autoComplete="current-password" label={authCopy.login.passwordLabel} value={password} onChange={event => setPassword(event.target.value)} error={error('password')} />
      <Button type="submit" data-testid="login-submit" aria-disabled={pending || undefined} aria-busy={pending || undefined} className="min-w-[10rem]">{pending ? authCopy.common.processing : authCopy.login.submit}</Button>
    </form>
    {state.notice === 'unverified' ? <div className="space-y-4">
      <div role="alert" data-testid="login-unverified"><Alert tone="warning">{authCopy.login.unverified}</Alert></div>
      <ResendForm variant="button" email={state.values?.email} />
    </div> : null}
  </div>;
}
