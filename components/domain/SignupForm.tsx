'use client';

import Link from 'next/link';
import { useActionState, useCallback, useState } from 'react';
import { signupAction } from '@/app/(auth)/actions';
import { Button } from '@/components/ui/Button';
import { PlaceholderTag } from '@/components/ui/PlaceholderTag';
import { TextField } from '@/components/ui/TextField';
import { FormErrorSummary } from '@/components/domain/FormErrorSummary';
import { PasswordField } from '@/components/domain/PasswordField';
import { authCopy } from '@/lib/copy';
import { validateSignup, type AuthFormState } from '@/lib/rules/auth';

const ids = { name: 'signup-name', email: 'signup-email', password: 'signup-password' };
export function SignupForm({ defaultName = '', defaultEmail = '', next }: { defaultName?: string; defaultEmail?: string; next: string | null }) {
  const [ready, setReady] = useState(false);
  const mount = useCallback((node: HTMLFormElement | null) => { if (node) setReady(true); }, []);
  const [state, action, pending] = useActionState<AuthFormState, FormData>(async (previous, data) => {
    const input = { name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), password: String(data.get('password') ?? '') };
    const result = validateSignup(input);
    if (!result.ok) return { errors: result.errors, values: { name: input.name, email: input.email } };
    return signupAction(previous, data);
  }, { errors: [] });
  const error = (field: keyof typeof ids) => state.errors.find(item => item.field === field)?.message;
  const c = authCopy.signup;
  return <form ref={mount} action={action} noValidate data-testid="signup-form" data-ready={ready ? 'true' : 'false'} className="space-y-5" onReset={event => event.preventDefault()} onSubmit={event => { if (pending) event.preventDefault(); }}>
    {next ? <input type="hidden" name="next" value={next} /> : null}
    <FormErrorSummary errors={state.errors} formError={state.formError} idMap={ids} />
    <TextField id={ids.name} data-testid={ids.name} name="name" autoComplete="name" label={c.nameLabel} hint={c.nameHint} error={error('name')} defaultValue={state.values?.name ?? defaultName} />
    <TextField id={ids.email} data-testid={ids.email} name="email" type="email" autoComplete="email" inputMode="email" label={c.emailLabel} error={error('email')} defaultValue={state.values?.email ?? defaultEmail} />
    <PasswordField id={ids.password} data-testid={ids.password} name="password" autoComplete="new-password" label={c.passwordLabel} hint={c.passwordHint} error={error('password')} />
    <p>{c.terms} <PlaceholderTag /></p>
    <Button type="submit" data-testid="signup-submit" aria-disabled={pending || undefined} aria-busy={pending || undefined} className="min-w-[10rem]">{pending ? authCopy.common.processing : c.submit}</Button>
    <p><Link href={next ? `/login?next=${encodeURIComponent(next)}` : '/login'}>{c.toLogin}</Link></p>
  </form>;
}
