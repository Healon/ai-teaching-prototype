import Link from 'next/link';
import { LoginForm } from '@/components/domain/LoginForm';
import { Alert } from '@/components/ui/Alert';
import { Container } from '@/components/ui/Container';
import { getIdentity } from '@/lib/auth-proto';
import { authCopy } from '@/lib/copy';
import { sanitizeNext } from '@/lib/rules/auth';

export const metadata = { title: '登入' };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = sanitizeNext((await searchParams).next);
  const identity = await getIdentity();
  const c = authCopy.login;
  return <Container className="py-10"><div className="max-w-xl space-y-6">
    {identity !== 'guest' ? <><Alert tone="info">{c.alreadySignedIn}</Alert><Link href={next ?? '/'}>{c.continue}</Link></> : <>
      <h1 className="text-2xl font-bold">{c.title}</h1><LoginForm next={next} />
      <p><Link href="/wireframes">{c.forgot}</Link>{' '}<span data-testid="login-forgot-tag" className="inline-flex min-h-7 items-center whitespace-nowrap rounded-pill border border-dashed border-line-input px-2.5 text-xs text-fg-muted">{c.forgotTag}</span></p>
      <p><Link href={next ? `/signup?next=${encodeURIComponent(next)}` : '/signup'}>{c.toSignup}</Link></p>
      <p className="text-sm text-fg-muted">{c.sharedDeviceHint}</p>
    </>}
  </div></Container>;
}
