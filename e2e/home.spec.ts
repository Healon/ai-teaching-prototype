// 首頁：區塊順序、CTA、公司與師資、375 首屏、底部固定行動列。
// noindex、無對外請求、色帶、匿名 DOM、axe 由既有 spec 以 SHELL_PAGES／a11y pages 涵蓋 "/"。
import { expect, test, type Page } from "@playwright/test";
import { companyContent } from "../fixtures/company";
import { courseCopy, instructorCardCopy, organizerCopy, PLACEHOLDER_TEXT, siteCopy } from "../lib/copy";
import { homeCopy } from "../lib/copy/home";

const ORDER = [
  "home-hero",
  "home-audience",
  "home-courses",
  "home-outcomes",
  "home-steps",
  "home-instructors",
  "home-about",
  "home-faq",
  "home-contact",
  "home-info",
];

async function noHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

test("首頁：區塊順序、只有一個 h1、標題、不橫向捲動", async ({ page }, testInfo) => {
  await page.goto("/");
  // 證明真的在該 project 的寬度跑（mobile-390 → 390、desktop-1280 → 1280）
  expect(await page.evaluate(() => window.innerWidth)).toBe(testInfo.project.use.viewport?.width);
  const ids = await page.locator('main section[data-testid^="home-"]').evaluateAll((els) => els.map((e) => e.getAttribute("data-testid")));
  expect(ids).toEqual(ORDER);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(homeCopy.hero.title);
  await expect(page).toHaveTitle(`首頁｜${companyContent.shortName}（原型）`);
  await noHorizontalScroll(page);
});

test("首頁：首屏只有報名、洽詢與主打課程連結，頁面沒有購買或付款按鈕", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByTestId("home-hero");
  await expect(hero.getByRole("link")).toHaveCount(3);
  await expect(page.getByTestId("hero-enroll")).toHaveText(homeCopy.hero.primaryCta);
  await expect(page.getByTestId("hero-enroll")).toHaveAttribute("href", "/courses");
  await expect(page.getByTestId("hero-contact")).toHaveText(homeCopy.hero.secondaryCta);
  await expect(page.getByTestId("hero-contact")).toHaveAttribute("href", "#contact");
  await expect(page.getByTestId("hero-course")).toContainText(homeCopy.courses.format);
  await expect(page.getByTestId("hero-course-link")).toHaveAttribute("href", "/courses/academic-teaching-agent");
  await expect(hero).not.toContainText(PLACEHOLDER_TEXT);
  await expect(page.locator("main").getByRole("link", { name: /購買|付款|結帳/ })).toHaveCount(0);
  await expect(page.locator("main").getByRole("button", { name: /購買|付款|結帳/ })).toHaveCount(0);
});

test("首頁：適合誰、課程主打、學完帶走什麼", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("audience-item")).toHaveCount(4);
  const cards = page.getByTestId("home-courses").getByTestId("course-card");
  await expect(cards).toHaveCount(2);
  for (let i = 0; i < 2; i++) await expect(cards.nth(i)).toContainText(homeCopy.courses.format);
  await expect(page.getByTestId("home-courses-more")).toHaveAttribute("href", "/courses");
  const groups = page.getByTestId("outcome-group");
  await expect(groups).toHaveCount(2);
  await expect(groups.nth(0).getByTestId("outcome-item")).toHaveCount(5);
  await expect(groups.nth(1).getByTestId("outcome-item")).toHaveCount(3);
  await expect(page.getByTestId("outcome-outline").first()).toHaveAttribute("href", "/courses/academic-teaching-agent#outline");
});

test("首頁：兩位講師只有一張照片，沒有影片、合作單位或回饋區", async ({ page }) => {
  await page.goto("/");
  const section = page.getByTestId("home-instructors");
  const instructors = section.getByTestId("instructor-card");
  await expect(instructors).toHaveCount(2);
  const slugs = [companyContent.instructorSlots.A, companyContent.instructorSlots.B] as const;
  for (const [index, slug] of slugs.entries()) {
    const card = instructors.nth(index);
    const teacher = companyContent.teachers[slug];
    await expect(card).toContainText(teacher.name);
    await expect(card).toContainText(teacher.title);
    await expect(card).toContainText(teacher.summary);
    await expect(card.getByRole("link", { name: instructorCardCopy.profile })).toHaveAttribute("href", `/about#${slug}`);
  }
  await expect(instructors.nth(0).getByRole("img", { name: companyContent.teachers[slugs[0]].name })).toBeVisible();
  await expect(instructors.nth(1).getByTestId("instructor-icon")).toBeVisible();
  await expect(section.getByText(homeCopy.instructors.badge, { exact: true })).toBeVisible();
  await expect(section.getByText(homeCopy.instructors.note)).toBeVisible();
  await expect(page.locator("main img")).toHaveCount(1);
  await expect(page.locator("main video, main iframe, main embed, main object")).toHaveCount(0);
  await expect(page.getByTestId("home-proof")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("合作單位");
});

test("首頁：關於導引顯示完整原文與兩個文字連結", async ({ page }) => {
  await page.goto("/");
  const about = page.getByTestId("home-about");
  await expect(about.getByRole("heading", { level: 2 })).toHaveText(homeCopy.about.title(companyContent.shortName));
  await expect(about.locator("p")).toHaveText(companyContent.teamIntro);
  await expect(about.getByRole("link", { name: homeCopy.about.companyLink })).toHaveAttribute("href", "/about");
  await expect(about.getByRole("link", { name: homeCopy.about.servicesLink })).toHaveAttribute("href", "/services");
});

test("首頁：課程怎麼進行 4 步驟與常見問題 8 題（無退款）", async ({ page }) => {
  await page.goto("/");
  const steps = page.getByTestId("home-steps-list").locator("li");
  await expect(steps).toHaveCount(4);
  for (const [i, s] of courseCopy.steps.entries()) await expect(steps.nth(i)).toContainText(s.title);
  await expect(page.getByTestId("home-steps")).toContainText(homeCopy.steps.afterNote);
  await expect(page.getByTestId("home-steps")).toContainText(courseCopy.paymentNotice);
  await expect(page.getByTestId("home-faq").locator("details")).toHaveCount(8);
  await expect(page.getByTestId("home-faq")).not.toContainText(/退款|退費/);
});

test("首頁：洽詢按鈕捲到最後行動呼籲，有報名、來信與聯絡資訊", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("hero-contact").click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByTestId("home-contact")).toBeInViewport();
  await expect(page.getByTestId("contact-enroll")).toHaveAttribute("href", "/courses");
  const emailHref = `mailto:${companyContent.contactEmail}`;
  await expect(page.getByTestId("contact-mail")).toHaveAttribute("href", emailHref);
  const organizer = page.getByTestId("home-info").getByTestId("organizer-info");
  await expect(organizer).toBeVisible();
  await expect(organizer).toContainText(companyContent.name);
  await expect(organizer).toContainText(companyContent.address);
  await expect(organizer.getByRole("link", { name: companyContent.contactEmail })).toHaveAttribute("href", emailHref);
  for (const label of [organizerCopy.hours, organizerCopy.taxId, organizerCopy.phone]) {
    await expect(organizer.locator(`dt:text-is("${label}") + dd`).getByTestId("placeholder-tag")).toBeVisible();
  }
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText(siteCopy.footerNote);
  await expect(footer.getByRole("link", { name: companyContent.contactEmail })).toHaveAttribute("href", emailHref);
});

// 375×667 設計基準寬度：用 test.use 寫死，不新增 project、不改 playwright.config.ts（HOME_plan §9.2）。
// test.use 會蓋過 project 設定，所以本區塊在 mobile-390、desktop-1280 兩個 project 各跑一次，設定相同。
test.describe("首頁 375×667", () => {
  test.use({ viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true });

  test("首頁 375：首屏不捲動就看得到大標與主按鈕，按鈕滿版 48px，固定列收起", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth)).toBe(375);
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
    await expect(page.getByTestId("hero-enroll")).toBeInViewport({ ratio: 1 });
    await noHorizontalScroll(page);
    for (const id of ["hero-enroll", "hero-contact", "contact-enroll", "contact-mail"]) {
      const box = await page.getByTestId(id).boundingBox();
      expect(box, id).not.toBeNull();
      expect(box!.height, id).toBeGreaterThanOrEqual(48);
      expect(box!.width, id).toBeGreaterThanOrEqual(340);
    }
    await expect(page.getByTestId("home-sticky-cta")).toBeHidden();
  });

  test("首頁 375：捲過首屏才出現底部固定行動列，捲到最後行動呼籲時收起", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth)).toBe(375);
    const bar = page.getByTestId("home-sticky-cta");
    await expect(bar).toBeHidden();
    await page.getByTestId("home-outcomes").scrollIntoViewIfNeeded();
    await expect(bar).toBeVisible();
    for (const id of ["sticky-enroll", "sticky-contact"]) {
      const box = await page.getByTestId(id).boundingBox();
      expect(box, id).not.toBeNull();
      expect(box!.height, id).toBeGreaterThanOrEqual(48);
    }
    await expect(page.getByTestId("sticky-enroll")).toHaveAttribute("href", "/courses");
    await expect(page.getByTestId("sticky-contact")).toHaveAttribute("href", "#contact");
    await page.getByTestId("contact-enroll").scrollIntoViewIfNeeded();
    await expect(bar).toBeHidden();
  });
});

test.describe("首頁 1280×800", () => {
  test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

  test("首頁 1280：底部固定行動列不出現", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => window.innerWidth)).toBe(1280);
    await page.getByTestId("home-outcomes").scrollIntoViewIfNeeded();
    await expect(page.getByTestId("home-sticky-cta")).toBeHidden();
  });
});
