import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type BrowserContext, type Page } from "@playwright/test";
import { findForbidden, loadForbiddenStrings, NO_STRINGS_MESSAGE } from "../../ci/anonymity.mjs";
import { companyContent } from "../../fixtures/company";
import { authCopy } from "../../lib/copy";
import { hasNoindexHeader, isExternalRequest } from "./guards";

export const DEMO_PASSWORD = "demo-pass-2026";
export const SIGNUP_PASSWORD = "pw-A-123456";
export const signupEmail = () => `tester+${crypto.randomUUID()}@example.com`;

// 每案先清 cookie／storage；全流程攔截並阻止外部請求。
export const test = base.extend<{ authSession: void }>({
  authSession: [async ({ page, context }, use) => {
    await context.clearCookies();
    const external: string[] = [];
    await page.route("**/*", route => {
      const url = route.request().url();
      if (isExternalRequest(url)) { external.push(url); return route.abort("blockedbyclient"); }
      return route.continue();
    });
    page.on("websocket", ws => { if (isExternalRequest(ws.url())) external.push(ws.url()); });
    await page.goto("/");
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await use();
    expect(external, "auth 流程無外部網路").toEqual([]);
  }, { auto: true }],
});

export async function signupAs(page: Page, { name = "測試用戶甲", email = signupEmail(), password = SIGNUP_PASSWORD, next }: { name?: string; email?: string; password?: string; next?: string } = {}) {
  await page.goto(next ? `/signup?next=${encodeURIComponent(next)}` : "/signup");
  await fillSignup(page, { name, email, password });
  await page.getByTestId("signup-submit").click();
  await expect(page).toHaveURL(/\/signup\/check-email$/);
  return email;
}

export async function fillSignup(page: Page, values: { name: string; email: string; password: string }) {
  await expect(page.getByTestId("signup-form")).toHaveAttribute("data-ready", "true");
  await page.getByTestId("signup-name").fill(values.name);
  await page.getByTestId("signup-email").fill(values.email);
  await page.getByTestId("signup-password").fill(values.password);
}

export async function openLatestVerifyMail(page: Page) {
  await page.goto("/dev/mailbox");
  await expect(page.getByTestId("mock-mailbox")).toHaveAttribute("data-ready", "true");
  await page.getByRole("button", { name: authCopy.mail.subject, exact: true }).first().click();
  await expect(page.getByTestId("mail-content")).toContainText(authCopy.mail.validity);
  await expect(page.getByTestId("mail-content").getByText("寄件人：示範課程網", { exact: true })).toBeVisible();
  await expect(page.getByTestId("mail-content").locator("footer")).toHaveText(`聯絡信箱：${companyContent.contactEmail}`);
  await page.getByTestId("mail-content").getByRole("link", { name: authCopy.mail.cta, exact: true }).click();
  await expect(page).toHaveURL(/\/auth\/confirm\?token=/);
  return page.url();
}

export async function readCookie(context: BrowserContext, name: string) {
  return (await context.cookies()).find(cookie => cookie.name === name)?.value ?? null;
}

export async function clickHeaderAuth(page: Page, which: "login" | "signup") {
  if (await page.getByTestId("header-menu-toggle").isVisible()) await page.getByTestId("header-menu-toggle").click();
  await page.getByTestId(`header-${which}`).filter({ visible: true }).click();
}

export async function openAccountMenu(page: Page) {
  if (await page.getByTestId("header-menu-toggle").isVisible()) await page.getByTestId("header-menu-toggle").click();
  await page.getByTestId("account-menu").filter({ visible: true }).getByRole("button").click();
}

export async function loginWith(page: Page, email: string, password: string) {
  await page.getByTestId("login-email").fill(email);
  await page.getByTestId("login-password").fill(password);
  await page.getByTestId("login-submit").click();
}

export async function assertAuthAxe(page: Page) {
  await expect(page).toHaveTitle(new RegExp(`${companyContent.shortName}（原型）$`));
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.filter(v => v.impact === "serious" || v.impact === "critical").map(v => `${v.id}: ${v.nodes.map(n => n.target.join(" ")).join(", ")}`), page.url()).toEqual([]);
  const strings = loadForbiddenStrings(process.env, process.cwd());
  const mode = process.env.PROTO_INSTRUCTOR_MODE === "owner" ? "owner" : "anonymous";
  if (mode === "anonymous" && strings.length === 0) test.info().annotations.push({ type: "G-12", description: NO_STRINGS_MESSAGE });
  const requestHeaders: Record<string, string>[] = [{}, { RSC: "1" }];
  for (const headers of requestHeaders) {
    const response = await page.context().request.get(page.url(), { headers });
    expect(hasNoindexHeader(response.headers())).toBe(true);
    if (mode === "anonymous" && strings.length) expect(findForbidden(await response.text(), strings)).toEqual([]);
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*nofollow/);
  if (mode === "anonymous" && strings.length) {
    const dom = await page.evaluate(() => [document.title, document.body.innerText, ...Array.from(document.querySelectorAll("[alt]"), e => e.getAttribute("alt")), ...Array.from(document.querySelectorAll("meta[content]"), e => e.getAttribute("content"))].join("\n"));
    expect(findForbidden(dom, strings)).toEqual([]);
  }
}

export async function assertHeaderFits(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  const size = await page.evaluate(() => ({ header: document.querySelector("header")!.scrollWidth, document: document.documentElement.scrollWidth, width: document.documentElement.clientWidth }));
  expect(size.header, JSON.stringify(size)).toBeLessThanOrEqual(size.width);
  expect(size.document, JSON.stringify(size)).toBeLessThanOrEqual(size.width);
}
