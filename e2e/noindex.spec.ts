// G-06：所有回應 X-Robots-Tag: noindex, nofollow；<meta name="robots">；robots.txt 全擋。
import { expect, test } from "@playwright/test";
import { hasNoindexHeader } from "./helpers/guards";
import { COURSE_PAGES, SHELL_PAGES } from "./helpers/session";

test("G-06：每個回應都有 noindex 標頭（含 404、robots.txt、/admin 404）", async ({ request }) => {
  for (const path of [...SHELL_PAGES, ...COURSE_PAGES, "/robots.txt", "/admin"]) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(hasNoindexHeader(res.headers()), path).toBe(true);
  }
});

test("G-06：頁面 meta robots 為 noindex, nofollow", async ({ page }) => {
  await page.goto("/");
  const content = await page.locator('meta[name="robots"]').getAttribute("content");
  expect(content).toMatch(/noindex/);
  expect(content).toMatch(/nofollow/);
});

test("G-06：robots.txt 全擋", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();
  expect(text).toMatch(/User-Agent: \*/i);
  expect(text).toMatch(/Disallow: \/\s*$/m);
});
