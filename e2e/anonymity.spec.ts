// G-12 匿名斷言：講師模式 anonymous 時，原型頁的 HTML、RSC 載荷、<title>、alt、meta 皆不含禁用字串。
// 禁用字串由環境變數 PROTO_FORBIDDEN_STRINGS（逗號分隔）或不進 git 的 .anonymity-strings 提供，不寫進 repo。
// 公司公開資料不在禁用清單內。
// 未提供時只做結構檢查，並明確印出「未提供禁用字串，只做結構檢查」。
import { expect, test } from "@playwright/test";
import { findForbidden, loadForbiddenStrings, NO_STRINGS_MESSAGE } from "../ci/anonymity.mjs";
import { instructorModeLabels, instructorPlaceholders } from "../lib/copy";
import { COMPANY_PAGES, COURSE_PAGES, SHELL_PAGES } from "./helpers/session";

const strings: string[] = loadForbiddenStrings(process.env, process.cwd());
const mode = process.env.PROTO_INSTRUCTOR_MODE === "owner" ? "owner" : "anonymous";

test("G-12 結構檢查：匿名模式顯示講師 A／B 佔位", async ({ page }) => {
  test.skip(mode !== "anonymous", "owner 模式（業主自看環境）不跑匿名斷言");
  if (strings.length === 0) {
    console.log(`[G-12] ${NO_STRINGS_MESSAGE}`);
    test.info().annotations.push({ type: "G-12", description: NO_STRINGS_MESSAGE });
  }
  await page.goto("/dev/shell");
  await expect(page.getByTestId("instructor-mode")).toHaveText(instructorModeLabels.anonymous);
  await expect(page.getByTestId("instructor-names")).toHaveText(`${instructorPlaceholders.A}、${instructorPlaceholders.B}`);
});

test("G-12：所有原型頁（HTML、RSC、title、alt、meta）不含禁用字串", async ({ page, request }) => {
  test.skip(mode !== "anonymous", "owner 模式不跑匿名斷言");
  test.skip(strings.length === 0, NO_STRINGS_MESSAGE);
  for (const path of [...SHELL_PAGES, ...COURSE_PAGES, ...COMPANY_PAGES, "/robots.txt"]) {
    const html = await (await request.get(path)).text();
    expect(findForbidden(html, strings), `${path} HTML`).toEqual([]);
    const rsc = await (await request.get(path, { headers: { RSC: "1" } })).text();
    expect(findForbidden(rsc, strings), `${path} RSC`).toEqual([]);
    if (path === "/robots.txt") continue;
    await page.goto(path);
    const visible = await page.evaluate(() =>
      [
        document.title,
        document.body.innerText,
        ...[...document.querySelectorAll("[alt]")].map((e) => e.getAttribute("alt") ?? ""),
        ...[...document.querySelectorAll("meta[content]")].map((e) => e.getAttribute("content") ?? ""),
      ].join("\n"),
    );
    expect(findForbidden(visible, strings), `${path} DOM`).toEqual([]);
  }
});
