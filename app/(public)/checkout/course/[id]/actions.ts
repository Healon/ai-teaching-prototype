"use server";

import { redirect } from "next/navigation";
import { getRequestCtx } from "@/lib/auth-proto";
import { getRepos } from "@/lib/data/get-repos";
import { decideCheckoutSubmission, type CheckoutState } from "@/lib/rules/checkout";

/** 訪客也可建立示範訂單；無持久化，正式登入閘留到後續階段。 */
export async function createDemoOrderAction(_previous: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const ctx = await getRequestCtx();
  const courseId = String(formData.get("courseId") ?? "");
  const result = await decideCheckoutSubmission(formData, (input) => getRepos(ctx).orders.createDemoOrder(ctx, courseId, input));
  if (!result.ok) return { errors: result.errors, formError: result.formError };
  redirect(result.redirectTo);
}
