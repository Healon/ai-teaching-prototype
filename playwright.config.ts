import nextEnv from "@next/env";
import { defineConfig } from "@playwright/test";

// 與 Next.js 相同方式讀 .env.local（PROTO_INSTRUCTOR_MODE、PROTO_FORBIDDEN_STRINGS 等）
nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error: console.error });

const PORT = Number(process.env.E2E_PORT ?? 3100);
const BASE_URL = `http://127.0.0.1:${PORT}`;
// 使用系統 Chrome，不下載 Playwright 瀏覽器
const executablePath = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";

export default defineConfig({
  testDir: "e2e",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: BASE_URL,
    reducedMotion: "reduce",
    launchOptions: { executablePath },
    trace: "off",
  },
  projects: [
    { name: "mobile-390", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "desktop-1280", use: { viewport: { width: 1280, height: 800 } } },
  ],
  // 正式建置（next start）；`npm run e2e` 會先確認已建置
  webServer: {
    command: `npx next start -H 127.0.0.1 -p ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 60_000,
    env: { NEXT_TELEMETRY_DISABLED: "1", PROTO_HOST_PANEL: "locked", PROTO_HOST_CODE: "e2e-demo-code" },
  },
});
