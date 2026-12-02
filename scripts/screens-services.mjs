// SCREEN_SCOPE=services：服務訂單交接截圖，並用真實字元位置量測色帶換行。
import path from "node:path";
import { expect } from "@playwright/test";

const validQuote = "/services/order/S7Q2M9";
const expiredQuote = "/services/order/S9Q4M3";
const usedQuote = "/services/order/S8Q3M2";
const approvedOrder = "/orders/S5K8BH";
const viewports = [
  { width: 1440, height: 900 },
  { width: 1279, height: 850 },
  { width: 1024, height: 850 },
  { width: 390, height: 844 },
];

async function open(page, base, route) {
  const response = await page.goto(base + route);
  expect(response?.status(), route).toBe(200);
  await page.evaluate(() => document.fonts.ready);
}

async function measureBanner(banner, width, theme, timeMode, unlocked = false) {
  const measurement = await banner.evaluate(element => {
    function lines(node) {
      const text = node.firstChild;
      const rows = new Map();
      let offset = 0;
      for (const char of text.textContent) {
        const range = document.createRange();
        range.setStart(text, offset);
        offset += char.length;
        range.setEnd(text, offset);
        const top = Math.round(range.getBoundingClientRect().top);
        rows.set(top, (rows.get(top) ?? "") + char);
      }
      return [...rows.values()].map(text => text.trim());
    }
    const headline = element.querySelector('[data-testid="banner-headline"]');
    const labels = [...element.querySelectorAll("dl dt")];
    const panelButton = element.querySelector('[data-testid="demo-panel"] button');
    return {
      headline: lines(headline),
      wrap: getComputedStyle(headline).textWrapStyle,
      labels: labels.map(label => ({
        text: label.textContent,
        lines: lines(label).length,
        whiteSpace: getComputedStyle(label).whiteSpace,
      })),
      rightShrink: getComputedStyle(element.querySelector("dl")).flexShrink,
      viewportWidth: document.documentElement.clientWidth,
      contentWidth: document.documentElement.scrollWidth,
      panelButton: panelButton ? { lines: lines(panelButton), whiteSpace: getComputedStyle(panelButton).whiteSpace } : null,
    };
  });
  expect(measurement.viewportWidth).toBe(width);
  expect(measurement.contentWidth).toBe(width);
  expect(measurement.wrap).toBe("balance");
  expect(measurement.headline.at(-1).length).toBeGreaterThan(1);
  expect(measurement.labels.every(label => label.lines === 1 && label.whiteSpace === "nowrap")).toBe(true);
  if (width >= 1024) expect(measurement.rightShrink).toBe("0");
  if (width >= 768 && width < 1024) expect(measurement.rightShrink).toBe("1");
  if (unlocked) {
    expect(measurement.headline).not.toContain("範");
    expect(measurement.panelButton).toEqual({ lines: ["示範面板"], whiteSpace: "nowrap" });
  }
  console.log(unlocked ? "banner-unlocked" : "banner", width, theme, timeMode, JSON.stringify(measurement));
  return measurement;
}

export async function captureServiceOrderScreens(browser, base, outDir, themes) {
  for (const viewport of viewports) {
    const { width } = viewport;
    for (const theme of themes) {
      const mobile = width === 390;
      const context = await browser.newContext({
        viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1, reducedMotion: "reduce",
      });
      try {
        await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
        const page = await context.newPage();
        await page.route("**/*", route => new URL(route.request().url()).origin === new URL(base).origin
          ? route.continue() : route.abort("blockedbyclient"));
        const save = async (name, options = {}) => {
          const file = path.join(outDir, `${name}-${width}-${theme}.png`);
          await (options.locator
            ? options.locator.screenshot({ path: file })
            : page.screenshot({ path: file, fullPage: options.fullPage ?? true }));
          console.log("saved", file);
        };
        await open(page, base, "/");
        const banner = page.getByTestId("prototype-banner");
        const lockedDefault = await measureBanner(banner, width, theme, "default");
        if (width !== 1279) await save("banner", { locator: banner });
        const activeTime = { name: "proto_now", value: "2026-10-11T10:30:00+08:00", url: base };
        await context.addCookies([activeTime]);
        await open(page, base, "/");
        await expect(page.getByTestId("banner-sim-time")).toHaveAttribute("data-default", "false");
        const lockedActive = await measureBanner(banner, width, theme, "active");

        await context.clearCookies({ name: "proto_now" });
        await context.addCookies([{ name: "proto_host", value: "unlocked", url: base }]);
        await open(page, base, "/");
        const unlockedDefault = await measureBanner(banner, width, theme, "default", true);
        await save("banner-unlocked", { locator: banner });
        await context.addCookies([activeTime]);
        await open(page, base, "/");
        await expect(page.getByTestId("banner-sim-time")).toHaveAttribute("data-default", "false");
        const unlockedActive = await measureBanner(banner, width, theme, "active", true);
        if (mobile) {
          expect(unlockedDefault.headline).toEqual(lockedDefault.headline);
          expect(unlockedActive.headline).toEqual(lockedActive.headline);
        }
        await context.clearCookies({ name: "proto_now" });
        await context.clearCookies({ name: "proto_host" });
        if (width === 1279) continue;

        await open(page, base, validQuote);
        await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
        await save("service-quote-valid");
        await open(page, base, expiredQuote);
        await expect(page.getByText("這個報價連結已失效，請重新洽詢。")).toBeVisible();
        await save("service-quote-expired");
        if (width === 1024) continue;

        await open(page, base, usedQuote);
        await expect(page.getByTestId("checkout-form")).toHaveCount(0);
        await save("service-quote-used");
        await open(page, base, "/services#how");
        await expect(page.getByTestId("service-steps-list").locator("li")).toHaveCount(4);
        await page.locator("#how").evaluate(element => {
          const header = document.querySelector("body > header");
          const top = (header?.getBoundingClientRect().height ?? 0) + 16;
          window.scrollBy(0, element.getBoundingClientRect().top - top);
        });
        await save("services-how", { fullPage: false });

        await context.addCookies([{ name: "proto_identity", value: "admin", url: base }]);
        await open(page, base, "/admin/quotes");
        await expect(page.getByRole("heading", { level: 1, name: "報價列表（示範）" })).toBeVisible();
        await save("admin-quotes");
        await open(page, base, "/admin/quotes/new");
        await expect(page.getByRole("heading", { level: 1, name: "建立報價（示範）" })).toBeVisible();
        await save("admin-quotes-new");

        await context.addCookies([{ name: "proto_identity", value: "m_wang", url: base }]);
        await open(page, base, validQuote);
        await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
        await page.getByTestId("buyer-phone").fill("0912345678");
        await page.getByTestId("terms-consent").check();
        await page.getByTestId("create-order").click();
        await expect(page).toHaveURL(/\/orders\//);
        await expect(page.getByTestId("account-number")).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        await save("service-order-pending");

        await open(page, base, approvedOrder);
        await expect(page.getByTestId("order-status")).toHaveAttribute("data-view", "approved");
        await save("service-order-approved");
      } finally {
        await context.close();
      }
    }
  }
}

export async function measureServiceNavigation(browser, base, themes) {
  for (const width of [1024, 1279]) {
    for (const theme of themes) {
      const context = await browser.newContext({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
      try {
        await context.addCookies([{ name: "proto_theme", value: theme, url: base }]);
        const page = await context.newPage();
        await open(page, base, "/services");
        const nav = page.getByRole("navigation", { name: "主要導覽", exact: true });
        const result = await nav.evaluate(element => {
          const links = [...element.querySelectorAll("a")];
          return {
            links: links.length,
            rows: new Set(links.map(link => Math.round(link.getBoundingClientRect().top))).size,
            headerWidth: element.closest("header").scrollWidth,
            documentWidth: document.documentElement.scrollWidth,
          };
        });
        expect(result).toEqual({ links: 7, rows: 1, headerWidth: width, documentWidth: width });
        console.log("navigation", width, theme, JSON.stringify(result));
      } finally {
        await context.close();
      }
    }
  }
}
