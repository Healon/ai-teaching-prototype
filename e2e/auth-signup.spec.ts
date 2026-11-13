import { expect } from "@playwright/test";
import { authCopy, mailboxCopy } from "../lib/copy";
import { setCookies } from "./helpers/session";
import { assertAuthAxe, clickHeaderAuth, fillSignup, loginWith, openLatestVerifyMail, readCookie, SIGNUP_PASSWORD, signupAs, signupEmail, test } from "./helpers/auth";

const course = "/courses/academic-teaching-agent";

test("E-P2-01：註冊錯誤摘要聚焦、欄位保留與密碼顯示狀態", async ({ page }) => {
  await page.goto("/signup");
  await expect(page.getByTestId("signup-form")).toHaveAttribute("data-ready", "true");
  await page.getByTestId("signup-submit").click();
  const errors = page.getByTestId("auth-errors");
  await expect(errors).toBeFocused();
  await expect(errors.getByRole("link")).toHaveText([authCopy.errors.nameRequired, authCopy.errors.emailRequired, authCopy.errors.passwordTooShort]);
  await errors.getByRole("link").first().click();
  await expect(page.getByTestId("signup-name")).toBeFocused();
  await fillSignup(page, { name: "測試用戶甲", email: "tester@gmail.com", password: "1234567" });
  await page.getByTestId("signup-submit").click();
  await expect(errors).toBeFocused();
  await expect(errors.getByRole("link")).toHaveText([authCopy.errors.emailDemoOnly, authCopy.errors.passwordTooShort]);
  await expect(page.getByTestId("signup-name")).toHaveValue("測試用戶甲");
  await expect(page.getByTestId("signup-email")).toHaveValue("tester@gmail.com");
  await expect(page.getByTestId("signup-password")).toHaveValue("1234567");
  await page.getByTestId("signup-password-toggle").click();
  await expect(page.getByTestId("signup-password-toggle")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("signup-password")).toHaveAttribute("type", "text");
  await page.getByTestId("signup-password-toggle").click();
  await expect(page.getByTestId("signup-password")).toHaveAttribute("type", "password");
});

test("E-P2-01：分支 A、GET 不驗證、錯誤密碼後以註冊密碼回原課程", async ({ page, context }) => {
  const email = signupEmail();
  await page.goto(course);
  await clickHeaderAuth(page, "signup");
  await fillSignup(page, { name: "測試用戶甲", email, password: SIGNUP_PASSWORD });
  await page.getByTestId("signup-submit").click();
  await expect(page.getByTestId("check-email-address")).toHaveText(email);
  const cookie = (await context.cookies()).find(c => c.name === "proto_signup")!;
  expect(cookie).toMatchObject({ httpOnly: true, sameSite: "Lax", path: "/" });
  const raw = cookie.value;
  const account = JSON.parse(Buffer.from(raw, "base64url").toString());
  expect(account.verifiedAt).toBeNull();
  expect(account.pwHash).not.toContain(SIGNUP_PASSWORD);
  await page.goto("/dev/mailbox");
  await expect(page.getByRole("button", { name: authCopy.mail.subject, exact: true })).toHaveCount(1);
  const confirm = await openLatestVerifyMail(page);
  expect(await readCookie(context, "proto_signup")).toBe(raw);
  await expect(page.locator("main button")).toHaveText([authCopy.confirm.submit]);
  const get = await context.request.get(confirm);
  expect(get.headers()["set-cookie"]).toBeUndefined();
  await page.goto("/login");
  await loginWith(page, email, SIGNUP_PASSWORD);
  await expect(page.getByTestId("login-unverified")).toContainText(authCopy.login.unverified);
  expect(await readCookie(context, "proto_identity")).toBeNull();
  await page.goto(confirm);
  await page.getByTestId("confirm-submit").click();
  await expect(page.getByTestId("confirm-branch-a")).toContainText(authCopy.confirm.branchA);
  await expect(page.getByTestId("confirm-s6-note")).toContainText(authCopy.confirm.branchLabelA);
  await expect(page.getByTestId("login-email")).toHaveValue(email);
  await expect(page.getByTestId("login-next")).toHaveValue(course);
  await loginWith(page, email, "pw-B-123456");
  await expect(page.getByTestId("auth-errors")).toHaveText(authCopy.login.invalid);
  await expect(page.getByTestId("auth-errors")).toBeFocused();
  await expect(page.getByTestId("login-password")).toHaveValue("");
  await expect(page.getByTestId("login-email")).toHaveValue(email);
  expect(await readCookie(context, "proto_identity")).toBeNull();
  await loginWith(page, email, SIGNUP_PASSWORD);
  await expect(page).toHaveURL(course);
  expect(await readCookie(context, "proto_identity")).toBe("m_new");
  await expect(page.getByTestId("account-menu")).toHaveCount(2);
  if (await page.getByTestId("header-menu-toggle").isVisible()) await page.getByTestId("header-menu-toggle").click();
  await expect(page.getByTestId("account-menu").filter({ visible: true })).toContainText("測試用戶甲（示範）");
});

test("E-P2-01：分支 B 驗證即登入並標示目前分支", async ({ page, context, baseURL }) => {
  await setCookies(context, baseURL!, { proto_verify_branch: "b" });
  await signupAs(page);
  await openLatestVerifyMail(page);
  await page.getByTestId("confirm-submit").click();
  await expect(page.getByTestId("confirm-branch-b")).toContainText(authCopy.confirm.branchB);
  await expect(page.getByTestId("confirm-s6-note")).toContainText(authCopy.confirm.branchLabelB);
  await expect(page.getByTestId("account-menu")).toHaveCount(2);
  expect(await readCookie(context, "proto_identity")).toBe("m_new");
});

test("E-P2-05：24 小時、統一重寄訊息、按鈕停用與改信箱回填", async ({ page }) => {
  const email = await signupAs(page);
  await expect(page.locator("main")).toContainText(authCopy.checkEmail.validity);
  await page.getByTestId("resend-submit").click();
  await expect(page.getByTestId("resend-submit")).toHaveText(authCopy.resend.done);
  await expect(page.getByTestId("resend-submit")).toBeDisabled();
  await expect(page.getByTestId("resend-message")).toHaveText(authCopy.resend.message);
  await expect(page.locator("main")).not.toContainText(/剩餘|\d+\s*秒/);
  await page.getByTestId("check-email-change").click();
  await expect(page.getByTestId("signup-name")).toHaveValue("測試用戶甲");
  await expect(page.getByTestId("signup-email")).toHaveValue(email);
  await expect(page.getByTestId("signup-password")).toHaveValue("");
});

test("E-P2-05：固定身分註冊同樣請收信、收件匣沒有驗證信", async ({ page }) => {
  await signupAs(page, { email: "wang.shufen@example.com" });
  await expect(page.getByTestId("check-email-address")).toHaveText("wang.shufen@example.com");
  await page.goto("/dev/mailbox");
  await expect(page.getByTestId("mock-mailbox")).toHaveAttribute("data-ready", "true");
  await expect(page.getByRole("button", { name: authCopy.mail.subject, exact: true })).toHaveCount(0);
  await expect(page.getByTestId("mock-mailbox")).toContainText(mailboxCopy.empty);
});

test("E-P2-06：寄出後 24 小時又 1 分失效", async ({ page, context, baseURL }) => {
  await signupAs(page);
  await setCookies(context, baseURL!, { proto_now: "2026-10-11T21:31:00+08:00" });
  await openLatestVerifyMail(page);
  await page.getByTestId("confirm-submit").click();
  await expect(page).toHaveURL("/auth/link-expired");
  await expect(page.locator("main")).toContainText(authCopy.expired.lead);
});

test("E-P2-06：用過的連結失效", async ({ page }) => {
  await signupAs(page);
  const confirm = await openLatestVerifyMail(page);
  await page.getByTestId("confirm-submit").click();
  await expect(page.getByTestId("confirm-branch-a")).toBeVisible();
  await page.goto(confirm);
  await page.getByTestId("confirm-submit").click();
  await expect(page).toHaveURL("/auth/link-expired");
});

test("E-P2-06：重寄後舊信連結失效、失效頁三種 email 回應完全相同", async ({ page }) => {
  const email = await signupAs(page);
  await page.getByTestId("resend-submit").click();
  await expect(page.getByTestId("resend-message")).toBeVisible();
  await page.goto("/dev/mailbox");
  await expect(page.getByRole("button", { name: authCopy.mail.subject, exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: authCopy.mail.subject, exact: true }).nth(1).click();
  await page.getByTestId("mail-content").getByRole("link", { name: authCopy.mail.cta, exact: true }).click();
  await page.getByTestId("confirm-submit").click();
  await expect(page).toHaveURL("/auth/link-expired");
  const texts: string[] = [];
  for (const address of ["wang.shufen@example.com", "nobody@example.com", email]) {
    await page.goto("/auth/link-expired");
    await page.getByTestId("resend-email").fill(address);
    await page.getByTestId("resend-submit").click();
    await expect(page.getByTestId("resend-message")).toHaveText(authCopy.resend.message);
    texts.push(await page.locator("main").innerText());
  }
  expect(texts[1]).toBe(texts[0]);
  expect(texts[2]).toBe(texts[0]);
});

for (const theme of ["dark", "light"] as const) {
  test(`axe／G-12／G-05／G-06：${theme} 註冊錯誤、請收信、失效頁`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme });
    await page.goto("/signup");
    await assertAuthAxe(page);
    await page.getByTestId("signup-submit").click();
    await expect(page.getByTestId("auth-errors")).toBeFocused();
    await assertAuthAxe(page);
    await signupAs(page);
    await assertAuthAxe(page);
    await page.goto("/auth/link-expired");
    await assertAuthAxe(page);
    await page.getByTestId("resend-submit").click();
    await expect(page.getByTestId("auth-errors")).toBeFocused();
    await assertAuthAxe(page);
  });
  test(`axe／G-12／G-05／G-06：${theme} 驗證落地與 A／B 結果`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme });
    await signupAs(page);
    await openLatestVerifyMail(page);
    await assertAuthAxe(page);
    await page.getByTestId("confirm-submit").click();
    await expect(page.getByTestId("confirm-branch-a")).toBeVisible();
    await assertAuthAxe(page);
    await setCookies(context, baseURL!, { proto_verify_branch: "b" });
    await signupAs(page);
    await openLatestVerifyMail(page);
    await page.getByTestId("confirm-submit").click();
    await expect(page.getByTestId("confirm-branch-b")).toBeVisible();
    await assertAuthAxe(page);
  });
}
