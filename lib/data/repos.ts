/**
 * Repo 介面（工作計畫 §4.2）：每個方法帶 ctx；方法簽名與技計 Server Action 對齊，
 * 讓正式版改寫限縮在容器層。PM0 只定義公開目錄；會員狀態類 repo 於 PM2～PM5 擴充。
 */
import type { ServiceQuoteInput, ServiceQuoteResult } from "@/lib/rules/service-order";
import type { CheckoutInput } from "@/lib/rules/checkout";
import type { BundleDTO, CompanyContentDTO, OrderDetailDTO, OrganizerInfoDTO, CourseDTO, LessonDTO, OrderDTO, PaymentInfoDTO, PaymentMethodDTO, RequestCtx, SeedBundle, MockMailDTO, ServiceOrderDTO, ServiceQuoteDTO } from "./types";

export interface CatalogRepo {
  listCourses(ctx: RequestCtx): Promise<CourseDTO[]>;
  getCourseBySlug(ctx: RequestCtx, slug: string): Promise<CourseDTO | null>;
  getCourseById(ctx: RequestCtx, id: string): Promise<CourseDTO | null>;
  listLessons(ctx: RequestCtx, courseId: string): Promise<LessonDTO[]>;
  getBundleBySlug(ctx: RequestCtx, slug: string): Promise<BundleDTO | null>;
}

/**
 * 訂單（PM3 前的最小版）：原型不保存訂單，建立訂單回傳固定示範短碼；
 * 訂單時間以 ctx.now 為成立時間，付款截止由 lib/rules 計算。
 */
export interface OrdersRepo {
  getOrderDetailByCode(ctx: RequestCtx, shortCode: string): Promise<OrderDetailDTO | null>;
  createDemoOrder(ctx: RequestCtx, courseId: string, input: CheckoutInput): Promise<OrderDTO | null>;
  createServiceOrder(ctx: RequestCtx, quoteCode: string, input: CheckoutInput): Promise<ServiceOrderDTO | null>;
  getDemoOrderByCode(ctx: RequestCtx, shortCode: string): Promise<OrderDTO | null>;
}

export interface ServiceQuotesRepo {
  getByCode(ctx: RequestCtx, code: string): Promise<ServiceQuoteDTO | null>;
  list(ctx: RequestCtx): Promise<ServiceQuoteDTO[]>;
  create(ctx: RequestCtx, input: ServiceQuoteInput): Promise<ServiceQuoteResult>;
  listMails(ctx: RequestCtx, email: string | null): Promise<MockMailDTO[]>;
  reset(ctx: RequestCtx): Promise<void>;
}

export interface SettingsRepo {
  getOrganizerInfo(ctx: RequestCtx): Promise<OrganizerInfoDTO>;
  listPaymentMethods(ctx: RequestCtx): Promise<PaymentMethodDTO[]>;
  /** 收款資訊：只供建立訂單後的訂單頁使用（OD-14）。 */
  getPaymentInfo(ctx: RequestCtx): Promise<PaymentInfoDTO>;
}

export interface Repos {
  seed: { get(ctx: RequestCtx): Promise<SeedBundle> };
  catalog: CatalogRepo;
  company: { get(ctx: RequestCtx): Promise<CompanyContentDTO> };
  orders: OrdersRepo;
  quotes: ServiceQuotesRepo;
  settings: SettingsRepo;
}
