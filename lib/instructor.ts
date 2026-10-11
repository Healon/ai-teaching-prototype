/**
 * 講師顯示模式（工作計畫 §4.2、§7.1；OD-13）：由部署設定 PROTO_INSTRUCTOR_MODE 決定，瀏覽器無法切換。
 * - anonymous（預設）：一律「講師 A／講師 B」。
 * - owner：日後（PM3 課程頁）只在業主自看環境，以 .env.local 的 PROTO_OWNER_DISPLAY_NAME 取代「講師 B」。
 * PM0：讀取函式在兩種模式都只回傳匿名佔位；repo 內不得出現任何真名字串。
 */
import "server-only";
import { instructorPlaceholders } from "@/lib/copy";
import type { InstructorSlot } from "@/lib/data/types";

export type InstructorMode = "anonymous" | "owner";

export function resolveInstructorMode(raw: string | undefined = process.env.PROTO_INSTRUCTOR_MODE): InstructorMode {
  return raw === "owner" ? "owner" : "anonymous";
}

export function instructorLabel(slot: InstructorSlot, _mode: InstructorMode = resolveInstructorMode()): string {
  // PM0：owner 模式的姓名注入延後到 PM3（課程頁）；此處一律回傳佔位。
  return instructorPlaceholders[slot];
}
