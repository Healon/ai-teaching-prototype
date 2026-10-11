#!/usr/bin/env node
// npm run contrast：呼叫 python3 執行 ci/contrast/contrast.py（只用標準函式庫，不需額外 python 套件）。
// 找不到 python3 時以非 0 結束並說明（記錄於 docs/pm0-notes.md）。
import { spawnSync } from "node:child_process";

const python = process.env.PYTHON ?? "python3";
const probe = spawnSync(python, ["--version"], { encoding: "utf8" });
if (probe.error || probe.status !== 0) {
  console.error(`contrast：找不到 ${python}。請安裝 Python 3（只需標準函式庫），或以 PYTHON=/path/to/python3 指定。`);
  process.exit(1);
}
const res = spawnSync(python, ["-I", "ci/contrast/contrast.py", "--check", "--out", "ci/contrast/contrast_table.md", ...process.argv.slice(2)], {
  stdio: "inherit",
});
process.exit(res.status ?? 1);
