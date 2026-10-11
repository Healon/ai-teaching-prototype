#!/usr/bin/env node
// G-04：禁用環境變數。檢查 process.env 與專案目錄內所有 .env* 檔（含 .env.local）的變數名稱。
// 用法：node ci/guard-env.mjs [--dir .]
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const FORBIDDEN_PREFIXES = [
  "SUPABASE_", "NEXT_PUBLIC_SUPABASE_", "RESEND_", "CLOUDFLARE_", "STREAM_", "SMTP_", "POSTMARK_",
  "STRIPE_", "SENDGRID_", "MAILGUN_",
];

export function forbiddenKeys(keys) {
  return keys.filter((k) => FORBIDDEN_PREFIXES.some((p) => k.startsWith(p))).sort();
}

export function keysFromEnvFile(text) {
  const keys = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=/);
    if (m?.[1]) keys.push(m[1]);
  }
  return keys;
}

/** @returns {string[]} 違規清單 */
export function checkEnv(env, dir) {
  const hits = forbiddenKeys(Object.keys(env)).map((k) => `process.env: ${k}`);
  if (dir) {
    for (const f of readdirSync(dir)) {
      if (!f.startsWith(".env")) continue;
      for (const k of forbiddenKeys(keysFromEnvFile(readFileSync(path.join(dir, f), "utf8")))) hits.push(`${f}: ${k}`);
    }
  }
  return hits;
}

function main() {
  const i = process.argv.indexOf("--dir");
  const dir = i > -1 ? process.argv[i + 1] : process.cwd();
  const hits = checkEnv(process.env, dir);
  if (hits.length) {
    console.error("guard-env：發現禁用環境變數（G-04；原型不得連真實服務）：");
    for (const h of hits) console.error(`  - ${h}`);
    process.exit(1);
  }
  console.log("guard-env：通過（process.env 與 .env* 檔皆無禁用前綴）");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
