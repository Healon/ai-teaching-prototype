"use server";

import { redirect } from "next/navigation";
import { getServiceMutationCtx } from "@/lib/auth-proto";
import { serviceOrderCopy } from "@/lib/copy/service-order";
import { getRepos } from "@/lib/data/get-repos";
import { decideCheckoutSubmission, type CheckoutState } from "@/lib/rules/checkout";

export async function createServiceOrderAction(_previous: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const ctx = await getServiceMutationCtx();
  const quoteCode = String(formData.get("quoteCode") ?? "");
  const repos = getRepos(ctx);
  const result = await decideCheckoutSubmission(
    formData, (input) => repos.orders.createServiceOrder(ctx, quoteCode, input), serviceOrderCopy.invalid,
  );
  if (!result.ok) return { errors: result.errors, formError: result.formError };
  redirect(result.redirectTo);
}
