// 技計 §2.5 來源組合測資（單課、套餐、贈課、延長、永久、撤銷、空檔、首尾相接）。PM3／PM4 補齊。
import type { GrantDTO } from "@/lib/data/types";

export interface EntitlementCase {
  name: string;
  grants: GrantDTO[];
  at: string;
  expected: { canView: boolean; continuousEnd: string | null; latestEnd: string | null };
}

export const entitlementCases: EntitlementCase[] = [];
