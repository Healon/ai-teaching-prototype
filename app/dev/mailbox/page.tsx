import { Container } from '@/components/ui/Container';
import { MockMailbox } from '@/components/prototype/MockMailbox';
import { getRequestCtx, getSignupAccount } from '@/lib/auth-proto';
import { getRepos } from '@/lib/data/get-repos';
import { authCopy, mailboxCopy as c } from '@/lib/copy';

export default async function DevMailbox() {
 const ctx=await getRequestCtx();
 const account=await getSignupAccount();
 const extraMails=(ctx.identity==='guest'||ctx.identity==='m_new')&&account&&!account.registered
  ? [...account.sends].reverse().map(send=>({to:account.email,subject:authCopy.mail.subject,bodyBlocks:[authCopy.mail.greeting(account.name),authCopy.mail.body,authCopy.mail.validity,authCopy.mail.ignore],cta:{label:authCopy.mail.cta,href:'/auth/confirm?token='+send.token},eventType:'auth_verify',at:send.at})) : [];
 const seed=await getRepos(ctx).seed.get(ctx);
 return <Container className="space-y-6 py-12"><h1 className="text-2xl font-bold">{c.title}</h1><p>{c.notice}</p><MockMailbox identity={ctx.identity} seed={seed} extraMails={extraMails}/></Container>;
}
