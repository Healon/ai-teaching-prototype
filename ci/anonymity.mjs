// G-12 匿名斷言共用：禁用字串來源與比對。除公司公開資料（AGENTS.md 規則 3）外的真名不寫進 repo。
// 字串只由環境變數 PROTO_FORBIDDEN_STRINGS（逗號分隔）或不進 git 的 .anonymity-strings（一行一個）提供。
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export const NO_STRINGS_MESSAGE = "未提供禁用字串，只做結構檢查";

/** @returns {string[]} 去空白、去重複、忽略 # 註解與少於 2 字的項目 */
export function loadForbiddenStrings(env = process.env, dir = process.cwd()) {
  const items = [];
  if (env.PROTO_FORBIDDEN_STRINGS) items.push(...env.PROTO_FORBIDDEN_STRINGS.split(","));
  const file = path.join(dir, ".anonymity-strings");
  if (existsSync(file)) items.push(...readFileSync(file, "utf8").split(/\r?\n/).filter((l) => !l.trim().startsWith("#")));
  // 匿名模式下，若本機設了業主姓名，也必須不出現
  if ((env.PROTO_INSTRUCTOR_MODE ?? "anonymous") !== "owner" && env.PROTO_OWNER_DISPLAY_NAME) items.push(env.PROTO_OWNER_DISPLAY_NAME);
  return [...new Set(items.map((s) => s.trim()).filter((s) => s.length >= 2))];
}

/** 回傳出現在 text 內的禁用字串（只回傳序號，避免把真名印到 log）。 */
export function findForbidden(text, strings) {
  const hits = [];
  strings.forEach((s, i) => {
    if (text.includes(s)) hits.push(i);
  });
  return hits;
}
