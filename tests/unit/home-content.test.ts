import { describe, expect, it } from "vitest";
import { homeCopy } from "@/lib/copy/home";

const BANNED = ["信用卡", "刷卡", "線上付款", "金流", "分期", "購物車", "退款", "退費"];
const all = JSON.stringify(homeCopy);

describe("首頁文案（HOME_plan §10 T1）", () => {
  it("行動按鈕：主為報名課程、次為單位或團體洽詢；固定列為報名課程與洽詢", () => {
    expect([homeCopy.hero.primaryCta, homeCopy.hero.secondaryCta]).toEqual(["報名課程", "單位或團體洽詢"]);
    expect([homeCopy.contact.primaryCta, homeCopy.contact.secondaryCta]).toEqual(["報名課程", "單位或團體洽詢"]);
    expect([homeCopy.sticky.primaryCta, homeCopy.sticky.secondaryCta]).toEqual(["報名課程", "洽詢"]);
  });
  it("適合誰 4 句，每句 30 字內、不用引號", () => {
    expect(homeCopy.audience.items).toHaveLength(4);
    for (const p of homeCopy.audience.items) {
      expect(p.length).toBeLessThanOrEqual(30);
      expect(p).not.toMatch(/[「」『』"“”]/);
    }
  });
  it("常見問題 8 題，題目與順序固定，不放退款／退費題", () => {
    expect(homeCopy.faq.items.map((i) => i.q)).toEqual([
      "怎麼報名？",
      "要怎麼付款？",
      "付款後多久可以開始上課？",
      "可以開發票嗎？",
      "需要會寫程式嗎？",
      "是線上課還是實體課？",
      "課程費用是多少？",
      "單位或團體可以洽詢嗎？",
    ]);
  });
  it("講師簡介全部待業主提供（不得自行填年資或經歷）", () => {
    expect(homeCopy.instructors.bios).toEqual({ A: null, B: null });
  });
  it("所有行動按鈕只有報名或洽詢", () => {
    const labels = [homeCopy.hero, homeCopy.contact, homeCopy.sticky].flatMap((x) => [x.primaryCta, x.secondaryCta]);
    for (const label of labels) expect(label).toMatch(/報名|洽詢/);
  });
  it("不含金流字樣、外部網址與 emoji", () => {
    for (const w of BANNED) expect(all, w).not.toContain(w);
    expect(all).not.toMatch(/https?:|www\./);
    expect(all).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});
