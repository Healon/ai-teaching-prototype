/** 示範身分純函式（可在任何環境使用；cookie 讀取在 lib/auth-proto.ts）。 */
import type { ProtoIdentity } from "@/lib/data/types";

export const PROTO_IDENTITY_COOKIE = "proto_identity";

const IDENTITIES: readonly ProtoIdentity[] = ["guest", "m_wang", "m_chen", "m_chang", "m_new", "admin"];
const MEMBER_IDENTITIES: readonly ProtoIdentity[] = ["m_wang", "m_chen", "m_chang", "m_new"];

export function parseIdentity(value: string | undefined | null): ProtoIdentity {
  return IDENTITIES.find((id) => id === value) ?? "guest";
}

export function isMemberIdentity(identity: ProtoIdentity): boolean {
  return MEMBER_IDENTITIES.includes(identity);
}

/** G-07：只有示範管理員可進 /admin。 */
export function isAdminIdentity(identity: ProtoIdentity): boolean {
  return identity === "admin";
}

/** 示範身分對應的 userId（PM2 起與 seed 會員對齊）。 */
export function userIdFor(identity: ProtoIdentity): string | null {
  return identity === "guest" ? null : `u_${identity}`;
}
