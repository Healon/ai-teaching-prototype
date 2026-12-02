import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CircleCheck, CircleMinus, Hourglass } from "lucide-react";
import { CopyButton } from "@/components/domain/CopyButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmailAddress } from "@/components/ui/EmailAddress";
import { Link } from "@/components/ui/Link";
import { getRequestCtx, requireAdmin } from "@/lib/auth-proto";
import { serviceQuoteAdminCopy as copy, serviceOrderCopy } from "@/lib/copy/service-order";
import { getRepos } from "@/lib/data/get-repos";
import type { ServiceQuoteDTO } from "@/lib/data/types";
import { formatNtd } from "@/lib/format";
import { formatServiceQuoteExpiry, serviceProductGroups } from "@/lib/rules/service-order";

export const metadata: Metadata = { title: copy.title };

const statusIcon = { unused: Hourglass, used: CircleCheck, expired: CircleMinus } as const;
const statusTone = { unused: "info", used: "success", expired: "muted" } as const;

function QuoteStatus({ quote }: { quote: ServiceQuoteDTO }) {
  const Icon = statusIcon[quote.status];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone={statusTone[quote.status]} icon={<Icon aria-hidden size={16} />}>{copy.statuses[quote.status]}</Badge>
      {quote.status === "unused" && <CopyButton testId={`copy-quote-${quote.code}`} value={`/services/order/${quote.code}`} label={copy.copyLink} absoluteLink />}
      {quote.status === "used" && quote.orderCode && <Link href={`/orders/${quote.orderCode}`}>{serviceOrderCopy.viewOrder}</Link>}
    </div>
  );
}

export default async function QuoteListPage() {
  await requireAdmin();
  const ctx = await getRequestCtx();
  const repos = getRepos(ctx);
  const [quotes, company] = await Promise.all([repos.quotes.list(ctx), repos.company.get(ctx)]);
  const titles = new Map(serviceProductGroups(company.services).flatMap(({ items }) => items.map(({ id, title }) => [id, title])));
  const rows = quotes.map(quote => ({
    code: quote.code,
    values: [
      <span key="code" className="font-digits">{quote.code}</span>,
      titles.get(quote.serviceId),
      <span key="amount" className="xl:whitespace-nowrap">{serviceOrderCopy.amount(formatNtd(quote.amount))}</span>,
      <span key="email" className="break-words xl:whitespace-nowrap xl:[&>wbr]:hidden"><EmailAddress email={quote.buyerEmail} /></span>,
      <time key="expiry" dateTime={quote.expiresAt} className="xl:whitespace-nowrap">{formatServiceQuoteExpiry(quote.expiresAt)}</time>,
      <QuoteStatus key="status" quote={quote} />,
    ] satisfies ReactNode[],
  }));

  return (
    <Container className="space-y-6 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-measure space-y-2">
          <h1 className="text-2xl font-bold md:text-3xl">{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
        <ButtonLink href="/admin/quotes/new">{copy.create}</ButtonLink>
      </div>
      {rows.length === 0 ? <p>{copy.empty}</p> : <>
        <div className="hidden rounded-lg border border-line bg-surface xl:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">{copy.list}</caption>
            <thead className="text-fg-strong"><tr>{copy.headers.map(label => <th key={label} scope="col" className="whitespace-nowrap px-2 py-4">{label}</th>)}</tr></thead>
            <tbody>{rows.map(({ code, values }) => (
              <tr key={code} className="border-t border-line align-top">
                {values.map((value, index) => index === 0
                  ? <th key={copy.headers[index]} scope="row" className="px-2 py-4 font-normal">{value}</th>
                  : <td key={copy.headers[index]} className="px-2 py-4">{value}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
        <ul className="space-y-4 xl:hidden" aria-label={copy.list}>
          {rows.map(({ code, values }) => (
            <li key={code} className="rounded-lg border border-line bg-surface p-4">
              <dl className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
                {values.map((value, index) => (
                  <div key={copy.headers[index]} className="contents">
                    <dt className="font-bold text-fg-muted">{copy.headers[index]}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </>}
    </Container>
  );
}
