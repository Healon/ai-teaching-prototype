// G-07：會員身分與訪客進 /admin 為 404；只有示範管理員可進。會員區未登入導 /login?next=。
import { expect, test } from "@playwright/test";
import { NON_ADMIN, setIdentity } from "./helpers/session";

for (const identity of NON_ADMIN) {
  test(`G-07：${identity} 進 /admin 為 404`, async ({ page, context, baseURL }) => {
    await setIdentity(context, baseURL!, identity);
    for (const path of ["/admin", "/admin/orders"]) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(404);
      await expect(page.getByTestId("not-found-title")).toBeVisible();
      await expect(page.getByTestId("admin-title")).toHaveCount(0);
    }
  });
}

test("G-07：示範管理員可進 /admin", async ({ page, context, baseURL }) => {
  await setIdentity(context, baseURL!, "admin");
  const res = await page.goto("/admin");
  expect(res?.status()).toBe(200);
  await expect(page.getByTestId("admin-title")).toBeVisible();
  await expect(page.getByTestId("banner-identity")).toHaveText("示範管理員");
});

test("requireMember：訪客進 /me 導向 /login?next=/me", async ({ page }) => {
  await page.goto("/me");
  await expect(page).toHaveURL(/\/login\?next=%2Fme$/);
  await expect(page.getByTestId("login-next")).toContainText("/me");
});

test("requireMember：會員可進 /me", async ({ page, context, baseURL }) => {
  await setIdentity(context, baseURL!, "m_chen");
  const res = await page.goto("/me");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("我的學習");
});
