import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { ResendForm } from '@/components/domain/ResendForm';
import { getSignupAccount } from '@/lib/auth-proto';
import { authCopy } from '@/lib/copy';

export const metadata = { title: '請收信' };
export default async function CheckEmailPage() {
  const account = await getSignupAccount();
  if (!account) redirect('/signup');
  const c = authCopy.checkEmail;
  const lead = c.lead(account.email);
  const changeHref = `/signup?email=${encodeURIComponent(account.email)}${account.returnTo ? `&next=${encodeURIComponent(account.returnTo)}` : ''}`;
  return <Container className="py-10"><div className="max-w-xl space-y-6">
    <h1 className="text-2xl font-bold">{c.title}</h1>
    <p className="break-all">{lead[0]}<strong data-testid="check-email-address">{account.email}</strong>{lead[1]}</p>
    <p>{c.validity}</p>
    <p><Link href={changeHref} data-testid="check-email-change">{c.change}</Link></p>
    <h2 className="text-xl font-bold">{c.tipsTitle}</h2>
    <ul className="list-disc space-y-2 pl-5">{c.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
    <p>{c.registeredHintParts[0]}<Link href="/login" data-testid="check-email-login">{c.loginLink}</Link>{c.registeredHintParts[1]}<Link href="/wireframes" data-testid="check-email-forgot">{c.forgotLink}</Link>{c.registeredHintParts[2]}</p>
    <p data-testid="check-email-v4-note" className="text-sm text-fg-muted">{c.v4Note}</p>
    <ResendForm variant="button" />
    <p data-testid="check-email-mailbox-hint">{c.mailboxHint}{" "}<Link href="/dev/mailbox" data-testid="check-email-mailbox">{c.mailboxLink}</Link></p>
  </div></Container>;
}
