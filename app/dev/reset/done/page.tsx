import { Container } from '@/components/ui/Container';
import { DemoReset } from '@/components/prototype/DemoReset';
import { getRequestCtx } from '@/lib/auth-proto';
import { getRepos } from '@/lib/data/get-repos';
import { demoPanelCopy as c } from '@/lib/copy';
export default async function ResetDonePage(){const ctx=await getRequestCtx();const seed=await getRepos(ctx).seed.get(ctx);return <Container className="py-12"><h1 className="mb-4 text-2xl font-bold">{c.reset}</h1><DemoReset seed={seed}/></Container>;}
