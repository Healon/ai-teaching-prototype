import { defineConfig } from "@playwright/test";

// 只連線指定目標，不啟動伺服器；不保存可能含保護資訊的瀏覽器產物。
const raw = process.env.BASE_URL;
if (!raw) throw new Error("smoke:deploy 必須指定 BASE_URL");
let baseURL: string;
try {
  const url = new URL(raw);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== "/") throw new Error();
  baseURL = url.origin;
} catch {
  throw new Error("BASE_URL 必須為不含憑證、查詢參數與路徑的 HTTP 來源");
}

export default defineConfig({
  testDir: "e2e-deploy",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 120_000,
  reporter: [["list"]],
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome" },
    serviceWorkers: "block",
    trace: "off",
    screenshot: "off",
    video: "off",
  },
  projects: [
    { name: "mobile-390", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "desktop-1280", use: { viewport: { width: 1280, height: 800 } } },
  ],
});
