import { Container } from '@/components/ui/Container';
import { TextField } from '@/components/ui/TextField';
import { Button } from '@/components/ui/Button';
import { demoPanelCopy as c } from '@/lib/copy';
import { parseHostMode } from '@/lib/host-mode';
export default async function HostPage({searchParams}:{searchParams:Promise<{error?:string}>}) {
 const {error}=await searchParams;
 const enabled=parseHostMode(process.env.PROTO_HOST_PANEL)!=='off';
 const configured=Boolean(process.env.PROTO_HOST_CODE);
 return <Container className="py-12"><h1 className="mb-4 text-2xl font-bold">{c.host}</h1><p className="mb-6">{c.warning}</p>{!enabled?<p>{c.unavailable}</p>:!configured?<p>{c.unconfigured}</p>:<form action="/dev/host/unlock" method="post" className="max-w-sm space-y-4"><TextField id="host-code" label={c.code} name="code" type="password" autoComplete="off" required error={error?c.incorrect:undefined}/><Button type="submit">{c.unlock}</Button></form>}</Container>;
}
