// 與 Next.js 相同方式載入 .env* 檔（@next/env），讓守門腳本與 next build 看到同一組環境變數。
// 已存在於 process.env 的值優先（不被 .env 檔覆寫）。
import nextEnv from "@next/env";

export function loadProjectEnv(dir = process.cwd(), dev = false) {
  const { combinedEnv, loadedEnvFiles } = nextEnv.loadEnvConfig(dir, dev, { info() {}, error: console.error }, true);
  return { env: { ...combinedEnv }, files: loadedEnvFiles.map((f) => f.path) };
}
