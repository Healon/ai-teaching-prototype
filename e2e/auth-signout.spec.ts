import { expect } from "@playwright/test";
import { authCopy } from "../lib/copy";
import { setCookies } from "./helpers/session";
import { DEMO_PASSWORD, loginWith, openAccountMenu, readCookie, signupAs, test } from "./helpers/auth";

for (const entry of ["header", "me"] as const) {
  test(`E-P2-04：${entry} 登出清兩種草稿、保留帳號與其他 cookie／資料`, async ({ page, context, baseURL }) => {
    await signupAs(page);
    const signup = await readCookie(context, "proto_signup");
    await setCookies(context, baseURL!, { proto_theme: "dark", proto_now: "2026-10-10T21:30:00+08:00", proto_host: "unlocked" });
    await page.goto("/login");
    await loginWith(page, "wang.shufen@example.com", DEMO_PASSWORD);
    await expect(page).toHaveURL("/");
    await expect(page.getByTestId("account-menu")).toHaveCount(2);
    if (entry === "me") await page.goto("/me");
    await page.evaluate(() => {
      localStorage.setItem("proto:v1:m_wang:draft:test", "draft");
      sessionStorage.setItem("proto:v1:checkout-phone:/checkout/course/x", "phone");
      for (const key of ["proto:v1:prefs:theme", "proto:v1:m_wang:orders", "proto:v1:m_wang:progress", "proto:v1:m_wang:mails", "proto:v1:m_wang:meta:seeded"]) localStorage.setItem(key, "keep");
    });
    if (entry === "header") {
      await openAccountMenu(page);
      await page.getByRole("menuitem", { name: authCopy.signout.button, exact: true }).click();
    } else await page.locator("main").getByRole("button", { name: authCopy.signout.button, exact: true }).click();
    await expect(page).toHaveURL("/?signedOut=1");
    await expect(page.getByTestId("signed-out-notice")).toContainText(authCopy.signout.done);
    const storage = await page.evaluate(() => ({ draft: localStorage.getItem("proto:v1:m_wang:draft:test"), phone: sessionStorage.getItem("proto:v1:checkout-phone:/checkout/course/x"), kept: ["proto:v1:prefs:theme", "proto:v1:m_wang:orders", "proto:v1:m_wang:progress", "proto:v1:m_wang:mails", "proto:v1:m_wang:meta:seeded"].map(key => localStorage.getItem(key)) }));
    expect(storage).toEqual({ draft: null, phone: null, kept: ["keep", "keep", "keep", "keep", "keep"] });
    expect(await readCookie(context, "proto_identity")).toBeNull();
    expect(await readCookie(context, "proto_signup")).toBe(signup);
    expect(await readCookie(context, "proto_theme")).toBe("dark");
    expect(await readCookie(context, "proto_now")).toBe("2026-10-10T21:30:00+08:00");
    expect(await readCookie(context, "proto_host")).toBe("unlocked");
    await page.goto("/me");
    await expect(page).toHaveURL("/login?next=%2Fme");
    expect((await context.request.get("/auth/signout", { maxRedirects: 0 })).status()).toBe(405);
  });
}
