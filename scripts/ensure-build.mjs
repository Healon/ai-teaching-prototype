#!/usr/bin/env node
// npm run e2e／screens 前確認已有正式建置（.next/BUILD_ID）；沒有就先執行 npm run build（含 guard-build-env）。
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

if (!existsSync(".next/BUILD_ID")) {
  console.log("ensure-build：找不到正式建置，先執行 npm run build");
  const r = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
  process.exit(r.status ?? 1);
}
