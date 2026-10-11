#!/usr/bin/env node
// PM0 殼頁截圖：系統 Chrome（不下載 Playwright 瀏覽器）、正式建置（next start）。
// 用法：npm run build && npm run screens
//   BASE_URL 已提供時直接使用該伺服器；否則自行以 `next start -p 3200` 啟動並在結束時關閉。
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const CHROME = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";
const outDir = path.resolve("docs/screens");
const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];
const themes = ["dark", "light"];

async function waitFor(url, ms = 30_000) {
  const start = performance.now();
  while (performance.now() - start < ms) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`server not ready: ${url}`);
}

let server;
let base = process.env.BASE_URL;
if (!base) {
  base = "http://127.0.0.1:3200";
  server = spawn("npx", ["next", "start", "-H", "127.0.0.1", "-p", "3200"], {
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: "ignore",
    detached: true,
  });
}

try {
  await waitFor(base);
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME });
  for (const vp of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.name === "mobile" ? 2 : 1,
        isMobile: vp.name === "mobile",
        hasTouch: vp.name === "mobile",
        reducedMotion: "reduce",
      });
      await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
      const page = await context.newPage();
      await page.goto(base + "/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(outDir, `pm0-home-${vp.name}-${theme}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log("saved", path.relative(process.cwd(), file));
      await context.close();
    }
  }
  await browser.close();
} finally {
  if (server?.pid) process.kill(-server.pid);
}
