"use server";

import { getServiceMutationCtx, requireAdmin } from "@/lib/auth-proto";
import { getRepos } from "@/lib/data/get-repos";
import type { ServiceQuoteResult } from "@/lib/rules/service-order";

export async function createQuoteAction(_previous: ServiceQuoteResult | null, data: FormData): Promise<ServiceQuoteResult> {
  await requireAdmin();
  const ctx = await getServiceMutationCtx();
  const text = (field: string) => {
    const value = data.get(field);
    return typeof value === "string" ? value : "";
  };
  return getRepos(ctx).quotes.create(ctx, {
    serviceId: text("serviceId"),
    amount: text("amount"),
    scheduleNote: text("scheduleNote"),
    buyerEmail: text("buyerEmail"),
    expiresOn: text("expiresOn"),
  });
}
