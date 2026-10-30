import { Container } from '@/components/ui/Container';
import { MockMailbox } from '@/components/prototype/MockMailbox';
import { getRequestCtx } from '@/lib/auth-proto';
import { getRepos } from '@/lib/data/get-repos';
import { mailboxCopy as c } from '@/lib/copy';

export default async function DevMailbox() {
 const ctx=await getRequestCtx();
 const seed=await getRepos(ctx).seed.get(ctx);
 return <Container className="space-y-6 py-12"><h1 className="text-2xl font-bold">{c.title}</h1><p>{c.notice}</p><MockMailbox identity={ctx.identity} seed={seed}/></Container>;
}
