import type { BrowserContext } from "@playwright/test";
import type { ProtoIdentity } from "../../lib/data/types";

export async function setCookies(context: BrowserContext, baseURL: string, cookies: Record<string, string>) {
  await context.addCookies(Object.entries(cookies).map(([name, value]) => ({ name, value, url: baseURL })));
}

export async function setIdentity(context: BrowserContext, baseURL: string, identity: ProtoIdentity) {
  await setCookies(context, baseURL, { proto_identity: identity });
}

export const ALL_IDENTITIES: ProtoIdentity[] = ["guest", "m_wang", "m_chen", "m_chang", "m_new", "admin"];
export const NON_ADMIN: ProtoIdentity[] = ["guest", "m_wang", "m_chen", "m_chang", "m_new"];

/** PM0 存在的殼頁（G-05／G-06／G-08／G-11／G-12 逐頁檢查） */
export const SHELL_PAGES = ["/", "/dev/shell", "/dev", "/dev/components", "/dev/host", "/dev/reset/done", "/dev/mailbox", "/dev/upload-probe", "/login", "/signup", "/auth/link-expired", "/wireframes", "/this-page-does-not-exist"];

export const SERVICE_QUOTE_PATH = "/services/order/S7Q2M9";
export const COMPANY_PAGES = ["/about", "/services", SERVICE_QUOTE_PATH];

/** 示範課程頁與最小購買流程（courses／checkout／orders） */
export const ATA_COURSE_ID = "6f1c2a90-3b7e-4d1a-9c55-0a7e2b4d8e01";
export const COURSE_PAGES = [
  "/courses",
  "/courses/academic-teaching-agent",
  "/courses/ai-writing-basics",
  `/checkout/course/${ATA_COURSE_ID}`,
  "/orders/K7Q2M9",
];
