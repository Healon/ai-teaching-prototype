#!/usr/bin/env node
// G-03：禁用套件。檢查 package.json 各依賴欄位與 package-lock.json 的完整依賴樹。
// 用法：node ci/guard-deps.mjs [--package package.json] [--lock package-lock.json]
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const FORBIDDEN = [
  // 真實服務：資料庫、影片、寄信
  /^@supabase\//, /^supabase$/, /^@cloudflare\//, /^cloudflare$/, /^resend$/, /^nodemailer$/, /^@sendgrid\//,
  /^postmark$/, /^mailgun(\.js)?$/, /^@mailchimp\//,
  // 金流 SDK
  /^stripe$/, /^@stripe\//, /^@paypal\//, /^paypal-/, /^braintree$/, /^square$/, /^@adyen\//, /^razorpay$/,
  /^omise$/, /^ecpay/i, /^newebpay/i, /^@line\/pay/, /^linepay/i, /^tappay/i,
  // 會對外送出請求的平台分析
  /^@vercel\/analytics$/, /^@vercel\/speed-insights$/,
];

export function isForbidden(name) {
  return FORBIDDEN.some((re) => re.test(name));
}

/** @returns {string[]} 違規清單（"來源: 套件名"） */
export function checkDeps(pkg, lock) {
  const hits = new Set();
  for (const field of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"]) {
    for (const name of Object.keys(pkg?.[field] ?? {})) if (isForbidden(name)) hits.add(`package.json ${field}: ${name}`);
  }
  for (const key of Object.keys(lock?.packages ?? {})) {
    const name = key.split("node_modules/").pop();
    if (name && isForbidden(name)) hits.add(`package-lock.json: ${name}`);
  }
  return [...hits].sort();
}

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
}

function main() {
  const pkgPath = arg("--package", "package.json");
  const lockPath = arg("--lock", "package-lock.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  const lock = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, "utf8")) : null;
  const hits = checkDeps(pkg, lock);
  if (hits.length) {
    console.error("guard-deps：發現禁用套件（G-03；原型不得連真實服務或金流）：");
    for (const h of hits) console.error(`  - ${h}`);
    process.exit(1);
  }
  console.log(`guard-deps：通過（${pkgPath}${lock ? ` + ${lockPath}` : ""}）`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
