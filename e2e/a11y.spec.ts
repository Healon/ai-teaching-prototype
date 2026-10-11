// G-11（PM0 範圍：殼頁）：深、淺兩主題各跑 axe，serious／critical 為 0。
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { COURSE_PAGES, setCookies } from "./helpers/session";

const pages = ["/", "/dev", "/login", "/this-page-does-not-exist", ...COURSE_PAGES];

for (const theme of ["dark", "light"] as const) {
  test(`axe：${theme} 主題殼頁無 serious／critical`, async ({ page, context, baseURL }) => {
    await setCookies(context, baseURL!, { proto_theme: theme });
    for (const path of pages) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const bad = result.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(
        bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
        `${theme} ${path}`,
      ).toEqual([]);
    }
  });
}
