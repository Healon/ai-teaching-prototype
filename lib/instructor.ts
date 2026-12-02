/**
 * 本模組只管 `/dev/shell` 的講師模式展示；對外頁面的講師姓名改由公司資料（`getRepos(ctx).company`）提供（Q4 B）。
 */
import "server-only";
import { instructorPlaceholders } from "@/lib/copy";
import type { InstructorSlot } from "@/lib/data/types";

export type InstructorMode = "anonymous" | "owner";

export function resolveInstructorMode(raw: string | undefined = process.env.PROTO_INSTRUCTOR_MODE): InstructorMode {
  return raw === "owner" ? "owner" : "anonymous";
}

export function instructorLabel(slot: InstructorSlot, _mode: InstructorMode = resolveInstructorMode()): string {
  // 示範工具在兩種模式都回傳匿名佔位。
  return instructorPlaceholders[slot];
}
