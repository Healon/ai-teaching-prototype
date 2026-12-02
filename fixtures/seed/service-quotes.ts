import type { ServiceQuoteDTO } from "@/lib/data/types";
import { seedMembers } from "./members";

export const seedServiceQuotes: ServiceQuoteDTO[] = [
  {
    code: "S7Q2M9", serviceId: "stats", amount: 1234,
    scheduleNote: "示意時段：線上諮詢 1 次，日期依回信確認。",
    buyerEmail: seedMembers.find(member => member.userId === "u_m_wang")!.email,
    expiresAt: "2026-10-24T23:59:59+08:00", status: "unused", orderCode: null,
  },
  {
    code: "S8Q3M2", serviceId: "coaching-spss", amount: 2345,
    scheduleNote: "示意時段：週六 10:00～13:00，上課地點見「關於我們」。",
    buyerEmail: seedMembers.find(member => member.userId === "u_m_chen")!.email,
    expiresAt: "2026-10-23T23:59:59+08:00", status: "used", orderCode: "S5K8BH",
  },
  {
    code: "S9Q4M3", serviceId: "ltc-advisory", amount: 3456,
    scheduleNote: "示意：線上諮詢 1 次，日期依回信確認。",
    buyerEmail: seedMembers.find(member => member.userId === "u_m_chang")!.email,
    expiresAt: "2026-10-08T23:59:59+08:00", status: "expired", orderCode: null,
  },
];
