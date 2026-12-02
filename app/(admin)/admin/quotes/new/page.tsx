import type { Metadata } from "next";
import { ServiceQuoteForm } from "@/components/domain/ServiceQuoteForm";
import { Container } from "@/components/ui/Container";
import { getRequestCtx, requireAdmin } from "@/lib/auth-proto";
import { taipeiDate } from "@/lib/clock";
import { serviceQuoteAdminCopy as copy } from "@/lib/copy/service-order";
import { getRepos } from "@/lib/data/get-repos";
import { serviceProductGroups } from "@/lib/rules/service-order";
import { createQuoteAction } from "./actions";

export const metadata: Metadata = { title: copy.newTitle };

export default async function CreateQuotePage() {
  await requireAdmin();
  const ctx = await getRequestCtx();
  const { services } = await getRepos(ctx).company.get(ctx);

  return (
    <Container className="py-10">
      <div className="max-w-measure space-y-4">
        <h1 className="text-2xl font-bold md:text-3xl">{copy.newTitle}</h1>
        <p>{copy.newIntro}</p>
        <ServiceQuoteForm groups={serviceProductGroups(services)} minDate={taipeiDate(ctx.now)} action={createQuoteAction} />
      </div>
    </Container>
  );
}
