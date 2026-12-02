/** mock 實作：伺服端讀 fixtures。 */
import { bundles } from "@/fixtures/catalog/bundles";
import { courses } from "@/fixtures/catalog/courses";
import { lessons } from "@/fixtures/catalog/lessons";
import { companyContent } from "@/fixtures/company";
import { seedMembers } from "@/fixtures/seed/members";
import { seedServiceQuotes } from "@/fixtures/seed/service-quotes";
import { seedMails } from "@/fixtures/seed/mails";
import { seedGrants } from "@/fixtures/seed/grants";
import { seedProgress } from "@/fixtures/seed/progress";
import { demoOrderCodes, seedOrders, orderStateSeeds, seedSubmissions, seedEvidenceFiles, seedMemberNotes } from "@/fixtures/seed/orders";
import { companyOrganizerInfo } from "@/fixtures/seed/organizer";
import { demoPaymentInfo } from "@/fixtures/seed/payment-info";
import { checkoutCopy, courseCopy, TERMS_VERSION } from "@/lib/copy";
import { validateCheckoutInput, type CheckoutInput } from "@/lib/rules/checkout";
import { paymentDeadlineAt } from "@/lib/rules";
import { serviceProductGroups } from "@/lib/rules/service-order";
import { createMockServiceQuotes } from "./service-quotes";
import type { Repos } from "../repos";
import type { CourseDTO, OrderDTO, RequestCtx } from "../types";

function buildDemoOrder(ctx: RequestCtx, course: CourseDTO, shortCode: string, consent?: CheckoutInput): OrderDTO {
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
    paymentMethod: "bank_transfer",
    termsConsentAt: consent?.termsAccepted === true ? ctx.now : null,
    termsVersion: consent?.termsAccepted === true ? TERMS_VERSION : null,
  };
}

const courseOrders = [...seedOrders, ...orderStateSeeds];
const serviceTitles = new Map(serviceProductGroups(companyContent.services).flatMap(({ items }) => items.map(item => [item.id, item.title] as const)));
const reservedOrderCodes = new Set([
  ...Object.values(demoOrderCodes),
  ...courseOrders.map(order => order.shortCode),
  ...seedServiceQuotes.flatMap(quote => quote.orderCode ? [quote.orderCode] : []),
]);
const service = createMockServiceQuotes(serviceTitles, reservedOrderCodes);

export function createMockRepos(): Repos {
  const published = () => courses.filter((c) => c.status === "published");
  return {
    seed: { async get() { return {version:"pm1-v1", members:seedMembers, orders:seedOrders, grants:seedGrants, progress:seedProgress, mails:seedMails}; } },
    company: { async get() { return companyContent; } },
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
    quotes: service.quotes,
    orders: {
      async getOrderDetailByCode(ctx, shortCode) {
        const code = shortCode.toUpperCase();
        const built = await this.getDemoOrderByCode(ctx, code);
        const order = built ?? courseOrders.find(o => o.shortCode === code) ?? service.getOrder(ctx, code);
        if (!order) return null;
        const latestSubmission = seedSubmissions.filter(s => s.orderId === order.id && s.supersededAt === null).sort((a,b) => b.version - a.version)[0] ?? null;
        const evidence = seedEvidenceFiles.find(f => f.id === latestSubmission?.evidenceFileId) ?? null;
        return { order, latestSubmission, evidence, memberNote: seedMemberNotes[order.id] ?? null, restoredByBankProof: evidence?.source === "bank_proof" };
      },
      async createDemoOrder(ctx, courseId, input) {
        const result = validateCheckoutInput(input);
        if (!result.ok) throw new Error("Invalid checkout input");
        const course = published().find((c) => c.id === courseId);
        const code = demoOrderCodes[courseId];
        return course && code ? buildDemoOrder(ctx, course, code, result.value) : null;
      },
      async createServiceOrder(ctx, quoteCode, input) { return service.createOrder(ctx, quoteCode, input); },
      async getDemoOrderByCode(ctx, shortCode) {
        const entry = Object.entries(demoOrderCodes).find(([, code]) => code === shortCode.toUpperCase());
        const course = entry ? published().find((c) => c.id === entry[0]) : undefined;
        return course && entry ? buildDemoOrder(ctx, course, entry[1]) : null;
      },
    },
    settings: {
      async getOrganizerInfo() { return companyOrganizerInfo; },
      async listPaymentMethods() {
        return [{ id: "bank_transfer", bank: { payeeName: demoPaymentInfo.accountName, bankName: demoPaymentInfo.bankName, bankCode: demoPaymentInfo.bankCode }, label: "銀行轉帳", checkoutSummary: checkoutCopy.paymentNotice, steps: [...courseCopy.steps], ctaLabel: checkoutCopy.submit, afterCreate: "建立訂單後，會在訂單頁顯示。", invoiceMode: "manual_taxid" }];
      },
      async getPaymentInfo() {
        return demoPaymentInfo;
      },
    },
  };
}
