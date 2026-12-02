import type { CompanyLine } from "@/lib/data/types";

export function companyLineText(line: CompanyLine) {
  return typeof line === "string" ? line : line.text;
}
