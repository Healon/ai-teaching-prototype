// client store 初始值：示範身分（工作計畫 §7.1）。全部為假資料（example.com）。PM2 補齊。
import type { MemberDTO } from "@/lib/data/types";

export const seedMembers: MemberDTO[] = [{ userId:"u_m_chang", displayName:"張雅婷", email:"chang.demo@example.com", emailConfirmedAt:"2026-10-01T12:00:00+08:00", phone:null }];
