// G-05／G-06／G-07／G-08 判定函式：各有一個故意失敗（餵壞輸入）的案例。
import { describe, expect, it } from "vitest";
import { bannerProblems, hasNoindexHeader, isExternalRequest } from "../../e2e/helpers/guards";
import { prototypeBanner } from "@/lib/copy";
import { isAdminIdentity, isMemberIdentity, parseIdentity } from "@/lib/identity";

describe("G-05 no external requests", () => {
  it("flags external URLs (deliberate failure input)", () => {
    expect(isExternalRequest("https://fonts.googleapis.com/css2?family=Poppins")).toBe(true);
    expect(isExternalRequest("https://example.com/x.js")).toBe(true);
  });
  it("allows local and inline URLs", () => {
    expect(isExternalRequest("http://127.0.0.1:3100/_next/static/a.js")).toBe(false);
    expect(isExternalRequest("http://localhost:3000/")).toBe(false);
    expect(isExternalRequest("data:font/woff2;base64,AAAA")).toBe(false);
  });
});

describe("G-06 noindex header", () => {
  it("fails when X-Robots-Tag is missing (deliberate failure input)", () => {
    expect(hasNoindexHeader({ "content-type": "text/html" })).toBe(false);
    expect(hasNoindexHeader({ "x-robots-tag": "index, follow" })).toBe(false);
  });
  it("passes with noindex, nofollow", () => {
    expect(hasNoindexHeader({ "X-Robots-Tag": "noindex, nofollow" })).toBe(true);
  });
});

describe("G-07 admin gate (prototype requireAdmin)", () => {
  it("denies members and guests (deliberate failure input)", () => {
    for (const id of ["guest", "m_wang", "m_chen", "m_chang", "m_new"] as const) expect(isAdminIdentity(id)).toBe(false);
    expect(isAdminIdentity(parseIdentity("ADMIN"))).toBe(false);
    expect(isAdminIdentity(parseIdentity(undefined))).toBe(false);
  });
  it("allows admin only", () => {
    expect(isAdminIdentity(parseIdentity("admin"))).toBe(true);
    expect(isMemberIdentity("admin")).toBe(false);
  });
});

describe("G-08 prototype banner", () => {
  it("reports missing banner text (deliberate failure input)", () => {
    expect(bannerProblems("一般頁首", { simTimeDefault: true }).length).toBeGreaterThan(0);
    const okDefault = `${prototypeBanner.headline} ${prototypeBanner.notice} ${prototypeBanner.simTimeLabel}：…`;
    expect(bannerProblems(okDefault, { simTimeDefault: false })).toContain(`非預設模擬時間時缺「${prototypeBanner.simTimeActivePrefix}」`);
  });
  it("passes with full banner", () => {
    const ok = `${prototypeBanner.headline} ${prototypeBanner.notice} ${prototypeBanner.simTimeActivePrefix}2026/10/16（五）23:59`;
    expect(bannerProblems(ok, { simTimeDefault: false })).toEqual([]);
  });
});
