/** 本機 Next 程序內的報價與建單紀錄，以示範瀏覽器的 cookie 分開。 */
import { randomInt } from "node:crypto";
import { seedServiceQuotes } from "@/fixtures/seed/service-quotes";
import type { RequestCtx, ServiceOrderDTO, ServiceQuoteDTO, MockMailDTO } from "../types";
import type { ServiceQuotesRepo } from "../repos";
import { buildServiceQuoteMail, createServiceOrder, serviceQuoteStatus, validateServiceQuote } from "@/lib/rules/service-order";
import type { CheckoutInput } from "@/lib/rules/checkout";

interface ServiceSession {
  quotes: Map<string, ServiceQuoteDTO>;
  orders: Map<string, ServiceOrderDTO>;
  mails: MockMailDTO[];
}

// Next 的頁面和 Server Action 可能進入不同 bundle，共用同一個程序的 mock 資料。
const processState = globalThis as typeof globalThis & { protoServiceSessions?: Map<string, ServiceSession> };
const sessions = (processState.protoServiceSessions ??= new Map<string, ServiceSession>());
const alphabet = "23456789ABCDEFGHJKMNPQRSTVWXYZ";

function makeCode(inUse: (code: string) => boolean) {
  let code: string;
  do {
    code = Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]!).join("");
  } while (inUse(code));
  return code;
}

export function createMockServiceQuotes(titles: Map<string, string>, reservedOrderCodes: Set<string>) {
  function getSession(ctx: RequestCtx) {
    return ctx.serviceSessionId ? sessions.get(ctx.serviceSessionId) : undefined;
  }

  function getWritableSession(ctx: RequestCtx) {
    if (!ctx.serviceSessionId) return null;
    const existing = sessions.get(ctx.serviceSessionId);
    if (existing) return existing;
    const created: ServiceSession = { quotes: new Map(), orders: new Map(), mails: [] };
    sessions.set(ctx.serviceSessionId, created);
    return created;
  }

  function getQuote(ctx: RequestCtx, code: string) {
    const normalized = code.toUpperCase();
    const quote = getSession(ctx)?.quotes.get(normalized) ?? seedServiceQuotes.find(row => row.code === normalized);
    return quote ? { ...quote, status: serviceQuoteStatus(quote, ctx.now) } : null;
  }

  const quotes: ServiceQuotesRepo = {
    async getByCode(ctx, code) { return getQuote(ctx, code); },
    async list(ctx) {
      if (ctx.userId !== "u_admin") return [];
      const codes = new Set([...seedServiceQuotes.map(quote => quote.code), ...(getSession(ctx)?.quotes.keys() ?? [])]);
      return [...codes].map(code => getQuote(ctx, code)!);
    },
    async create(ctx, input) {
      if (ctx.userId !== "u_admin" || !ctx.serviceSessionId) return { ok: false, errors: [] };
      const title = titles.get(input.serviceId);
      const result = validateServiceQuote(ctx, input, title !== undefined);
      if (!result.ok) return result;
      const session = getWritableSession(ctx)!;
      const code = makeCode(candidate => getQuote(ctx, candidate) !== null);
      const quote: ServiceQuoteDTO = { ...result.value, code, status: "unused", orderCode: null };
      const mail = buildServiceQuoteMail(quote, title!, ctx.now);
      session.quotes.set(code, quote);
      session.mails.unshift(mail);
      return { ok: true, quote: { ...quote } };
    },
    async listMails(ctx, email) {
      return (getSession(ctx)?.mails ?? []).filter(mail => ctx.userId === "u_admin" || mail.to === email);
    },
    async reset(ctx) {
      if (ctx.serviceSessionId) sessions.delete(ctx.serviceSessionId);
    },
  };

  function createOrder(ctx: RequestCtx, code: string, input: CheckoutInput) {
    const quote = getQuote(ctx, code);
    const title = quote ? titles.get(quote.serviceId) : undefined;
    if (!ctx.serviceSessionId || !quote || !title) return null;
    const session = getSession(ctx);
    const orderCode = makeCode(candidate => reservedOrderCodes.has(candidate) || Boolean(session?.orders.has(candidate)));
    const order = createServiceOrder(ctx, quote, title, orderCode, input);
    if (!order) return null;
    // 檢查、用掉報價與寫入訂單之間沒有 await，兩次送出只會成功一次。
    const writable = getWritableSession(ctx)!;
    writable.orders.set(orderCode, order);
    writable.quotes.set(quote.code, { ...quote, status: "used", orderCode });
    return { ...order };
  }

  const used = seedServiceQuotes.find(quote => quote.status === "used")!;
  const seedOrderCtx = { userId: "u_m_chen", now: "2026-10-09T10:00:00+08:00" };
  const built = createServiceOrder(seedOrderCtx, { ...used, status: "unused" }, titles.get(used.serviceId)!, used.orderCode!, {
    phone: "0912345678", termsAccepted: true,
  })!;
  const seedOrder: ServiceOrderDTO = { ...built, status: "approved", approvedAt: "2026-10-10T12:00:00+08:00" };

  return {
    quotes,
    createOrder,
    getOrder(ctx: RequestCtx, code: string) {
      const order = getSession(ctx)?.orders.get(code) ?? (code === seedOrder.shortCode ? seedOrder : null);
      return order ? { ...order } : null;
    },
  };
}
