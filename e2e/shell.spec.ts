// PM0 殼頁：可載入、深色預設、淺色切換並持久、色帶（G-08）、text-xs 15px、Hero 焦點環。
import { expect, test } from "@playwright/test";
import { prototypeBanner } from "../lib/copy";
import { bannerProblems } from "./helpers/guards";
import { COMPANY_PAGES, COURSE_PAGES, setCookies, SHELL_PAGES } from "./helpers/session";

test("首頁殼頁可載入（200、lang、標題）", async ({ page }) => {
  const res = await page.goto("/dev/shell");
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hant-TW");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("設計系統與守門骨架");
  await expect(page.getByRole("button", { name: "主要按鈕" })).toBeVisible();
  await expect(page).toHaveTitle(/原型/);
});

test("深色為預設（未設定 cookie）", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(0, 0, 0)");
  await expect(page.getByTestId("theme-toggle")).toHaveAttribute("aria-pressed", "false");
});

test("切淺色後 data-theme=light，cookie＋本機保存，重新整理仍為淺色", async ({ page, context }) => {
  await page.goto("/");
  const toggle = page.getByTestId("theme-toggle");
  await expect(toggle).toHaveAccessibleName("淺色模式");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(245, 245, 247)");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === "proto_theme")?.value).toBe("light");
  expect(await page.evaluate(() => window.localStorage.getItem("proto:v1:prefs:theme"))).toBe('"light"');

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByTestId("theme-toggle")).toHaveAttribute("aria-pressed", "true");

  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("避免首屏閃爍：伺服端 HTML 依 cookie 直接輸出 data-theme", async ({ request }) => {
  const html = await (await request.get("/", { headers: { cookie: "proto_theme=light" } })).text();
  expect(html).toMatch(/<html[^>]*data-theme="light"/);
  const dark = await (await request.get("/")).text();
  expect(dark).toMatch(/<html[^>]*data-theme="dark"/);
});

test("cookie 遺失但本機有偏好時，以本機偏好補回", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => window.localStorage.setItem("proto:v1:prefs:theme", '"light"'));
  await context.clearCookies();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByTestId("theme-toggle")).toHaveAttribute("aria-pressed", "true");
  expect((await context.cookies()).find((c) => c.name === "proto_theme")?.value).toBe("light");
});

test("G-08：每頁都有原型色帶與模擬時間標示（預設時間）", async ({ page }) => {
  for (const path of [...SHELL_PAGES, ...COURSE_PAGES, ...COMPANY_PAGES]) {
    await page.goto(path);
    const banner = page.getByTestId("prototype-banner");
    await expect(banner, path).toBeVisible();
    expect(bannerProblems(await banner.innerText(), { simTimeDefault: true }), path).toEqual([]);
    await expect(banner.getByTestId("banner-sim-time")).toHaveAttribute("data-default", "true");
    await expect(banner).toContainText("2026/10/10（六）21:30");
  }
});

test("G-08：模擬時間非預設時固定顯示「目前為模擬時間：…」", async ({ page, context, baseURL }) => {
  await setCookies(context, baseURL!, { proto_now: encodeURIComponent("2026-10-16T23:59:59+08:00") });
  await page.goto("/");
  const banner = page.getByTestId("prototype-banner");
  expect(bannerProblems(await banner.innerText(), { simTimeDefault: false })).toEqual([]);
  await expect(banner).toContainText(`${prototypeBanner.simTimeActivePrefix}2026/10/16（五）23:59`);
});

test("text-xs 編譯後為 15px（實際頁面 computed style）", async ({ page }) => {
  await page.goto("/dev/shell");
  const size = await page.getByTestId("type-text-xs").evaluate((el) => getComputedStyle(el).fontSize);
  expect(size).toBe("15px");
  expect(await page.getByTestId("type-text-base").evaluate((el) => getComputedStyle(el).fontSize)).toBe("18px");
});

test("字體自我託管：Noto Sans TC 400／700 與 Poppins 載入", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const families = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family}|${f.weight}`),
  );
  expect(families.some((f) => f.startsWith('"Noto Sans TC"|400') || f.startsWith("Noto Sans TC|400"))).toBe(true);
  expect(families.some((f) => /Noto Sans TC"?\|700/.test(f))).toBe(true);
  // 不使用 500 字重
  expect(families.some((f) => f.endsWith("|500"))).toBe(false);
});

test("淺色主題下 Hero 內焦點環為琥珀色（固定深色區覆寫）", async ({ page, context, baseURL }) => {
  await setCookies(context, baseURL!, { proto_theme: "light" });
  await page.goto("/dev/shell");
  const hero = page.getByTestId("hero");
  const link = hero.getByRole("link").first();
  // 以鍵盤移入焦點（:focus-visible）：先點 Hero 標題前的說明文字，再按 Tab
  await hero.locator("p").first().click();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect.poll(() => link.evaluate((el) => getComputedStyle(el).outlineColor)).toBe("rgb(255, 200, 87)");
  expect(await link.evaluate((el) => getComputedStyle(el).outlineOffset)).toBe("2px");
});
