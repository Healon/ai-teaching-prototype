import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { companyContent } from "../fixtures/company";
import { demoPaymentInfo } from "../fixtures/seed/payment-info";
import { seedMembers } from "../fixtures/seed/members";
import { seedServiceQuotes } from "../fixtures/seed/service-quotes";
import { checkoutCopy, demoPanelCopy } from "../lib/copy";
import { companyDraftLabel, servicesCopy } from "../lib/copy/company";
import { serviceOrderCopy as copy, serviceQuoteAdminCopy as admin } from "../lib/copy/service-order";
import { formatNtd } from "../lib/format";
import { submitByKeyboard, uploadPng } from "./helpers/report";
import { ATA_COURSE_ID, NON_ADMIN, SERVICE_QUOTE_PATH, setCookies, setIdentity } from "./helpers/session";

const valid = seedServiceQuotes[0]!;
const member = seedMembers.find(row => row.email === valid.buyerEmail)!;
const stats = companyContent.services.stats;
const noPurchase = /購買|加入購物車/;

async function fillCheckout(page: Page) {
  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  await page.getByTestId("buyer-phone").fill("0912345678");
  await page.getByTestId("terms-consent").check();
}

test("確認報價、建立訂單、回報轉帳、核款並收到已確認上課信", async ({ page, context, baseURL }) => {
  await setCookies(context, baseURL!, { proto_host: "unlocked", proto_identity: "guest" });
  const checkout = await page.goto(SERVICE_QUOTE_PATH);
  expect(checkout?.status()).toBe(200);
  await expect(page.getByTestId("checkout-title")).toHaveText(copy.service(stats.title));
  await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
  await expect(page.getByTestId("checkout-steps").locator('[aria-current="step"]')).toContainText(copy.steps[2].title);
  await expect(page.getByTestId("checkout-refund")).toHaveText(checkoutCopy.refundNote);
  await expect(page.getByRole("main")).not.toContainText(noPurchase);
  await fillCheckout(page);
  await page.getByRole("button", { name: copy.submit }).click();

  await expect(page).toHaveURL(/\/orders\/[2-9A-HJKMNP-TV-Z]{6}$/);
  const orderPath = new URL(page.url()).pathname;
  const orderCode = orderPath.split("/").at(-1);
  await setIdentity(context, baseURL!, "m_wang");
  await page.reload();
  await expect(page.getByTestId("order-live")).toHaveAttribute("data-ready", "true");
  await expect(page.getByTestId("copy-account")).toHaveAttribute("data-copy-value", demoPaymentInfo.accountNumber);
  await expect(page.getByTestId("order-product")).toHaveText(`${copy.service(stats.title)}｜${copy.amount(formatNtd(valid.amount))}`);
  await expect(page.getByRole("main")).toContainText(valid.scheduleNote);
  await expect(page.getByRole("main")).not.toContainText(noPurchase);
  await expect(page.getByRole("main").getByRole("link", { name: servicesCopy.how })).toHaveAttribute("href", "/services#how");
  await expect(page.getByRole("list", { name: copy.progressLabel }).locator('[aria-current="step"]')).toContainText(copy.steps[2].title);

  await uploadPng(page);
  await page.getByTestId("report-paid-on").fill("2026-10-10");
  await page.getByTestId("report-amount").fill(String(valid.amount));
  await page.getByTestId("report-last5").fill("54321");
  await page.getByTestId("report-ack").check();
  await submitByKeyboard(page);
  await expect(page.getByTestId("report-success")).toContainText("通知您上課時段");
  await expect(page.getByRole("list", { name: copy.progressLabel }).locator('[aria-current="step"]')).toContainText(copy.steps[3].title);

  await expect(page.getByTestId("demo-panel")).toHaveAttribute("data-ready", "true");
  await page.getByRole("button", { name: demoPanelCopy.title, exact: true }).click();
  await page.getByRole("button", { name: demoPanelCopy.approve, exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("status")).toHaveText(`已模擬核准，服務訂單已確認上課。訂單編號：${orderCode}。`);
  await page.getByRole("button", { name: "關閉", exact: true }).click();
  await expect(page.getByTestId("order-status")).toContainText(copy.confirmed);
  await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
  await page.reload();
  await expect(page.getByTestId("order-status")).toHaveAttribute("data-view", "approved");
  await expect(page.getByTestId("order-status")).toContainText(copy.confirmedBody(valid.scheduleNote));
  await expect(page.getByTestId("order-start-learning")).toHaveCount(0);
  await expect(page.getByRole("main")).not.toContainText(/開始學習|永久觀看|可觀看至/);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("proto:v1:m_wang:grants") ?? "[]"))).toEqual([]);

  await page.goto("/dev/mailbox");
  await expect(page.getByRole("button", { name: /【已確認上課】示範課程網/ })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "【已確認上課】仁品創課｜統計諮詢", exact: true })).toHaveCSS("text-wrap-style", "balance");
  await page.getByRole("button", { name: "【已確認上課】仁品創課｜統計諮詢", exact: true }).click();
  const mail = page.getByTestId("mail-content");
  await expect(mail.locator("p").nth(3)).toHaveCSS("text-wrap-style", "pretty");
  await expect(mail.getByText("寄件人：仁品創課", { exact: true })).toBeVisible();
  await expect(mail).toContainText(member.email);
  await expect(mail).toContainText(valid.scheduleNote);
  await expect(mail).toContainText(companyContent.contactEmail);
  await expect(mail.locator("footer")).toHaveText(`聯絡信箱：${companyContent.contactEmail}`);
  await expect(mail).not.toContainText("［聯絡信箱佔位］");
  await expect(mail.getByRole("link", { name: copy.viewOrder })).toHaveAttribute("href", orderPath);
  await expect(mail).not.toContainText(demoPaymentInfo.accountNumber);

  await page.goto(SERVICE_QUOTE_PATH);
  await expect(page.getByText(copy.invalid)).toBeVisible();
  await expect(page.getByTestId("checkout-form")).toHaveCount(0);
});

test("無報價、無效、過期與已使用報價都不能建單", async ({ page }) => {
  expect((await page.goto("/services/order"))?.status()).toBe(404);
  for (const code of ["MISSING", ...seedServiceQuotes.slice(1).map(quote => quote.code)]) {
    await page.goto(`/services/order/${code}`);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(copy.title);
    await expect(main.getByText(copy.invalid)).toBeVisible();
    await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
    await expect(main.getByRole("link", { name: servicesCopy.how })).toHaveAttribute("href", "/services#how");
    await expect(main.locator("form, button, ol")).toHaveCount(0);
    await expect(main).not.toContainText(/NT\$|示意金額/);
  }
});

test("確認報價與服務說明不帶收款帳號，洽詢區有四步", async ({ page, request }) => {
  const headerModes: Record<string, string>[] = [{}, { RSC: "1" }];
  for (const path of [SERVICE_QUOTE_PATH, "/services"]) {
    for (const headers of headerModes) {
      const body = await (await request.get(path, { headers })).text();
      expect(body.includes(demoPaymentInfo.accountNumber), path).toBe(false);
    }
  }
  await page.goto(SERVICE_QUOTE_PATH);
  await expect(page.getByTestId("checkout-payment")).toContainText(demoPaymentInfo.accountName);
  await expect(page.getByTestId("checkout-payment")).toContainText(demoPaymentInfo.bankName);
  await expect(page.getByTestId("account-number")).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("link", { name: copy.back })).toHaveAttribute("href", "/services");
  await page.getByTestId("checkout-faq-link").click();
  await expect(page).toHaveURL(/\/services#how$/);
  const how = page.getByRole("region", { name: servicesCopy.how });
  const list = how.getByRole("list", { name: copy.stepsLabel });
  await expect(list.getByRole("listitem")).toHaveCount(4);
  for (const [index, step] of copy.steps.entries()) {
    await expect(list.getByRole("listitem").nth(index)).toContainText(step.title);
  }
  await expect(how.getByRole("link", { name: servicesCopy.emailAction })).toHaveAttribute("href", /^mailto:/);
  await expect(page.getByRole("main")).not.toContainText(/NT\$|購買|加入購物車/);
});

test("ISSUE-06：服務步驟說明使用 text-pretty", async ({ page }) => {
  for (const path of [SERVICE_QUOTE_PATH, "/orders/S5K8BH"]) {
    await page.goto(path);
    const details = page.getByRole("list", { name: copy.progressLabel }).locator("li span.text-fg-muted");
    await expect(details).toHaveCount(4);
    for (const detail of await details.all()) await expect(detail).toHaveCSS("text-wrap-style", "pretty");
  }
  await page.goto(`/checkout/course/${ATA_COURSE_ID}`);
  const courseDetails = page.getByTestId("checkout-steps").locator("li span.text-fg-muted");
  await expect(courseDetails).toHaveCount(4);
  for (const detail of await courseDetails.all()) await expect(detail).not.toHaveCSS("text-wrap-style", "pretty");
});

test("同一瀏覽器兩個分頁同時送出只會建立一筆訂單", async ({ page, context }) => {
  const second = await context.newPage();
  await Promise.all([page.goto(SERVICE_QUOTE_PATH), second.goto(SERVICE_QUOTE_PATH)]);
  await Promise.all([fillCheckout(page), fillCheckout(second)]);
  await Promise.all([page.getByTestId("create-order").click(), second.getByTestId("create-order").click()]);
  await expect.poll(() => [page, second].filter(tab => /\/orders\//.test(tab.url())).length).toBe(1);
  const rejected = [page, second].find(tab => /\/services\/order\//.test(tab.url()))!;
  await expect(rejected.getByTestId("checkout-errors")).toContainText(copy.invalid);
});

test("只有示範管理員能查看或建立報價，建立後學員在模擬收件匣收到報價連結", async ({ page, context, baseURL }) => {
  for (const identity of NON_ADMIN) {
    await setIdentity(context, baseURL!, identity);
    for (const path of ["/admin/quotes", "/admin/quotes/new"]) {
      expect((await page.request.get(path)).status(), `${identity} ${path}`).toBe(404);
    }
  }

  await setIdentity(context, baseURL!, "admin");
  await page.goto("/admin");
  await page.getByRole("link", { name: admin.list, exact: true }).click();
  for (const status of Object.values(admin.statuses)) await expect(page.getByText(status, { exact: true }).filter({ visible: true })).toBeVisible();
  await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: admin.create }).click();
  await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
  const submit = page.getByRole("button", { name: admin.create, exact: true });
  await submit.click();
  const errors = page.getByRole("main").getByRole("alert");
  await expect(errors).toBeFocused();
  await expect(errors.getByRole("listitem")).toHaveCount(5);
  await expect(submit).toBeEnabled();
  await page.getByLabel(admin.service).selectOption(stats.id);
  await page.getByLabel(admin.amount).fill(String(valid.amount));
  await page.getByLabel(admin.schedule).fill(valid.scheduleNote);
  await page.getByLabel(admin.buyerEmail).fill(member.email);
  await page.getByLabel(admin.expiresOn).fill("2026-10-20");
  await submit.click();
  await expect(page.getByText(/已建立報價.*報價通知信已放進模擬收件匣/)).toBeVisible();
  const path = await page.getByRole("link", { name: /^\/services\/order\// }).getAttribute("href");
  await page.getByRole("link", { name: admin.back }).click();
  await expect(page.locator(`[data-copy-value="${path}"]`).filter({ visible: true })).toBeVisible();

  await setIdentity(context, baseURL!, "m_wang");
  await page.goto("/dev/mailbox");
  await expect(page.getByRole("button", { name: /【報價通知】示範課程網/ })).toHaveCount(0);
  await page.getByRole("button", { name: "【報價通知】仁品創課｜服務：統計諮詢", exact: true }).click();
  const mail = page.getByTestId("mail-content");
  await expect(mail.locator("p").nth(3)).toHaveCSS("text-wrap-style", "pretty");
  await expect(mail.getByText("寄件人：仁品創課", { exact: true })).toBeVisible();
  await expect(mail.locator("footer")).toHaveText(`聯絡信箱：${companyContent.contactEmail}`);
  await expect(mail).not.toContainText("［聯絡信箱佔位］");
  await expect(mail).toContainText(copy.amount(formatNtd(valid.amount)));
  await expect(mail).not.toContainText(demoPaymentInfo.accountNumber);
  await expect(mail).not.toContainText(demoPaymentInfo.accountName);
  const confirmation = mail.getByRole("link", { name: copy.title, exact: true });
  await expect(confirmation).toHaveAttribute("href", path!);
  await confirmation.click();
  await expect(page.getByTestId("checkout-title")).toBeVisible();
});

for (const width of [375, 1440]) {
  test.describe(`${width}px 服務報價`, () => {
    test.use({ viewport: { width, height: width === 375 ? 812 : 900 }, isMobile: width === 375, hasTouch: width === 375 });
    for (const theme of ["dark", "light"]) {
      test(`${theme} 報價與訂單無水平溢出、觸控目標足夠並通過 axe`, async ({ page, context, baseURL }) => {
        await setCookies(context, baseURL!, { proto_identity: "admin", proto_theme: theme });
        for (const path of ["/admin/quotes", "/admin/quotes/new", SERVICE_QUOTE_PATH, `/orders/${seedServiceQuotes[1]!.orderCode}`]) {
          await page.goto(path);
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
          const main = page.getByRole("main");
          await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
          await page.evaluate(() => document.fonts.ready);
          expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(width);
          expect(await main.locator("a:visible, button:visible").evaluateAll(elements =>
            elements.every(element => element.getBoundingClientRect().height >= 44 && Number.parseFloat(getComputedStyle(element).fontSize) >= 16),
          ), path).toBe(true);
          const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
          expect(result.violations.filter(violation => violation.impact === "serious" || violation.impact === "critical").map(violation =>
            [violation.id, violation.nodes.map(node => node.target)],
          ), path).toEqual([]);
        }
      });
    }
  });
}
