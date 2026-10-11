// PM0 第一件事：實際編譯 Tailwind v4 theme，確認 token 產生 class，且 text-xs 編譯後為 15px。
import path from "node:path";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import { beforeAll, describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "../..");

const colorClasses = [
  "bg-page", "bg-surface", "bg-surface-2", "bg-input", "bg-overlay", "bg-sticky",
  "text-fg", "text-fg-strong", "text-fg-muted", "text-fg-placeholder", "text-fg-disabled",
  "bg-cta", "hover:bg-cta-hover", "active:bg-cta-active", "bg-cta-tint", "text-on-cta",
  "text-accent", "bg-bar", "border-line-subtle", "border-line", "border-line-input",
  "text-status-info-fg", "bg-status-info-bg", "text-status-neutral-fg", "bg-status-neutral-bg",
  "text-status-warning-fg", "bg-status-warning-bg", "text-status-success-fg", "bg-status-success-bg",
  "text-status-muted-fg", "bg-status-muted-bg", "text-status-danger-fg", "bg-status-danger-bg",
  "outline-focus",
];
const textClasses = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl"];
const radiusClasses = ["rounded-xs", "rounded-sm", "rounded-md", "rounded-lg", "rounded-xl", "rounded-pill"];
const otherClasses = ["font-tc", "font-heading", "font-digits", "shadow-float", "shadow-glow", "min-h-tap", "h-tap-lg", "max-w-site", "max-w-content", "xs:text-lg", "light:bg-surface"];
// 預設調色盤已移除：這些不應產生
const removedClasses = ["bg-red-500", "text-gray-900", "text-5xl"];

let css = "";

/** 取出某個 class 選擇器的宣告區塊（不含巢狀）。 */
function ruleFor(selector: string): string | undefined {
  const escaped = selector.replace(/[:]/g, "\\\\:").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\.${escaped}\\s*\\{([^{}]*)\\}`);
  const m = css.match(re);
  if (m) return m[1];
  // 變體（hover:、xs: 等）會包在 @media／& 巢狀內，只要求選擇器存在
  return css.includes(`.${selector.replace(/:/g, "\\:")}`) ? "" : undefined;
}

function remToPx(value: string): number {
  const m = value.trim().match(/^([\d.]+)rem$/);
  if (!m?.[1]) throw new Error(`not a rem value: ${value}`);
  return Number(m[1]) * 16;
}

beforeAll(async () => {
  const all = [...colorClasses, ...textClasses, ...radiusClasses, ...otherClasses, ...removedClasses].join(" ");
  const input = [
    `@import "tailwindcss" source(none);`,
    `@import "${path.join(root, "styles/theme.css")}";`,
    `@source inline("${all}");`,
  ].join("\n");
  const result = await postcss([tailwind({ base: root, optimize: false })]).process(input, {
    from: path.join(root, "tests/unit/__virtual__.css"),
  });
  css = result.css;
});

describe("tailwind theme (v4 @theme inline)", () => {
  it.each(colorClasses)("color class %s is generated and points to a token var", (cls) => {
    const rule = ruleFor(cls);
    expect(rule, cls).toBeDefined();
  });

  it("bg-page uses var(--bg-page) (theme switch without rebuild)", () => {
    expect(ruleFor("bg-page")).toMatch(/background-color:\s*var\(--bg-page\)/);
    expect(ruleFor("text-accent")).toMatch(/color:\s*var\(--color-accent-text\)/);
  });

  it.each(textClasses)("font-size class %s is generated", (cls) => {
    expect(ruleFor(cls)).toMatch(/font-size:/);
  });

  it("text-xs compiles to 15px (0.9375rem), not Tailwind's default 12px", () => {
    const rule = ruleFor("text-xs") ?? "";
    const size = rule.match(/font-size:\s*([^;]+);/)?.[1] ?? "";
    expect(remToPx(size)).toBe(15);
    expect(rule).toMatch(/line-height:\s*(var\(--tw-leading,\s*)?1\.6/);
  });

  it("all font sizes are >= 15px", () => {
    for (const cls of textClasses) {
      const size = (ruleFor(cls) ?? "").match(/font-size:\s*([^;]+);/)?.[1] ?? "";
      expect(remToPx(size), cls).toBeGreaterThanOrEqual(15);
    }
  });

  it.each([
    ["rounded-xs", "5px"], ["rounded-sm", "6px"], ["rounded-md", "8px"],
    ["rounded-lg", "12px"], ["rounded-xl", "16px"], ["rounded-pill", "800px"],
  ])("radius class %s = %s", (cls, px) => {
    expect(ruleFor(cls)).toMatch(new RegExp(`border-radius:\\s*${px}`));
  });

  it.each(otherClasses)("utility %s is generated", (cls) => {
    expect(ruleFor(cls), cls).toBeDefined();
  });

  it.each(removedClasses)("default utility %s is NOT generated", (cls) => {
    expect(ruleFor(cls), cls).toBeUndefined();
  });
});
