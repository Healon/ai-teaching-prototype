import { ResendForm } from '@/components/domain/ResendForm';
import { Container } from '@/components/ui/Container';
import { authCopy } from '@/lib/copy';

export const metadata = { title: '連結已失效' };
export default function LinkExpiredPage() {
  const c = authCopy.expired;
  return <Container className="py-10"><div className="max-w-xl space-y-6">
    <h1 className="text-2xl font-bold">{c.title}</h1><p>{c.lead}</p>
    <p data-testid="expired-s6-note" className="text-sm text-fg-muted">{c.s6Note}</p>
    <h2 className="text-xl font-bold">{c.resendTitle}</h2><ResendForm variant="email" />
  </div></Container>;
}
