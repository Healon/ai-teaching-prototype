import { describe, expect, it } from "vitest";
import { getRepos } from "@/lib/data/get-repos";
import type { RequestCtx } from "@/lib/data/types";
import { DEFAULT_PROTO_NOW } from "@/lib/clock";

const ctx: RequestCtx = { userId: null, now: DEFAULT_PROTO_NOW };
const repos = getRepos(ctx);
const ATA = "academic-teaching-agent";

describe("catalog fixtures（示範課程）", () => {
  it("lists published sample courses; unknown slug → null", async () => {
    const list = await repos.catalog.listCourses(ctx);
    expect(list.map((c) => c.slug)).toEqual([ATA, "ai-writing-basics"]);
    expect(await repos.catalog.getCourseBySlug(ctx, "nope")).toBeNull();
    expect(await repos.catalog.getCourseById(ctx, "nope")).toBeNull();
  });

  it("sample course: 6 lessons, 3 chapters covering every lesson exactly once, 90 示意分鐘", async () => {
    const course = await repos.catalog.getCourseBySlug(ctx, ATA);
    expect(course).not.toBeNull();
    const lessons = await repos.catalog.listLessons(ctx, course!.id);
    expect(lessons).toHaveLength(6);
    expect(lessons.map((l) => l.position)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(lessons.reduce((n, l) => n + (l.plannedMinutes ?? 0), 0)).toBe(90);
    const chapterIds = course!.chapters.flatMap((c) => c.lessonIds);
    expect(chapterIds.sort()).toEqual(lessons.map((l) => l.id).sort());
    expect(course!.price).toBe(2400);
    expect(course!.durationDays).toBe(90);
    expect(course!.trailer).not.toBeNull();
    expect(course!.trailer!.title).toBe("教學預告：沙漠救護訓練遊戲製作經過");
    expect(course!.trailer!.title).not.toContain("單元");
    expect(course!.previewVideo).toEqual({
      src: "/media/tccc-desert-making-of-5min.mp4",
      poster: "/media/tccc-desert-making-of-5min-poster.jpg",
      label: "教學預告：沙漠救護訓練遊戲製作經過",
    });
  });

  it("對照課沒有試看（001 AC-07）", async () => {
    const course = await repos.catalog.getCourseBySlug(ctx, "ai-writing-basics");
    expect(course?.trailer).toBeNull();
    expect(course?.previewVideo).toBeNull();
  });

  it("講師只有匿名槽位 A／B，且 fixture 文字不含講師姓名欄位", async () => {
    const course = await repos.catalog.getCourseBySlug(ctx, ATA);
    expect(course!.instructors).toEqual(["A", "B"]);
    expect(course!.placeholderFields).toContain("instructorBio");
  });
});

describe("demo orders", () => {
  it("createDemoOrder: fixed short code, snapshot, deadline = day 7 23:59:59", async () => {
    const course = (await repos.catalog.getCourseBySlug(ctx, ATA))!;
    const order = await repos.orders.createDemoOrder(ctx, course.id, { phone: "0912-345-678", termsAccepted: true });
    expect(order?.shortCode).toBe("K7Q2M9");
    expect(order?.paymentMethod).toBe("bank_transfer");
    expect(order?.termsConsentAt).toBe(ctx.now);
    expect(order?.termsVersion).toBe("placeholder");
    expect(order).not.toHaveProperty("phone");
    expect(order?.amountDueSnapshot).toBe(2400);
    expect(order?.durationDaysSnapshot).toBe(90);
    expect(order?.status).toBe("pending_payment");
    expect(order?.paymentDeadlineAt).toBe("2026-10-17T23:59:59+08:00");
    expect(order?.productTitleSnapshot).toContain("學術教學 Agent");
  });

  it("getDemoOrderByCode is case-insensitive; unknown / unknown course → null", async () => {
    expect((await repos.orders.getDemoOrderByCode(ctx, "k7q2m9"))?.shortCode).toBe("K7Q2M9");
    expect(await repos.orders.getDemoOrderByCode(ctx, "ZZZZZZ")).toBeNull();
    expect(await repos.orders.createDemoOrder(ctx, "nope", { phone: "0912-345-678", termsAccepted: true })).toBeNull();
  });

  it("payment info is fake placeholder data", async () => {
    const info = await repos.settings.getPaymentInfo(ctx);
    expect(info.accountNumber).toMatch(/^0000\d{8}$/);
    expect(info.accountName).toBe("示範有限公司");
  });
});

it("讀取短碼不捏造同意時間或版本", async () => {
  const order = await repos.orders.getDemoOrderByCode(ctx, "K7Q2M9");
  expect(order?.termsConsentAt).toBeNull();
  expect(order?.termsVersion).toBeNull();
});
it("付款方式僅一筆 bank_transfer", async () => {
  const methods = await repos.settings.listPaymentMethods(ctx);
  expect(methods).toHaveLength(1);
  expect(methods[0]?.id).toBe("bank_transfer");
});
it.each([
  { phone: "abc", termsAccepted: true },
  { phone: "0912-345-678", termsAccepted: false },
  { phone: "0912-345-678", termsAccepted: true, taxId: "123" },
  { phone: "0912-345-678", termsAccepted: true, taxId: "12345678", invoiceTitle: "" },
])("repo 拒絕無效輸入 %j", async (input) => {
  const course = (await repos.catalog.getCourseBySlug(ctx, ATA))!;
  await expect(repos.orders.createDemoOrder(ctx, course.id, input)).rejects.toThrow("Invalid checkout input");
});
it("結帳銀行描述來自 settings，且不含收款帳號", async () => {
  const [methods, payment] = await Promise.all([repos.settings.listPaymentMethods(ctx), repos.settings.getPaymentInfo(ctx)]);
  expect(methods[0]?.bank).toEqual({ payeeName: payment.accountName, bankName: payment.bankName, bankCode: payment.bankCode });
  expect(methods[0]?.bank).not.toHaveProperty("accountNumber");
});
