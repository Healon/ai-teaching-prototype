/** mock 實作：伺服端讀 fixtures。 */
import { bundles } from "@/fixtures/catalog/bundles";
import { courses } from "@/fixtures/catalog/courses";
import { lessons } from "@/fixtures/catalog/lessons";
import { demoOrderCodes } from "@/fixtures/seed/orders";
import { demoPaymentInfo } from "@/fixtures/seed/payment-info";
import { paymentDeadlineAt } from "@/lib/rules";
import type { Repos } from "../repos";
import type { CourseDTO, OrderDTO, RequestCtx } from "../types";

function buildDemoOrder(ctx: RequestCtx, course: CourseDTO, shortCode: string): OrderDTO {
  return {
    id: `demo-${shortCode}`,
    shortCode,
    userId: ctx.userId ?? "guest",
    kind: "course",
    courseId: course.id,
    bundleId: null,
    amountDueSnapshot: course.price,
    durationDaysSnapshot: course.durationDays,
    productTitleSnapshot: `${course.title}：${course.subtitle}`,
    status: "pending_payment",
    createdAt: ctx.now,
    paymentDeadlineAt: paymentDeadlineAt(ctx.now),
    approvedAt: null,
    closedAt: null,
  };
}

export function createMockRepos(): Repos {
  const published = () => courses.filter((c) => c.status === "published");
  return {
    catalog: {
      async listCourses() {
        return published();
      },
      async getCourseBySlug(_ctx, slug) {
        return published().find((c) => c.slug === slug) ?? null;
      },
      async getCourseById(_ctx, id) {
        return published().find((c) => c.id === id) ?? null;
      },
      async listLessons(_ctx, courseId) {
        return lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.position - b.position);
      },
      async getBundleBySlug(_ctx, slug) {
        return bundles.find((b) => b.slug === slug) ?? null;
      },
    },
    orders: {
      async createDemoOrder(ctx, courseId) {
        const course = published().find((c) => c.id === courseId);
        const code = demoOrderCodes[courseId];
        return course && code ? buildDemoOrder(ctx, course, code) : null;
      },
      async getDemoOrderByCode(ctx, shortCode) {
        const entry = Object.entries(demoOrderCodes).find(([, code]) => code === shortCode.toUpperCase());
        const course = entry ? published().find((c) => c.id === entry[0]) : undefined;
        return course && entry ? buildDemoOrder(ctx, course, entry[1]) : null;
      },
    },
    settings: {
      async getPaymentInfo() {
        return demoPaymentInfo;
      },
    },
  };
}
