#!/usr/bin/env node
// PM0 殼頁截圖：系統 Chrome（不下載 Playwright 瀏覽器）、正式建置（next start）。
// 用法：npm run build && npm run screens
//   BASE_URL 已提供時直接使用該伺服器；否則以 E2E_PORT（預設 3200）啟動並在結束時關閉。
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { chromium, expect } from "@playwright/test";
import { captureServiceOrderScreens, measureServiceNavigation } from "./screens-services.mjs";

const CHROME = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";
const serviceOnly = process.env.SCREEN_SCOPE === "services";
const outDir = path.resolve(serviceOnly
  ? process.env.SCREEN_OUT_DIR ?? "docs/handoff/jpmaker-build-b3/screenshots"
  : "docs/screens");
const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];
const themes = ["dark", "light"];
const pm1Only = process.env.SCREEN_SCOPE === "pm1";
const pm2Only = process.env.SCREEN_SCOPE === "pm2";
const pm3Only = process.env.SCREEN_SCOPE === "pm3";
const checkoutOnly = process.env.SCREEN_SCOPE === "checkout";
const homeOnly = process.env.SCREEN_SCOPE === "home";
// 課程頁截圖：1280／390 × 深／淺 → docs/screens/course-{1280|390}-{dark|light}.png
const COURSE_PATH = "/courses/academic-teaching-agent";
const courseViewports = [
  { name: "1280", width: 1280, height: 800, mobile: false },
  { name: "390", width: 390, height: 844, mobile: true },
];
// fullPage 截圖時 fixed 元素會漂在版面中間：截圖前把手機購買列改為頁面底部（只影響全頁圖；另拍一張真實 viewport 底部列）
const FULLPAGE_FIX = "html{position:relative}[data-testid=mobile-purchase-bar]{position:absolute!important;bottom:0!important}";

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
  const port = process.env.E2E_PORT ?? "3200";
  base = `http://127.0.0.1:${port}`;
  server = spawn("npx", ["next", "start", "-H", "127.0.0.1", "-p", port], {
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "ignore", "inherit"],
    detached: true,
  });
}

try {
  await waitFor(base);
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME });
  if (serviceOnly) {
    await captureServiceOrderScreens(browser, base, outDir, themes);
    await measureServiceNavigation(browser, base, themes);
  }
  for (const vp of (checkoutOnly || pm1Only || pm2Only || pm3Only || homeOnly || serviceOnly) ? [] : viewports) {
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
      await page.goto(base + "/dev/shell", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(outDir, `pm0-home-${vp.name}-${theme}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log("saved", path.relative(process.cwd(), file));
      await context.close();
    }
  }
  for (const vp of (checkoutOnly || pm1Only || pm2Only || pm3Only || homeOnly || serviceOnly) ? [] : courseViewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.mobile ? 2 : 1,
        isMobile: vp.mobile,
        hasTouch: vp.mobile,
        reducedMotion: "reduce",
      });
      await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
      const page = await context.newPage();
      await page.goto(base + COURSE_PATH, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      if (vp.mobile) {
        // 真實 viewport：捲到大綱附近，底部固定購買列貼齊視窗底部
        await page.evaluate(() => document.getElementById("outline")?.scrollIntoView());
        const bar = path.join(outDir, `course-390-bar-${theme}.png`);
        await page.screenshot({ path: bar });
        console.log("saved", path.relative(process.cwd(), bar));
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.addStyleTag({ content: FULLPAGE_FIX });
      }
      const file = path.join(outDir, `course-${vp.name}-${theme}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log("saved", path.relative(process.cwd(), file));
      await context.close();
    }
  }
  if (pm1Only) {
    for (const vp of courseViewports) {
      for (const theme of themes) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.mobile, hasTouch: vp.mobile, reducedMotion: "reduce",
        });
        await context.addCookies([
          { name: "proto_theme", value: theme, url: base },
          { name: "proto_host", value: "unlocked", url: base },
        ]);
        const page = await context.newPage();
        await page.goto(base + "/dev/components", { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        await page.locator('[data-testid="demo-panel"][data-ready="true"]').waitFor();
        for (const state of ["components", "panel"]) {
          if (state === "panel") await page.getByRole("button", { name: "示範面板", exact: true }).click();
          const file = path.join(outDir, `pm1-${state}-${vp.name}-${theme}.png`);
          await page.screenshot({ path: file, fullPage: state === "components" });
          console.log("saved", path.relative(process.cwd(), file));
        }
        await context.close();
      }
    }
  }
  if (pm2Only) {
    const states = ["signup-error", "check-email", "confirm-a", "login-unverified"];
    for (const vp of courseViewports) {
      for (const theme of themes) {
        for (const state of states) {
          const file = path.join(outDir, `pm2-${state}-${vp.name}-${theme}.png`);
          if (existsSync(file)) throw new Error(`refusing to overwrite: ${file}`);
        }
      }
    }
    for (const vp of courseViewports) {
      for (const theme of themes) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.mobile, hasTouch: vp.mobile, reducedMotion: "reduce",
        });
        await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
        const page = await context.newPage();
        await page.route("**/*", route => {
          const url = new URL(route.request().url());
          return url.origin === new URL(base).origin || ["data:", "blob:"].includes(url.protocol)
            ? route.continue() : route.abort("blockedbyclient");
        });
        const save = async state => {
          await page.evaluate(() => document.fonts.ready);
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
          const file = path.join(outDir, `pm2-${state}-${vp.name}-${theme}.png`);
          await page.screenshot({ path: file, fullPage: true });
          console.log("saved", path.relative(process.cwd(), file));
        };
        const email = `tester+${crypto.randomUUID()}@example.com`;
        const password = "pw-A-123456";
        await page.goto(base + "/signup");
        await expect(page.getByTestId("signup-form")).toHaveAttribute("data-ready", "true");
        await page.getByTestId("signup-submit").click();
        await expect(page.getByTestId("auth-errors")).toBeFocused();
        await save("signup-error");
        await page.getByTestId("signup-name").fill("測試用戶甲");
        await page.getByTestId("signup-email").fill(email);
        await page.getByTestId("signup-password").fill(password);
        await page.getByTestId("signup-submit").click();
        await expect(page.getByTestId("check-email-address")).toHaveText(email);
        await save("check-email");
        await page.goto(base + "/login");
        await page.getByTestId("login-email").fill(email);
        await page.getByTestId("login-password").fill(password);
        await page.getByTestId("login-submit").click();
        await expect(page.getByTestId("login-unverified")).toBeVisible();
        await save("login-unverified");
        await page.goto(base + "/dev/mailbox");
        await expect(page.getByTestId("mock-mailbox")).toHaveAttribute("data-ready", "true");
        await page.getByTestId("mock-mailbox").getByRole("button").first().click();
        await page.getByTestId("mail-content").locator('a[href^="/auth/confirm?token="]').click();
        await page.getByTestId("confirm-submit").click();
        await expect(page.getByTestId("confirm-branch-a")).toBeVisible();
        await expect(page.getByTestId("login-email")).toHaveValue(email);
        await save("confirm-a");
        await context.close();
      }
    }
  }
  if (pm3Only) {
    const states = ["order-pending", "order-uploaded", "order-success", "order-supplement"];
    for (const vp of courseViewports) {
      for (const theme of themes) {
        for (const state of states) {
          const file = path.join(outDir, `pm3-${state}-${vp.name}-${theme}.png`);
          if (existsSync(file)) throw new Error(`refusing to overwrite: ${file}`);
        }
      }
    }
    for (const vp of courseViewports) {
      for (const theme of themes) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.mobile, hasTouch: vp.mobile, reducedMotion: "reduce",
        });
        await context.addCookies([
          { name: "proto_theme", value: theme, url: base },
          { name: "proto_identity", value: "m_wang", url: base },
        ]);
        const page = await context.newPage();
        await page.route("**/*", route => new URL(route.request().url()).origin === new URL(base).origin
          ? route.continue() : route.abort("blockedbyclient"));
        const save = async state => {
          await page.evaluate(() => document.fonts.ready);
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
          const file = path.join(outDir, `pm3-${state}-${vp.name}-${theme}.png`);
          await page.screenshot({ path: file, fullPage: true });
          console.log("saved", path.relative(process.cwd(), file));
        };
        await page.goto(base + "/orders/K7Q2M9");
        await expect(page.getByTestId("order-live")).toHaveAttribute("data-ready", "true");
        await save("order-pending");
        await page.getByTestId("report-evidence").setInputFiles({
          name: "evidence-demo.png", mimeType: "image/png", buffer: Buffer.alloc(1200, 1),
        });
        await expect(page.getByTestId("evidence-field")).toHaveAttribute("data-state", "uploaded", { timeout: 15000 });
        await page.getByTestId("report-paid-on").fill("2026-10-10");
        await page.getByTestId("report-amount").fill("2400");
        await page.getByTestId("report-last5").fill("54321");
        await page.getByTestId("report-ack").check();
        await save("order-uploaded");
        await page.getByTestId("report-submit").focus();
        await page.keyboard.press("Enter");
        await expect(page.getByTestId("report-success")).toBeVisible();
        await save("order-success");
        await context.addCookies([{ name: "proto_identity", value: "m_chang", url: base }]);
        await page.goto(base + "/orders/T5G7VA");
        await expect(page.getByTestId("order-status")).toHaveAttribute("data-view", "needs_supplement");
        await save("order-supplement");
        await context.close();
      }
    }
  }
  // 階段 A 結帳三種狀態；SCREEN_SCOPE=checkout 只產生這三張。
  if (!pm1Only && !pm2Only && !pm3Only && !homeOnly && !serviceOnly) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(base + "/checkout/course/6f1c2a90-3b7e-4d1a-9c55-0a7e2b4d8e01", { waitUntil: "networkidle" });
    await page.locator('[data-testid="checkout-form"][data-ready="true"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const state of ["collapsed", "invoice", "errors"]) {
      if (state === "invoice") await page.getByTestId("invoice-toggle").click();
      if (state === "errors") {
        await page.getByTestId("tax-id").fill("123");
        await page.getByTestId("create-order").click();
        await page.getByTestId("checkout-errors").waitFor();
      }
      // 展開與聚焦會捲動頁面；全頁圖先回頂部，避免 sticky 元素漂在中間。
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
      const file = path.join(outDir, `checkout-${state}-1280-dark.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log("saved", path.relative(process.cwd(), file));
    }
    await context.close();
  }
  if (!checkoutOnly && !pm1Only && !pm2Only && !pm3Only && !homeOnly && !serviceOnly) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(base + "/orders/K7Q2M9", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(outDir, "course-flow-order-1280-dark.png");
    await page.screenshot({ path: file, fullPage: true });
    console.log("saved", path.relative(process.cwd(), file));
    await context.close();
  }
  // 首頁：390／1280 × 深／淺全頁圖；375×667 首屏（深／淺）與捲動後固定列（深）（docs/plan/HOME_plan.md §8）
  if (homeOnly) {
    for (const vp of courseViewports) {
      for (const theme of themes) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          deviceScaleFactor: vp.mobile ? 2 : 1,
          isMobile: vp.mobile,
          hasTouch: vp.mobile,
          reducedMotion: "reduce",
        });
        await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
        const page = await context.newPage();
        await page.goto(base + "/", { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        const file = path.join(outDir, `home-${vp.name}-${theme}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log("saved", path.relative(process.cwd(), file));
        await context.close();
      }
    }
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: 375, height: 667 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce",
      });
      await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
      const page = await context.newPage();
      await page.goto(base + "/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const top = path.join(outDir, `home-375-top-${theme}.png`);
      await page.screenshot({ path: top });
      console.log("saved", path.relative(process.cwd(), top));
      if (theme === "dark") {
        await page.getByTestId("home-outcomes").scrollIntoViewIfNeeded();
        await page.getByTestId("home-sticky-cta").waitFor();
        const sticky = path.join(outDir, "home-375-sticky-dark.png");
        await page.screenshot({ path: sticky });
        console.log("saved", path.relative(process.cwd(), sticky));
      }
      await context.close();
    }
  }
  await browser.close();
} finally {
  if (server?.pid) {
    try { process.kill(-server.pid); } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  }
}
