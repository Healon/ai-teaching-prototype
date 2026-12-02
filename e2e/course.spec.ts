// 示範課程頁與最小購買流程：課程列表 → 課程介紹 → 確認購買（不含帳號）→ 訂單已建立（帳號、後五碼）。
import { expect, test } from "@playwright/test";
import { companyContent } from "../fixtures/company";
import { courseCopy, instructorCardCopy, transferCopy } from "../lib/copy";
import { ATA_COURSE_ID } from "./helpers/session";

const COURSE = "/courses/academic-teaching-agent";
const ACCOUNT_RAW = "000012345678";
const ACCOUNT_GROUPED = "0000 1234 5678";

test("/courses 列出示範課程，點進課程介紹", async ({ page }) => {
  await page.goto("/courses");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("所有課程");
  await expect(page.getByTestId("course-card")).toHaveCount(2);
  await page.getByRole("link", { name: "學術教學 Agent" }).click();
  await expect(page).toHaveURL(COURSE);
  await expect(page.getByTestId("course-title")).toHaveText("學術教學 Agent");
});

test("首頁與頁首導覽都連到課程", async ({ page }) => {
  await page.goto("/dev/shell");
  await expect(page.getByRole("link", { name: "看示範課程頁" })).toHaveAttribute("href", COURSE);
  await expect(page.getByRole("link", { name: "所有課程" })).toHaveAttribute("href", "/courses");
});

test("課程頁內容：hero、示範 banner、價格、學習重點、適合對象、大綱（章／單元／時長）", async ({ page }) => {
  await page.goto(COURSE);
  await expect(page.getByTestId("course-subtitle")).toHaveText("用 NotebookLM 與 Gemini Gem 做人機協作");
  await expect(page.getByTestId("course-facts")).toContainText("6 個單元");
  await expect(page.getByTestId("course-facts")).toContainText("可觀看 90 天");
  await expect(page.getByTestId("demo-banner")).toContainText("示範課程頁");
  await expect(page.getByTestId("demo-banner")).toContainText("不是正式開課資訊");
  await expect(page.getByTestId("price")).toHaveText("NT$ 2,400");
  await expect(page.getByTestId("price")).toHaveAttribute("aria-label", "新台幣 2,400 元");
  await expect(page.getByTestId("highlights").locator("li")).toHaveCount(5);
  await expect(page.getByTestId("audience")).toContainText("不需寫程式");
  await expect(page.getByTestId("demo-note")).toContainText("示意內容");
  const lessons = page.getByTestId("outline-lesson");
  await expect(lessons).toHaveCount(6);
  await expect(lessons.first()).toContainText("12 分鐘");
  await expect(page.getByTestId("outline")).not.toContainText("有公開試看片段");
  await expect(page.getByTestId("outline")).toContainText("共 3 章、6 個單元");
  // 講師簡介已補齊，逐一驗證仍需佔位的課程分類、購買資訊與適合對象。
  for (const section of [page.getByTestId("course-hero"), page.getByTestId("purchase-card"), page.locator("#intro")]) {
    await expect(section.getByTestId("placeholder-tag")).toHaveCount(1);
  }
  await expect(page.getByText("佔位，待業主提供").first()).toBeVisible();
});

test("講師資訊、示範影片與 FAQ；課程頁不顯示退款說明或問答", async ({ page }) => {
  await page.goto(COURSE);
  const cards = page.getByTestId("instructor-card");
  await expect(cards).toHaveCount(2);
  const slugs = [companyContent.instructorSlots.A, companyContent.instructorSlots.B] as const;
  for (const [index, slug] of slugs.entries()) {
    const card = cards.nth(index);
    const teacher = companyContent.teachers[slug];
    await expect(card).toContainText(teacher.name);
    await expect(card).toContainText(teacher.title);
    await expect(card).toContainText(teacher.summary);
    await expect(card.getByRole("link", { name: instructorCardCopy.profile })).toHaveAttribute("href", `/about#${slug}`);
  }
  await expect(cards.nth(0).getByRole("img", { name: companyContent.teachers[slugs[0]].name })).toBeVisible();
  await expect(cards.nth(1).getByTestId("instructor-icon")).toBeVisible();
  await expect(page.getByTestId("instructors").getByTestId("placeholder-tag")).toHaveCount(0);
  const instructors = page.locator("#instructors");
  await expect(instructors.getByText("示意內容", { exact: true })).toBeVisible();
  await expect(instructors.getByText(courseCopy.instructorNote)).toBeVisible();
  const preview = page.getByTestId("video-preview");
  await expect(preview).toBeVisible();
  await expect(preview.locator("video")).toHaveCount(1);
  await expect(preview.locator("iframe")).toHaveCount(0);
  const faq = page.getByTestId("faq");
  await expect(faq.locator("details")).toHaveCount(3);
  await expect(page.locator("#faq")).toBeVisible();
  await expect(page.getByText("可以退款嗎？")).toHaveCount(0);
  await expect(page.getByTestId("refund-section")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText("原則上不提供自願性退款");
  await expect(page.getByTestId("refund-note")).toHaveCount(0);
});

test("本機教學預告影片有原生控制、海報、16:9 固定比例且可以播放", async ({ page, request }) => {
  await page.goto(COURSE);
  const video = page.locator("video");
  await expect(video).toBeVisible();
  await expect(video.locator("source")).toHaveAttribute("src", /^\/media\//);
  await expect(video.locator("source")).toHaveAttribute("src", "/media/tccc-desert-making-of-5min.mp4");
  await expect(video.locator("source")).toHaveAttribute("type", "video/mp4");
  await expect(video).toHaveAttribute("poster", "/media/tccc-desert-making-of-5min-poster.jpg");
  await expect(video).toHaveAttribute("controls", "");
  await expect(video).toHaveAttribute("playsinline", "");
  await expect(video).toHaveAttribute("preload", "metadata");
  await expect(video).not.toHaveAttribute("autoplay");
  await expect(video).toHaveAttribute("aria-label", "教學預告：沙漠救護訓練遊戲製作經過");
  await expect(page.getByText("教學預告：沙漠救護訓練遊戲製作經過", { exact: true })).toBeVisible();
  await expect(page.getByText("本片畫面已含繁體中文字幕", { exact: true })).toBeVisible();
  await expect(video).toHaveAccessibleDescription("本片畫面已含繁體中文字幕");
  await expect(page.getByRole("heading", { name: "教學預告", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "試看", exact: true })).toHaveCount(0);
  await expect(page.getByText("示範影片（僅示意）")).toHaveCount(0);
  await expect(page.getByText("示範影片尚無字幕")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText("第 1 單元精華");
  const src = (await video.locator("source").getAttribute("src"))!;
  const response = await request.get(src);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("video/mp4");
  const posterResponse = await request.get("/media/tccc-desert-making-of-5min-poster.jpg");
  expect(posterResponse.status()).toBe(200);
  expect(posterResponse.headers()["content-type"]).toContain("image/jpeg");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState)).toBeGreaterThanOrEqual(1);
  expect(await video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  const before = (await video.boundingBox())!;
  expect(before.width / before.height).toBeCloseTo(1920 / 1080, 2);
  await video.focus();
  await expect(video).toBeFocused();
  await video.press("Space");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0);
  await video.evaluate((el: HTMLVideoElement) => el.pause());
  const after = (await video.boundingBox())!;
  expect(after.width).toBe(before.width);
  expect(after.height).toBe(before.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("對照課沒有試看區；不存在的 slug 為 404", async ({ page }) => {
  await page.goto("/courses/ai-writing-basics");
  await expect(page.getByTestId("course-title")).toContainText("AI 寫作入門");
  await expect(page.getByTestId("video-preview")).toHaveCount(0);
  await expect(page.locator("main video")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("教學預告");
  await expect(page.getByTestId("course-facts")).toContainText("永久觀看");
  const res = await page.goto("/courses/no-such-course");
  expect(res?.status()).toBe(404);
  await expect(page.getByTestId("not-found-title")).toBeVisible();
});

test("桌機：購買卡黏性、手機購買列隱藏", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop-1280", "桌機限定");
  await page.goto(COURSE);
  const card = page.getByTestId("purchase-card");
  await expect(card).toBeVisible();
  const aside = page.locator("aside[aria-label='購買資訊']");
  expect(await aside.evaluate((el) => getComputedStyle(el).position)).toBe("sticky");
  await expect(page.getByTestId("mobile-purchase-bar")).toBeHidden();
  await page.mouse.wheel(0, 1600);
  await expect.poll(async () => (await card.boundingBox())?.y ?? -1).toBeGreaterThanOrEqual(0);
  await expect(card).toBeInViewport();
});

test("手機：底部固定購買列（76px）貼齊視窗底部，頁尾預留空間", async ({ page, viewport }, info) => {
  test.skip(info.project.name !== "mobile-390", "手機限定");
  await page.goto(COURSE);
  const bar = page.getByTestId("mobile-purchase-bar");
  await expect(bar).toBeVisible();
  const box = (await bar.boundingBox())!;
  expect(Math.round(box.height)).toBe(76);
  expect(Math.round(box.y + box.height)).toBe(viewport!.height);
  expect(await bar.evaluate((el) => getComputedStyle(el).position)).toBe("fixed");
  await expect(bar).toContainText("NT$ 2,400");
  // 捲到最底，購買列不遮住頁尾文字
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const footerBox = (await page.locator("footer").boundingBox())!;
  const barBox = (await bar.boundingBox())!;
  const footerBottomInViewport = footerBox.y + footerBox.height;
  expect(footerBottomInViewport).toBeLessThanOrEqual(barBox.y + 1);
  await expect(page.getByTestId("buy-desktop")).toBeVisible(); // 手機的購買卡仍在 hero 之後
  expect(await page.getByRole("link", { name: "立即購買" }).count()).toBe(2);
});

test("購買流程：課程頁 → 確認購買（無帳號）→ 建立訂單 → 訂單頁（帳號、後五碼）", async ({ page }) => {
  await page.goto(COURSE);
  await page.getByRole("link", { name: "立即購買" }).first().click();
  await expect(page).toHaveURL(`/checkout/course/${ATA_COURSE_ID}`);
  await expect(page.getByTestId("checkout-title")).toHaveText("學術教學 Agent");
  await expect(page.getByTestId("checkout-price")).toHaveText("NT$ 2,400");
  const payment = page.getByTestId("checkout-payment");
  await expect(payment).toContainText("示範有限公司");
  await expect(payment).toContainText("示範銀行");
  await expect(payment).toContainText("建立訂單後，會在訂單頁顯示");
  // DQ-27／OD-14：確認頁（HTML 與可見文字）不得出現收款帳號
  const html = await page.content();
  expect(html).not.toContain(ACCOUNT_RAW);
  expect(html).not.toContain(ACCOUNT_GROUPED);
  await expect(page.getByTestId("checkout-refund")).toContainText("原則上不提供自願性退款");
  await expect(page.getByTestId("checkout-refund")).not.toContainText("詳見常見問題");

  await expect(page.getByTestId("checkout-form")).toHaveAttribute("data-ready", "true");
  await page.getByTestId("buyer-phone").fill("0912-345-678");
  await page.getByTestId("terms-consent").check();
  await page.getByTestId("create-order").click();
  await expect(page).toHaveURL("/orders/K7Q2M9");
  await expect(page.getByTestId("order-code")).toHaveText("#K7Q2M9");
  await expect(page.getByTestId("order-status")).toContainText("待付款");
  await expect(page.getByTestId("order-deadline")).toHaveText("2026/10/17（六）23:59:59");
  await expect(page.getByTestId("account-number")).toHaveText(ACCOUNT_GROUPED);
  await expect(page.getByTestId("transfer-info")).toContainText("NT$ 2,400");
  const transfer = page.getByRole("region", { name: "轉帳資訊（示範值）" });
  await expect(transfer.getByText(transferCopy.verify("示範有限公司"), { exact: true })).toBeVisible();
  await expect(transfer.getByText(transferCopy.fraudNotice(companyContent.contactEmail), { exact: true })).toBeVisible();
  await expect(page.getByTestId("transfer-info")).not.toContainText(companyContent.name);
  const copyAccount = await transfer.getByTestId("copy-account").boundingBox();
  expect(copyAccount?.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByTestId("order-product")).toContainText("學術教學 Agent");

  const input = page.getByLabel("您轉出帳號的後五碼");
  await expect(page.getByText("是您付款的帳號（轉出帳號），不是上方的收款帳號。")).toBeVisible();
  await input.fill("12");
  await page.getByTestId("report-submit").click();
  await expect(page.getByTestId("last5-error")).toHaveText("請輸入 5 位數字。");
  await input.fill("");
  await input.pressSequentially("a1b2c3d4e5f6");
  await expect(input).toHaveValue("12345");
  await page.getByTestId("report-submit").click();
  await expect(page.getByTestId("last5-error")).toHaveCount(0);
});

test("確認頁與訂單頁：不存在的課程／短碼為 404", async ({ request }) => {
  expect((await request.get("/checkout/course/not-a-real-id")).status()).toBe(404);
  expect((await request.get("/orders/ZZZZZZ")).status()).toBe(404);
});

test("深色為預設、淺色可切換且課程頁文字對比正常（computed）", async ({ page }) => {
  await page.goto(COURSE);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const card = page.getByTestId("purchase-card");
  const bg = await card.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).not.toBe("rgb(0, 0, 0)");
  // hero 為固定深色帶，兩種主題相同
  const hero = await page.getByTestId("course-hero").evaluate((el) => getComputedStyle(el).colorScheme);
  expect(hero).toBe("dark");
});
