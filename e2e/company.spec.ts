import { expect, test, type Page } from "@playwright/test";
import { companyContent } from "../fixtures/company";
import { prototypeBanner } from "../lib/copy";
import { aboutCopy, companyDraftLabel, servicesCopy } from "../lib/copy/company";
import { companyLineText } from "../lib/format/company";
import { COMPANY_PAGES, setCookies } from "./helpers/session";

const { contactEmail, founderPhoto, teachers, services } = companyContent;
const categories = [services.stats, services.coaching, services.experts, services.ltc];

function inquiryHref(service: string) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(servicesCopy.inquirySubject(service))}`;
}

test("關於我們顯示創辦人原文、兩位師資及分開的聯絡地址", async ({ page }) => {
  expect((await page.goto("/about"))?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(aboutCopy.title);
  await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
  await expect(main.getByText(companyContent.teamIntro, { exact: true })).toBeVisible();

  const story = main.getByRole("region", { name: aboutCopy.story });
  for (const line of companyContent.founderStory) {
    await expect(story.getByText(companyLineText(line), { exact: true })).toBeVisible();
  }
  await expect(story).not.toContainText("將以線上購物服務");
  await expect(story.locator("blockquote")).toHaveText(`『${companyContent.founderQuote}』`);
  await expect(story.getByText(aboutCopy.quoteCredit(companyContent.founderName))).toBeVisible();
  const useDesktopPhoto = await page.evaluate(() => matchMedia("(min-width: 48rem)").matches);
  const expectedPhoto = founderPhoto[useDesktopPhoto ? "desktop" : "mobile"];
  const portrait = story.getByRole("img", { name: expectedPhoto.alt });
  await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => new URL(img.currentSrc).pathname)).toBe(expectedPhoto.src);
  await expect.poll(() => portrait.evaluate((img) => img.clientWidth)).toBe(useDesktopPhoto ? 280 : 240);
  await expect.poll(() => portrait.evaluate((img) => img.clientHeight)).toBe(useDesktopPhoto ? 373 : 300);

  for (const teacher of Object.values(teachers)) {
    const profile = main.getByRole("article", { name: teacher.name });
    await expect(profile.getByRole("heading", { name: teacher.name })).toHaveAttribute("id", teacher.slug);
    await expect(profile.getByText(teacher.title, { exact: true })).toBeVisible();
    await expect(profile.getByRole("img")).toHaveCount(teacher.photo ? 1 : 0);
    await expect(profile.locator("details")).toHaveCount(teacher.sections.filter((entry) => entry.collapsed).length);
    for (const entry of teacher.sections) {
      const firstLine = companyLineText(entry.lines[0]!);
      if (entry.collapsed) {
        const toggle = profile.locator("summary").filter({ hasText: entry.heading });
        const line = profile.getByText(firstLine, { exact: true });
        await expect(line).toBeHidden();
        await toggle.click();
        await expect(line).toBeVisible();
        await toggle.click();
        await expect(line).toBeHidden();
      } else {
        await expect(profile.getByRole("heading", { name: entry.heading })).toBeVisible();
        await expect(profile.getByText(firstLine, { exact: true })).toBeVisible();
      }
    }
    await expect(profile.getByRole("link", { name: aboutCopy.teacherService(teacher.serviceLink) })).toHaveAttribute("href", "/services#experts");
  }

  const contact = main.getByRole("region", { name: aboutCopy.contact });
  await expect(contact.getByText(contactEmail, { exact: true })).toBeVisible();
  await expect(contact.getByRole("link", { name: aboutCopy.emailAction })).toHaveAttribute("href", `mailto:${contactEmail}`);
  await expect(contact.locator("address")).toContainText(companyContent.address);
  await expect(contact.locator("address")).toContainText(companyContent.transit);
  await expect(contact.locator("address")).toContainText(companyContent.classroomNote);
  const registered = contact.getByText(companyContent.registeredAddress, { exact: true });
  await expect(registered).toBeVisible();
  expect(await registered.evaluate((element) => element.closest("a, address"))).toBeNull();
  await expect(contact.getByTestId("placeholder-tag")).toHaveCount(3);
  const map = contact.getByRole("link", { name: `${aboutCopy.mapAction} ${aboutCopy.newWindow}` });
  const mapUrl = new URL((await map.getAttribute("href"))!);
  expect(mapUrl.hostname).toBe("www.google.com");
  expect(mapUrl.searchParams.get("query")).toBe(companyContent.address);
  await expect(map).toHaveAttribute("target", "_blank");
  await expect(map).toHaveAttribute("rel", "noopener noreferrer");
  await expect(main.getByRole("link", { name: aboutCopy.servicesAction })).toHaveAttribute("href", "/services");
  await expect(main.getByRole("link", { name: aboutCopy.coursesAction })).toHaveAttribute("href", "/courses");
});

test("服務項目顯示四分類、待確認價格及帶主旨的洽詢連結", async ({ page }) => {
  expect((await page.goto("/services"))?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(servicesCopy.title);
  await expect(page.getByText(companyDraftLabel, { exact: true })).toHaveCount(0);
  await expect(main.getByRole("status")).toContainText(servicesCopy.notice);

  for (const category of categories) {
    const section = main.getByRole("region", { name: category.title, exact: true });
    await expect(section.getByRole("link", { name: servicesCopy.inquiry[category.id] })).toHaveAttribute("href", inquiryHref(category.title));
    await expect(section.getByText(contactEmail, { exact: true })).toBeVisible();
  }

  const stats = main.getByRole("region", { name: services.stats.title });
  const onDesktop = await page.evaluate(() => matchMedia("(min-width: 48rem)").matches);
  await expect(stats.getByRole("table")).toHaveCount(onDesktop ? 1 : 0);
  if (onDesktop) {
    await expect(stats.getByRole("columnheader")).toHaveText(["統計方法", "常見案例", "價格"]);
    await expect(stats.getByRole("rowheader")).toHaveCount(6);
  } else {
    await expect(stats.getByRole("listitem")).toHaveCount(6);
  }
  await expect(stats.getByText(services.stats.projectTotal)).toBeVisible();
  await expect(stats).not.toContainText(/T00[7-9]|T01[0-2]|可以使用電話|以小時計費|統計諮詢-流程/);

  const coaching = main.getByRole("region", { name: services.coaching.title });
  for (const item of services.coaching.items) {
    const card = coaching.getByRole("article").filter({ has: page.getByRole("heading", { name: item.title, exact: true }) });
    await expect(card.getByText(item.capacity!, { exact: true })).toBeVisible();
    await expect(card.locator("details")).not.toHaveAttribute("open");
    await expect(card.getByText("開課可獲得")).toBeVisible();
  }
  await expect(coaching.getByRole("article")).toHaveCount(5);

  const experts = main.getByRole("region", { name: services.experts.title });
  await expect(experts.getByRole("link", { name: new RegExp(teachers.hsiung.name) })).toHaveAttribute("href", "/about#hsiung");
  await expect(experts.getByRole("link", { name: new RegExp(teachers.hsu.name) })).toHaveAttribute("href", "/about#hsu");
  await expect(experts.getByRole("img")).toHaveCount(4);
  for (const img of await experts.getByRole("img").all()) {
    expect(await img.evaluate((element: HTMLImageElement) => element.clientWidth)).toBeLessThanOrEqual(268);
    expect(await img.evaluate((element) => element.closest("a, button"))).toBeNull();
  }
  await expect(experts).not.toContainText(/學歷|證照/);
  const ltc = main.getByRole("region", { name: services.ltc.title });
  await expect(ltc.getByText(services.ltc.regions, { exact: true })).toBeVisible();
  await expect(main.getByText("價格待確認", { exact: true }).filter({ visible: true })).toHaveCount(21);

  const how = main.getByRole("region", { name: servicesCopy.how });
  await expect(how.getByRole("link", { name: servicesCopy.emailAction })).toHaveAttribute("href", inquiryHref(servicesCopy.title));
  await expect(how.getByText(contactEmail, { exact: true })).toBeVisible();
  await expect(how.getByRole("link", { name: aboutCopy.contact })).toHaveAttribute("href", "/about#contact");
  await expect(how.locator("ol")).toHaveCount(1);
  await expect(how.locator("form, button")).toHaveCount(0);
  await expect(main.locator('a[href^="/services/order"]')).toHaveCount(0);
});

for (const path of COMPANY_PAGES) {
  test(`${path} 公司頁排除舊價、購買字樣、合約、地圖嵌入與 QR`, async ({ page }) => {
    await page.goto(path);
    const main = page.getByRole("main");
    expect(await main.textContent()).not.toMatch(/購買|購物車|原價|特價|免費|匯款帳號|待校稿|\d[\d,]*\s*元/);
    await expect(main.locator('iframe, a[href*="contract"], img[src*="qrcode"], img[src*="teacher1"]')).toHaveCount(0);
  });
}

async function headingClearsHeader(page: Page, hash: string) {
  const heading = page.locator(`${hash}:is(h2,h3)`);
  await expect(heading).toBeVisible();
  await expect.poll(() => heading.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const header = document.querySelector("body > header")?.getBoundingClientRect();
    return Math.min(rect.top - (header?.bottom ?? 0), innerHeight - rect.bottom);
  }), `${hash} 標題須完整露出於黏性頁首下方`).toBeGreaterThanOrEqual(0);
}

async function checkCompanyAnchors(page: Page) {
  for (const path of ["/about", "/services"]) {
    await page.goto(path);
    const main = page.getByRole("main");
    const sectionNav = main.getByRole("navigation", { name: path === "/about" ? aboutCopy.navLabel : servicesCopy.navLabel });
    const links = await sectionNav.getByRole("link").all();
    expect(links).toHaveLength(path === "/about" ? 3 : 4);
    if (path === "/services") links.push(main.getByRole("link", { name: servicesCopy.how }));
    for (const link of links) {
      const hash = (await link.getAttribute("href"))!;
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${hash}$`));
      await headingClearsHeader(page, hash);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth));
    expect(await main.locator("a, summary").evaluateAll((elements) => elements.every((element) => {
      const rect = element.getBoundingClientRect();
      return rect.height >= 44 && parseFloat(getComputedStyle(element).fontSize) >= 16;
    }))).toBe(true);
  }
  for (const hash of ["#hsiung", "#hsu"]) {
    await page.goto("/services");
    await page.locator(`main [href="/about${hash}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/about${hash}$`));
    await headingClearsHeader(page, hash);
  }
  await page.goto("/about#teachers");
  await page.locator('main [href="/services#experts"]').first().click();
  await expect(page).toHaveURL(/\/services#experts$/);
  await headingClearsHeader(page, "#experts");
}

test("公司的頁內與跨頁錨點完整露出，無水平溢出", async ({ page }) => {
  await checkCompanyAnchors(page);
});

for (const width of [375, 1440]) {
  test.describe(`${width}px 公司頁`, () => {
    test.use({ viewport: { width, height: width === 375 ? 812 : 900 }, isMobile: width === 375, hasTouch: width === 375 });
    test("頁內與跨頁錨點完整露出，無水平溢出", async ({ page }) => {
      await checkCompanyAnchors(page);
    });
  });
}

for (const theme of ["light", "dark"] as const) {
  test(`ISSUE-01：${theme} 色帶標籤不斷行，手機無水平溢出`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme });
    for (const width of [375, 390, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const banner = page.getByTestId("prototype-banner");
      await expect(banner.locator("dt")).toHaveText([`${prototypeBanner.identityLabel}：`, `${prototypeBanner.simTimeLabel}：`]);
      expect(await banner.locator("dt").evaluateAll((elements) => elements.map((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return new Set([...range.getClientRects()].map((rect) => rect.top)).size;
      })), `${width}px`).toEqual([1, 1]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px`).toBe(width);
    }
  });
}

for (const theme of ["light", "dark"] as const) {
  test(`ISSUE-05：${theme} 解鎖色帶在平板寬度直排、不溢出`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme, proto_host: "unlocked", proto_identity: "m_wang" });
    for (const width of [768, 820, 834, 900, 1023]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const banner = page.getByTestId("prototype-banner");
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px`).toBe(width);
      expect(await banner.evaluate(element => element.scrollWidth <= element.clientWidth), `${width}px`).toBe(true);
      const panelButton = banner.getByRole("button", { name: "示範面板", exact: true });
      await expect(panelButton).toBeVisible();
      expect(await panelButton.evaluate(element => element.getBoundingClientRect().right), `${width}px`).toBeLessThanOrEqual(width);
      await expect(banner.locator("dt")).toHaveCount(2);
      const label = banner.getByText(prototypeBanner.label, { exact: true });
      for (const element of [panelButton, banner.locator("dt").nth(0), banner.locator("dt").nth(1), label]) {
        expect(await element.evaluate(node => {
          const range = document.createRange();
          range.selectNodeContents(node.lastChild!);
          return new Set([...range.getClientRects()].map(rect => rect.top)).size;
        }), `${width}px`).toBe(1);
      }
    }
  });
}
