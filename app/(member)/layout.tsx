import type { ReactNode } from "react";
import { requireMember } from "@/lib/auth-proto";

// 原型版 requireMember()：只讀 cookie（展示用）；未登入導 /login?next=。
export default async function MemberLayout({ children }: { children: ReactNode }) {
  await requireMember();
  return <>{children}</>;
}
