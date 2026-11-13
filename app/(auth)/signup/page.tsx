import { Container } from '@/components/ui/Container';
import { Alert } from '@/components/ui/Alert';
import { SignupForm } from '@/components/domain/SignupForm';
import { getIdentity, getSignupAccount } from '@/lib/auth-proto';
import { authCopy } from '@/lib/copy';
import { sanitizeNext } from '@/lib/rules/auth';

export const metadata = { title: '建立帳號' };
export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string | string[]; email?: string | string[] }> }) {
  const query = await searchParams;
  const identity = await getIdentity();
  const account = await getSignupAccount();
  const email = typeof query.email === 'string' ? query.email : '';
  return <Container className="py-10"><div className="max-w-xl space-y-6">
    {identity !== 'guest' ? <Alert tone="warning">{authCopy.signup.alreadySignedIn}</Alert> : <>
      <h1 className="text-2xl font-bold">{authCopy.signup.title}</h1>
      <SignupForm defaultName={email && email === account?.email ? account.name : ''} defaultEmail={email} next={sanitizeNext(query.next)} />
    </>}
  </div></Container>;
}
