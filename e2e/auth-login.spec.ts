import { expect } from "@playwright/test";
import { authCopy, identityNames } from "../lib/copy";
import { ATA_COURSE_ID, setCookies, setIdentity } from "./helpers/session";
import { assertAuthAxe, assertHeaderFits, DEMO_PASSWORD, loginWith, openLatestVerifyMail, readCookie, SIGNUP_PASSWORD, signupAs, test } from "./helpers/auth";

const checkout = `/checkout/course/${ATA_COURSE_ID}`;

test("E-P2-02：未驗證不能登入、可重寄；只有 m_new 未驗證阻擋確認購買", async ({ page, context, baseURL }) => {
  const email = await signupAs(page);
  await page.goto("/login");
  await loginWith(page, email, SIGNUP_PASSWORD);
  await expect(page.getByTestId("login-unverified")).toContainText(authCopy.login.unverified);
  await expect(page.getByTestId("header-login")).toHaveCount(2);
  await expect(page.getByTestId("login-password")).toHaveValue("");
  expect(await readCookie(context, "proto_identity")).toBeNull();
  await page.getByTestId("resend-submit").click();
  await expect(page.getByTestId("resend-message")).toHaveText(authCopy.resend.message);
  await page.goto("/dev/mailbox");
  await expect(page.getByRole("button", { name: authCopy.mail.subject, exact: true })).toHaveCount(2);
  await context.clearCookies();
  await setIdentity(context, baseURL!, "m_new");
  await page.goto(checkout);
  await expect(page.getByTestId("checkout-unverified")).toContainText(authCopy.checkout.unverified);
  await expect(page.getByTestId("checkout-form")).toHaveCount(0);
  await setIdentity(context, baseURL!, "guest");
  await page.goto(checkout);
  await expect(page.getByTestId("checkout-form")).toBeVisible();
});

for (const [identity, email] of [
  ["m_wang", "wang.shufen@example.com"], ["m_chen", "chen.boyu@example.com"],
  ["m_chang", "chang.demo@example.com"], ["admin", "admin@example.com"],
] as const) {
  test(`E-P2-03：固定帳號 ${identity} 登入成功`, async ({ page, context }) => {
    await page.goto("/login");
    await loginWith(page, email, DEMO_PASSWORD);
    await expect(page).toHaveURL("/");
    expect(await readCookie(context, "proto_identity")).toBe(identity);
    await expect(page.getByTestId("account-menu")).toHaveCount(2);
    if (await page.getByTestId("header-menu-toggle").isVisible()) await page.getByTestId("header-menu-toggle").click();
    await expect(page.getByTestId("account-menu").filter({ visible: true }).getByRole("button")).toHaveText(identityNames[identity]);
    await expect(page.getByTestId("header-login")).toHaveCount(0);
  });
}

test("E-P2-03：錯密碼與不存在的 email 使用同一錯誤", async ({ page, context }) => {
  for (const email of ["wang.shufen@example.com", "nobody@example.com"]) {
    await page.goto("/login");
    await loginWith(page, email, "pw-B-123456");
    await expect(page.getByTestId("auth-errors")).toHaveText(authCopy.login.invalid);
    await expect(page.getByTestId("auth-errors")).toBeFocused();
    await expect(page.getByTestId("login-password")).toHaveValue("");
    await expect(page.getByTestId("login-email")).toHaveValue(email);
    expect(await readCookie(context, "proto_identity")).toBeNull();
  }
});

test("E-P2-03：next 回確認頁未建立訂單；外站 next 導回首頁", async ({ page, context }) => {
  await page.goto(`/login?next=${encodeURIComponent(checkout)}`);
  await loginWith(page, "wang.shufen@example.com", DEMO_PASSWORD);
  await expect(page).toHaveURL(checkout);
  await expect(page.getByTestId("checkout-form")).toBeVisible();
  expect(new URL(page.url()).pathname).not.toMatch(/\/orders\//);
  const orders = await page.evaluate(() => Object.keys(localStorage).filter(key => key.includes(":orders")).map(key => localStorage.getItem(key)));
  expect(orders).toEqual([]);
  await context.clearCookies();
  await page.goto("/login?next=https://evil.example");
  await loginWith(page, "wang.shufen@example.com", DEMO_PASSWORD);
  await expect(page).toHaveURL("/");
});

test("E-P2-07：深色訪客四頁與 m_wang／m_new 手機頁首收合展開不溢出", async ({ page, context, baseURL }) => {
  await setCookies(context, baseURL!, { proto_theme: "dark" });
  const mobile = page.viewportSize()!.width === 390;
  for (const path of ["/", "/courses/academic-teaching-agent", "/signup", "/login"]) {
    await page.goto(path);
    await assertHeaderFits(page);
    await expect(page.getByTestId("header-login")).toHaveCount(2);
    await expect(page.getByTestId("header-signup")).toHaveCount(2);
    if (mobile) { await page.getByTestId("header-menu-toggle").click(); await assertHeaderFits(page); }
    else await expect(page.getByTestId("header-menu-toggle")).toBeHidden();
    for (const name of ["login", "signup"]) await expect(page.getByTestId(`header-${name}`).filter({ visible: true })).toHaveCount(1);
  }
  await signupAs(page);
  for (const [identity, label] of [["m_wang", identityNames.m_wang], ["m_new", "測試用戶甲（示範）"]] as const) {
    await setIdentity(context, baseURL!, identity);
    await page.goto("/");
    await assertHeaderFits(page);
    await expect(page.getByTestId("account-menu")).toHaveCount(2);
    await expect(page.getByTestId("header-login")).toHaveCount(0);
    await expect(page.getByTestId("header-signup")).toHaveCount(0);
    await expect(page.getByTestId("account-menu").filter({ visible: true })).toHaveCount(mobile ? 0 : 1);
    if (mobile) { await page.getByTestId("header-menu-toggle").click(); await assertHeaderFits(page); }
    else await expect(page.getByTestId("header-menu-toggle")).toBeHidden();
    await expect(page.getByTestId("account-menu").filter({ visible: true })).toHaveCount(1);
    await expect(page.getByTestId("account-menu").filter({ visible: true })).toContainText(label);
  }
});

for (const theme of ["dark", "light"] as const) {
  test(`axe／G-12／G-05／G-06：${theme} 登入錯誤與未驗證狀態`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme });
    const email = await signupAs(page);
    await page.goto("/login");
    await assertAuthAxe(page);
    await loginWith(page, email, "pw-B-123456");
    await expect(page.getByTestId("auth-errors")).toBeFocused();
    await assertAuthAxe(page);
    await loginWith(page, email, SIGNUP_PASSWORD);
    await expect(page.getByTestId("login-unverified")).toBeVisible();
    await assertAuthAxe(page);
  });
}

test("E-P2-03：已驗證 m_new 可從獨立登入頁登入", async ({ page, context }) => {
  const email = await signupAs(page);
  await openLatestVerifyMail(page);
  await page.getByTestId("confirm-submit").click();
  await expect(page.getByTestId("confirm-branch-a")).toBeVisible();
  await page.goto("/login");
  await loginWith(page, email, SIGNUP_PASSWORD);
  await expect(page).toHaveURL("/");
  expect(await readCookie(context, "proto_identity")).toBe("m_new");
});
