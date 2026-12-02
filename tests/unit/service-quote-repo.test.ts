import { describe, expect, it } from "vitest";
import { DEFAULT_PROTO_NOW } from "@/lib/clock";
import { getRepos } from "@/lib/data/get-repos";
import { seedMembers } from "@/fixtures/seed/members";

const admin = { userId: "u_admin", now: DEFAULT_PROTO_NOW, serviceSessionId: "test-quotes" };
const member = { ...admin, userId: seedMembers[1]!.userId };
const buyerEmail = seedMembers[1]!.email;
const input = { serviceId: "stats", amount: "1,234", scheduleNote: "示意時段", buyerEmail, expiresOn: "2026-10-12" };
const checkout = { phone: "0912345678", termsAccepted: true };

describe("示範報價 repo", () => {
  it("提供可用、已用、已過期的種子報價及已用報價的訂單", async () => {
    const ctx = { ...admin, serviceSessionId: "quote-seeds" };
    const repos = getRepos(ctx);
    const seeds = await repos.quotes.list(ctx);
    expect(seeds.map((quote) => quote.status)).toEqual(["unused", "used", "expired"]);
    expect((await repos.orders.getOrderDetailByCode(ctx, seeds[1]!.orderCode!))?.order.kind).toBe("service");
    for (const quote of seeds.slice(1)) {
      expect(await repos.orders.createServiceOrder(ctx, quote.code, checkout)).toBeNull();
    }
    const later = { ...ctx, now: "2026-11-01T00:00:00+08:00" };
    expect((await repos.quotes.getByCode(later, seeds[0]!.code))?.status).toBe("expired");
  });

  it("只有示範管理員可建立報價，通知交給示範收件匣", async () => {
    const repos = getRepos(admin);
    expect((await repos.quotes.create(member, input)).ok).toBe(false);
    const result = await repos.quotes.create(admin, input);
    expect(result.ok).toBe(true);
    if (!result.ok) throw Error("expected demo quote");
    expect(result.quote).toMatchObject({ buyerEmail, expiresAt: "2026-10-12T23:59:59+08:00", status: "unused" });
    expect(await getRepos(member).quotes.getByCode(member, result.quote.code.toLowerCase())).toEqual(result.quote);
    const [mail] = await repos.quotes.listMails(member, buyerEmail);
    expect(mail).toMatchObject({ to: buyerEmail, eventType: "service_quote", at: admin.now, cta: { href: `/services/order/${result.quote.code}` } });
    expect(mail).toMatchObject({ sender: "仁品創課", subject: "【報價通知】仁品創課｜服務：統計諮詢" });
    expect(mail?.subject).not.toContain("示範課程網");
    expect(mail?.bodyBlocks.join(" ")).toContain("NT$ 1,234（示意金額）");
    expect(await repos.quotes.listMails(member, seedMembers[0]!.email)).toEqual([]);
    expect(await repos.quotes.getByCode({ ...member, serviceSessionId: "other-browser" }, result.quote.code)).toBeNull();
  });

  it("拒絕無效內容與其他金額，保留同日到期的報價", async () => {
    const ctx = { ...admin, serviceSessionId: "quote-validation" };
    const repos = getRepos(ctx);
    const invalid = await repos.quotes.create(ctx, {
      serviceId: "missing", amount: "2400", scheduleNote: " ", buyerEmail: "student@example.org", expiresOn: "2026-02-30",
    });
    expect(invalid).toMatchObject({ ok: false, errors: [
      { field: "serviceId" }, { field: "amount" }, { field: "scheduleNote" }, { field: "buyerEmail" }, { field: "expiresOn" },
    ] });
    const today = await repos.quotes.create(ctx, { ...input, expiresOn: "2026-10-10" });
    expect(today).toMatchObject({ ok: true, quote: { expiresAt: "2026-10-10T23:59:59+08:00" } });
  });

  it("同一報價併發只建一單，重設只清自己的瀏覽器", async () => {
    const ctx = { ...member, serviceSessionId: "quote-consumption" };
    const repos = getRepos(ctx);
    const [seed] = await repos.quotes.list({ ...ctx, userId: admin.userId });
    const code = seed!.code;
    expect(await repos.orders.createServiceOrder(ctx, "", checkout)).toBeNull();
    const orders = await Promise.all([repos.orders.createServiceOrder(ctx, code, checkout), getRepos(ctx).orders.createServiceOrder(ctx, code, checkout)]);
    expect(orders.filter(Boolean)).toHaveLength(1);
    const order = orders.find(Boolean)!;
    expect(await repos.quotes.getByCode(ctx, code)).toMatchObject({ status: "used", orderCode: order.shortCode });
    expect((await repos.orders.getOrderDetailByCode(ctx, order.shortCode))?.order).toEqual(order);
    const other = { ...ctx, serviceSessionId: "other-browser" };
    expect(await repos.orders.getOrderDetailByCode(other, order.shortCode)).toBeNull();
    expect((await repos.quotes.getByCode(other, code))?.status).toBe("unused");
    await repos.quotes.reset(ctx);
    expect(await repos.orders.getOrderDetailByCode(ctx, order.shortCode)).toBeNull();
  });
});
