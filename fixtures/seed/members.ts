// client store 初始值：示範身分（工作計畫 §7.1）。全部為假資料（example.com）。PM2 補齊。
import type { MemberDTO } from "@/lib/data/types";

export const seedMembers: MemberDTO[] = [{ userId:"u_m_chang", displayName:"張雅婷", email:"chang.demo@example.com", emailConfirmedAt:"2026-10-01T12:00:00+08:00", phone:null },
{ userId:"u_m_wang", displayName:"王淑芬", email:"wang.shufen@example.com", emailConfirmedAt:"2026-10-01T12:00:00+08:00", phone:null },
{ userId:"u_m_chen", displayName:"陳柏宇", email:"chen.boyu@example.com", emailConfirmedAt:"2026-10-01T12:00:00+08:00", phone:null },
{ userId:"u_admin", displayName:"示範管理員", email:"admin@example.com", emailConfirmedAt:"2026-10-01T12:00:00+08:00", phone:null }];
