import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { instructorModeLabels } from "../lib/copy";
import { bannerProblems, hasNoindexHeader } from "../e2e/helpers/guards";
import { COURSE_PAGES, SHELL_PAGES, setCookies } from "../e2e/helpers/session";

const paths = [...SHELL_PAGES, ...COURSE_PAGES];
const forbidden = (process.env.PROTO_FORBIDDEN_STRINGS ?? "").split(",").map((s) => s.trim()).filter(Boolean);

// 僅傳至目標來源。API 不用 Playwright request，避免錯誤記錄包含保護標頭。
function protectionHeaders(): Record<string, string> {
  const bypass = process.env.PROTO_SMOKE_BYPASS;
  return bypass ? { "x-vercel-protection-bypass": bypass, "x-vercel-set-bypass-cookie": "true" } : {};
}
async function request(baseURL: string, path: string, init: RequestInit = {}) {
  try {
    const url = new URL(path, baseURL);
    const headers = new Headers(init.headers);
    for (const [name, value] of Object.entries(protectionHeaders())) headers.set(name, value);
    const options = {
      ...init,
      headers,
      redirect: "manual" as const,
      signal: AbortSignal.timeout(30_000),
    };
    const response = await fetch(url, options);
    // 只跟隨 Vercel 設定 bypass cookie 的 307；保留應用程式的 303 等原始狀態。
    const cookies = response.headers.getSetCookie()
      .map((cookie) => cookie.split(";", 1)[0])
      .filter((cookie) => {
        if (cookie === undefined) throw new Error("冒煙回應缺少 cookie");
        return cookie.startsWith("_vercel_jwt=");
      });
    if (process.env.PROTO_SMOKE_BYPASS && response.status === 307 && cookies.length) {
      const location = response.headers.get("location");
      if (!location) throw new Error();
      const target = new URL(location, url);
      if (target.origin !== url.origin) throw new Error();
      headers.delete("x-vercel-set-bypass-cookie");
      headers.set("cookie", [headers.get("cookie"), ...cookies].filter(Boolean).join("; "));
      await response.body?.cancel();
      // 307 保留 method 與 body；憑證與 cookie 僅送往同來源。
      return await fetch(target, { ...options, headers });
    }
    return response;
  } catch {
    throw new Error("冒煙 API 請求失敗（細節省略以保護憑證）");
  }
}
function checkAnonymous(text: string) {
  const hits = forbidden.flatMap((s, i) => text.includes(s) ? [i] : []);
  expect(hits, "G-12 命中序號").toEqual([]);
}

test.beforeEach(async ({ context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (["data:", "blob:", "about:"].includes(url.protocol)) return route.continue();
    if (url.origin !== origin) {
      await route.abort("blockedbyclient");
      throw new Error("G-05 偵測到其他來源請求（不輸出網址）");
    }
    try {
      await route.continue({ headers: { ...route.request().headers(), ...protectionHeaders() } });
    } catch {
      throw new Error("冒煙瀏覽器請求失敗（細節省略以保護憑證）");
    }
  });
  await context.routeWebSocket("**/*", (socket) => {
    const url = new URL(socket.url());
    url.protocol = url.protocol === "wss:" ? "https:" : "http:";
    if (url.origin !== origin) {
      socket.close();
      throw new Error("G-05 偵測到其他來源 WebSocket");
    }
    socket.connectToServer();
  });
});

for (const theme of ["dark", "light"] as const) {
  test(`頁面冒煙、G-05／06／08／11／12：${theme}`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme });
    if (!forbidden.length) console.log("G-12 未提供禁用字串，只做結構檢查");
    for (const path of paths) {
      const response = await page.goto(path, { waitUntil: "networkidle" });
      expect(response?.status(), "頁面狀態").toBe(path === "/this-page-does-not-exist" ? 404 : 200);
      expect(hasNoindexHeader(response?.headers() ?? {}), "G-06").toBe(true);
      const banner = page.getByTestId("prototype-banner");
      await expect(banner).toBeVisible();
      expect(bannerProblems(await banner.innerText(), { simTimeDefault: true })).toEqual([]);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id), "G-11").toEqual([]);
      if (forbidden.length) {
        checkAnonymous(await (await request(baseURL!, path)).text());
        checkAnonymous(await (await request(baseURL!, path, { headers: { RSC: "1" } })).text());
        checkAnonymous(await page.evaluate(() => [
          document.title, document.body.innerText,
          ...[...document.querySelectorAll("[alt]")].map((e) => e.getAttribute("alt") ?? ""),
          ...[...document.querySelectorAll("meta[content]")].map((e) => e.getAttribute("content") ?? ""),
        ].join("\n")));
      }
    }
    await page.goto("/");
    await expect(page.getByTestId("instructor-mode")).toHaveText(instructorModeLabels.anonymous);
    await expect(page.getByTestId("instructor-names")).toContainText("講師 A");
    await expect(page.getByTestId("instructor-names")).toContainText("講師 B");
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme === "dark" ? "light" : "dark");
    await page.goto("/courses/academic-teaching-agent", { waitUntil: "networkidle" });
    const video = page.locator("video");
    await expect(video).toBeVisible();
    await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThanOrEqual(1);
  });
}

test("robots 全擋", async ({ baseURL }) => {
  const response = await request(baseURL!, "/robots.txt");
  expect(response.status).toBe(200);
  expect(/Disallow:\s*\//.test(await response.text())).toBe(true);
});

test("鎖定：無 cookie 不顯示面板或入口", async ({ page }) => {
  for (const path of ["/", "/dev"]) {
    await page.goto(path);
    await expect(page.getByTestId("demo-panel")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "示範面板", exact: true })).toHaveCount(0);
  }
});

test("鎖定：無 cookie 身分切換回 403", async ({ baseURL }) => {
  const response = await request(baseURL!, "/dev/identity", { method: "POST", body: new URLSearchParams({ identity: "guest" }) });
  expect(response.status).toBe(403);
});

test("鎖定：錯誤解鎖回 303 且不設主持人 cookie", async ({ baseURL }) => {
  const response = await request(baseURL!, "/dev/host/unlock", { method: "POST", body: new URLSearchParams({ code: "FAKE_INVALID_SMOKE_CODE" }) });
  expect(response.status).toBe(303);
  expect(response.headers.get("location")).toBe("/dev/host?error=1");
  expect((response.headers.get("set-cookie") ?? "").includes("proto_host=")).toBe(false);
});

test("鎖定：無 cookie admin 回 404", async ({ baseURL }) => {
  expect((await request(baseURL!, "/admin")).status).toBe(404);
});
