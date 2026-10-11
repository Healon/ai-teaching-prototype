"use server";

import { redirect } from "next/navigation";
import { getRequestCtx } from "@/lib/auth-proto";
import { getRepos } from "@/lib/data/get-repos";

/** 建立（示範）訂單：不保存任何資料，只導向固定示範短碼的訂單頁。 */
export async function createDemoOrderAction(formData: FormData) {
  const courseId = String(formData.get("courseId") ?? "");
  const ctx = await getRequestCtx();
  const order = await getRepos(ctx).orders.createDemoOrder(ctx, courseId);
  if (!order) redirect("/courses");
  redirect(`/orders/${order.shortCode}`);
}
