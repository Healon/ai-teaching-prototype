// G-05：攔截所有請求，非本機來源即失敗（字體已自我託管）。另含一個自我檢查：故意發出對外請求，必須被偵測到。
import { expect, test, type Page } from "@playwright/test";
import { isExternalRequest } from "./helpers/guards";
import { COMPANY_PAGES, COURSE_PAGES, setIdentity, SHELL_PAGES } from "./helpers/session";

async function recordExternal(page: Page): Promise<string[]> {
  const external: string[] = [];
  await page.route("**/*", (route) => {
    const url = route.request().url();
    if (isExternalRequest(url)) {
      external.push(url);
      return route.abort("blockedbyclient");
    }
    return route.continue();
  });
  page.on("websocket", (ws) => {
    if (isExternalRequest(ws.url())) external.push(ws.url());
  });
  return external;
}

test("G-05：殼頁與互動不產生任何對外請求", async ({ page, context, baseURL }) => {
  const external = await recordExternal(page);
  for (const path of [...SHELL_PAGES, ...COURSE_PAGES, ...COMPANY_PAGES]) {
    await page.goto(path, { waitUntil: "networkidle" });
  }
  await page.goto("/courses/academic-teaching-agent", { waitUntil: "networkidle" });
  const video = page.locator("video");
  await video.evaluate((el: HTMLVideoElement) => el.play());
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0);
  await video.evaluate((el: HTMLVideoElement) => el.pause());
  await page.goto("/dev/shell", { waitUntil: "networkidle" });
  await page.getByTestId("theme-toggle").click();
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("link", { name: "看元件樣式" }).click();
  await setIdentity(context, baseURL!, "admin");
  await page.goto("/admin", { waitUntil: "networkidle" });
  expect(external).toEqual([]);
});

test("G-05 自我檢查：故意發出的對外請求會被偵測（故意失敗的輸入）", async ({ page }) => {
  const external = await recordExternal(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => fetch("https://example.invalid/probe").catch(() => null));
  await expect.poll(() => external.length).toBeGreaterThan(0);
  expect(external[0]).toContain("example.invalid");
});
