#!/usr/bin/env node
// G-12（repo 端）：
//  1. 結構檢查（一定執行）：.env.local／.anonymity-strings 不被 git 追蹤且列於 .gitignore；
//     .env.example 的姓名與禁用字串欄位為空；PROTO_INSTRUCTOR_MODE 範例值為 anonymous。
//  2. 有提供禁用字串時：以 `git grep -F` 檢查所有已追蹤檔案（含 docs）不含這些字串。
// 違規時只印檔名與字串序號，不把字串本身印出。
// 用法：node ci/anonymity-grep.mjs [--cwd <repo>]
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { findForbidden, loadForbiddenStrings, NO_STRINGS_MESSAGE } from "./anonymity.mjs";
import { loadProjectEnv } from "./load-env.mjs";

const SECRET_FILES = [".env.local", ".anonymity-strings"];

function git(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

export function structuralChecks(cwd) {
  const errors = [];
  const tracked = git(cwd, ["ls-files", "-z"]).split("\0").filter(Boolean);
  for (const f of tracked) {
    const base = path.basename(f);
    if (SECRET_FILES.includes(base) || /^\.env(\..+)?\.local$/.test(base) || base === ".env") {
      errors.push(`不得追蹤含姓名的設定檔：${f}`);
    }
  }
  const gitignorePath = path.join(cwd, ".gitignore");
  const gitignore = existsSync(gitignorePath) ? readFileSync(gitignorePath, "utf8").split(/\r?\n/) : [];
  for (const f of SECRET_FILES) if (!gitignore.includes(f)) errors.push(`.gitignore 缺少 ${f}`);
  const examplePath = path.join(cwd, ".env.example");
  if (existsSync(examplePath)) {
    const example = readFileSync(examplePath, "utf8");
    for (const key of ["PROTO_OWNER_DISPLAY_NAME", "PROTO_FORBIDDEN_STRINGS"]) {
      const m = example.match(new RegExp(`^${key}=(.*)$`, "m"));
      if (m && m[1]?.trim()) errors.push(`.env.example 的 ${key} 必須留空（姓名不進 git）`);
    }
    const mode = example.match(/^PROTO_INSTRUCTOR_MODE=(.*)$/m)?.[1]?.trim();
    if (mode && mode !== "anonymous") errors.push(`.env.example 的 PROTO_INSTRUCTOR_MODE 必須為 anonymous（目前：${mode}）`);
  }
  return errors;
}

export function grepTracked(cwd, strings) {
  const hits = [];
  strings.forEach((s, i) => {
    try {
      const out = git(cwd, ["grep", "-l", "-F", "-I", "-e", s, "--", "."]);
      for (const f of out.split("\n").filter(Boolean)) hits.push(`${f}（禁用字串 #${i + 1}）`);
    } catch (e) {
      if (e.status !== 1) throw e; // 1 = 沒找到
    }
  });
  return hits;
}

function main() {
  const i = process.argv.indexOf("--cwd");
  const cwd = path.resolve(i > -1 ? process.argv[i + 1] : process.cwd());
  const { env } = loadProjectEnv(cwd);
  const strings = loadForbiddenStrings({ ...env, ...process.env }, cwd);
  const errors = structuralChecks(cwd);
  if (strings.length === 0) {
    console.log(`anonymity-grep：${NO_STRINGS_MESSAGE}`);
  } else {
    errors.push(...grepTracked(cwd, strings).map((h) => `已追蹤檔案含禁用字串：${h}`));
    // 也檢查工作目錄中尚未追蹤、未被忽略的檔案（避免下一次 commit 帶進去）
    const untracked = git(cwd, ["ls-files", "--others", "--exclude-standard", "-z"]).split("\0").filter(Boolean);
    for (const f of untracked) {
      const text = readFileSync(path.join(cwd, f), "utf8");
      for (const idx of findForbidden(text, strings)) errors.push(`未追蹤檔案含禁用字串：${f}（禁用字串 #${idx + 1}）`);
    }
  }
  if (errors.length) {
    console.error("anonymity-grep：失敗（G-12）");
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`anonymity-grep：通過（結構檢查${strings.length ? `＋git grep ${strings.length} 個禁用字串` : ""}）`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
