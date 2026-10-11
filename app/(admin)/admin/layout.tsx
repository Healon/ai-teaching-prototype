import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth-proto";

// G-07：從 PM0 就包原型版 requireAdmin()；非管理員一律 404。
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <>{children}</>;
}
