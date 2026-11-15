import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { HomeSteps } from "@/components/domain/HomeSteps";
import { courseCopy } from "@/lib/copy";

it("HomeSteps：4 步驟、有報讀序號、沒有進度狀態文字", () => {
  const html = renderToStaticMarkup(createElement(HomeSteps, { label: "報名到開始上課 4 步驟", steps: courseCopy.steps }));
  expect(html.match(/<li/g)).toHaveLength(4);
  expect(html).toContain("第 1 步：");
  expect(html).not.toMatch(/目前步驟|已完成|未到/);
});

it("首頁新檔沒有新增動畫或轉場（動效只留既有 FAQ 展開）", () => {
  for (const f of [
    "app/(public)/page.tsx",
    "components/domain/HeroCourseCard.tsx",
    "components/domain/HomeSteps.tsx",
    "components/domain/HomeStickyCta.tsx",
  ]) {
    expect(readFileSync(f, "utf8"), f).not.toMatch(/animate-|transition|@keyframes/);
  }
});
