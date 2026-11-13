import Link from 'next/link';
import { redirect } from 'next/navigation';
import { confirmAction } from '@/app/(auth)/actions';
import { LoginForm } from '@/components/domain/LoginForm';
import { Alert } from '@/components/ui/Alert';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { getIdentity, getSignupAccount, getVerifyBranch, isMemberVerified } from '@/lib/auth-proto';
import { authCopy } from '@/lib/copy';

export const metadata = { title: '完成信箱驗證' };
export default async function ConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string | string[]; status?: string | string[] }> }) {
  const { token, status } = await searchParams;
  const account = await getSignupAccount();
  const branch = await getVerifyBranch();
  const c = authCopy.confirm;
  const landing = typeof token === 'string' && !!token && status === undefined;
  if (!landing && status !== 'verified' && status !== 'signed-in') redirect('/auth/link-expired');
  if (!landing && (!account || !isMemberVerified('m_new', account))) redirect('/auth/link-expired');
  if (status === 'signed-in' && await getIdentity() !== 'm_new') redirect('/auth/link-expired');
  const back = account?.returnTo ?? '/courses';
  return <Container className="py-10"><div className="max-w-xl space-y-6">
    <h1 className="text-2xl font-bold">{landing ? c.title : c.doneTitle}</h1>
    {landing ? <>
      <p>{c.lead}</p>
      <form action={confirmAction}><input type="hidden" name="token" value={token} /><Button type="submit" data-testid="confirm-submit">{c.submit}</Button></form>
    </> : status === 'verified' && account ? <>
      <div data-testid="confirm-branch-a"><Alert tone="success">{c.branchA}</Alert></div>
      <LoginForm defaultEmail={account.email} next={account.returnTo} />
      <p><Link href={back} data-testid="confirm-back">{c.back}</Link></p><p>{c.inAppA}</p>
    </> : <>
      <div data-testid="confirm-branch-b"><Alert tone="success">{c.branchB}</Alert></div>
      <ButtonLink href={back} data-testid="confirm-back">{c.back}</ButtonLink><p>{c.inAppB}</p>
    </>}
    <p data-testid="confirm-s6-note" className="text-sm text-fg-muted">{c.s6Note}{branch === 'b' ? c.branchLabelB : c.branchLabelA}</p>
  </div></Container>;
}
