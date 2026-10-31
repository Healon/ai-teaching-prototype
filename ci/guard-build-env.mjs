#!/usr/bin/env node
// G-01／G-02：本機規則保持不變；vercel-preview 僅允許匿名且面板未開放的 Preview。
// 本機目標：在 next build 前執行（npm prebuild）。下列任一條件即中止：
//   1. 缺原型旗標 PROTOTYPE=1（G-01）
//   2. PROTO_DEPLOY_TARGET 不是 local
//   3. 偵測到 Vercel 等雲端平台環境變數（部署尚未核可）
//   4. NODE_ENV 有值但不是 development／production／test
//   5. 未關閉 Next.js 遙測（NEXT_TELEMETRY_DISABLED=1）：遙測會對外送出請求
import { pathToFileURL } from "node:url";
import { loadProjectEnv } from "./load-env.mjs";

const PLATFORM_VARS = ["VERCEL", "VERCEL_ENV", "VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL", "VERCEL_REGION", "VERCEL_GIT_COMMIT_SHA", "NOW_REGION", "NETLIFY", "CF_PAGES", "RENDER", "RAILWAY_ENVIRONMENT"];
const PLATFORM_PREFIXES = ["VERCEL_", "NETLIFY_", "CF_PAGES_"];
const PREVIEW_TARGET = "vercel-preview";
const ALLOWED_NODE_ENV = ["development", "production", "test"];

/** @param {Record<string, string | undefined>} env */
export function evaluateBuildEnv(env) {
  const errors = [];
  const preview = env.PROTO_DEPLOY_TARGET === PREVIEW_TARGET;
  if (env.PROTOTYPE !== "1") errors.push(preview ? "[G-01] Preview 缺原型旗標" : `[G-01] 缺原型旗標：PROTOTYPE 必須為 1（目前：${env.PROTOTYPE ?? "未設定"}）`);
  if (!preview && env.PROTO_DEPLOY_TARGET !== "local") {
    errors.push(`[G-02] PROTO_DEPLOY_TARGET 必須為 local（目前：${env.PROTO_DEPLOY_TARGET ?? "未設定"}）；v0.4 僅本機預覽，部署尚未核可`);
  }
  const platform = Object.keys(env).filter(
    (k) => env[k] !== undefined && (PLATFORM_VARS.includes(k) || PLATFORM_PREFIXES.some((p) => k.startsWith(p))),
  );
  const otherPlatforms = platform.filter((k) => k !== "VERCEL" && !k.startsWith("VERCEL_"));
  if (preview) {
    if (env.VERCEL !== "1" || env.VERCEL_ENV !== "preview" || env.VERCEL_TARGET_ENV !== "preview") {
      errors.push("[G-02] vercel-preview 僅允許完整的 Preview 平台環境");
    }
    if (otherPlatforms.length > 0) errors.push("[G-02] Preview 不允許其他雲端平台變數");
    if (env.PROTO_INSTRUCTOR_MODE !== "anonymous") errors.push("[G-02] Preview 必須使用匿名講師模式");
    if (env.PROTO_OWNER_DISPLAY_NAME !== undefined) errors.push("[G-02] Preview 不得設定業主姓名");
    if (env.PROTO_HOST_PANEL?.trim().toLowerCase() === "open") errors.push("[G-02] Preview 面板不得開放");
  }
  if (!preview && platform.length > 0) errors.push(`[G-02] 偵測到雲端平台環境變數（${platform.sort().join(", ")}）：表示在雲端建置，部署尚未核可`);
  if (env.NODE_ENV !== undefined && !ALLOWED_NODE_ENV.includes(env.NODE_ENV)) {
    errors.push(preview ? "[G-02] Preview NODE_ENV 不正常" : `[G-02] NODE_ENV 不正常：${env.NODE_ENV}（只允許 ${ALLOWED_NODE_ENV.join("／")}）`);
  }
  if (env.NEXT_TELEMETRY_DISABLED !== "1") errors.push("[G-05] 未關閉 Next.js 遙測：NEXT_TELEMETRY_DISABLED 必須為 1（遙測會對外送出請求）");
  return { ok: errors.length === 0, errors };
}

function main() {
  const { env, files } = loadProjectEnv();
  const merged = { ...env, ...process.env };
  const { ok, errors } = evaluateBuildEnv(merged);
  if (!ok) {
    console.error("guard-build-env：中止建置（G-01／G-02 本機版）");
    for (const e of errors) console.error(`  - ${e}`);
    console.error(`  已載入的 env 檔：${files.length ? files.join(", ") : "（無）"}；見 README「環境設定」`);
    process.exit(1);
  }
  if (merged.PROTO_DEPLOY_TARGET === PREVIEW_TARGET) {
    const panel = merged.PROTO_HOST_PANEL?.trim().toLowerCase() === "off" ? "off" : "locked";
    console.log(`guard-build-env：通過（目標 vercel-preview、面板 ${panel}）`);
  } else {
    console.log("guard-build-env：通過（PROTOTYPE=1、PROTO_DEPLOY_TARGET=local、無平台變數、遙測已關閉）");
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
