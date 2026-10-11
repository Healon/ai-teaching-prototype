import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export const ROOT = path.resolve(import.meta.dirname, "../..");

/** 乾淨的環境：去掉可能干擾的平台變數，保留 PATH 等基本變數。 */
export function baseEnv(extra = {}) {
  const env = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (k.startsWith("VERCEL") || k.startsWith("npm_") || k === "NODE_ENV") continue;
    env[k] = v;
  }
  return { ...env, ...extra };
}

export function run(cmd, args, { env = baseEnv(), cwd = ROOT, timeout = 120_000 } = {}) {
  const r = spawnSync(cmd, args, { cwd, env, encoding: "utf8", timeout });
  return { status: r.status, out: `${r.stdout ?? ""}${r.stderr ?? ""}` };
}

export function tmpDir(prefix = "proto-guard-") {
  return mkdtempSync(path.join(os.tmpdir(), prefix));
}
