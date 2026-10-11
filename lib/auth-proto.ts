/**
 * 原型版身分與權限（工作計畫 §4.2）：只讀 cookie，展示用，**不證明正式版的權限與安全**。
 * 伺服端專用。
 */
import "server-only";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { PROTO_NOW_COOKIE, resolveProtoNow } from "@/lib/clock";
import type { ProtoIdentity, RequestCtx } from "@/lib/data/types";

export const PROTO_IDENTITY_COOKIE = "proto_identity";

const IDENTITIES: readonly ProtoIdentity[] = ["guest", "m_wang", "m_chen", "m_chang", "m_new", "admin"];
const MEMBER_IDENTITIES: readonly ProtoIdentity[] = ["m_wang", "m_chen", "m_chang", "m_new"];

export function parseIdentity(value: string | undefined | null): ProtoIdentity {
  return IDENTITIES.find((id) => id === value) ?? "guest";
}

export function isMemberIdentity(identity: ProtoIdentity): boolean {
  return MEMBER_IDENTITIES.includes(identity);
}

export function isAdminIdentity(identity: ProtoIdentity): boolean {
  return identity === "admin";
}

/** 示範身分對應的 userId（PM2 起與 seed 會員對齊）。 */
export function userIdFor(identity: ProtoIdentity): string | null {
  return identity === "guest" ? null : `u_${identity}`;
}

export async function getIdentity(): Promise<ProtoIdentity> {
  const jar = await cookies();
  return parseIdentity(jar.get(PROTO_IDENTITY_COOKIE)?.value);
}

/** 由 cookie 建立 ctx：{ userId, now }。 */
export async function getRequestCtx(): Promise<RequestCtx & { identity: ProtoIdentity }> {
  const jar = await cookies();
  const identity = parseIdentity(jar.get(PROTO_IDENTITY_COOKIE)?.value);
  return { identity, userId: userIdFor(identity), now: resolveProtoNow(jar.get(PROTO_NOW_COOKIE)?.value) };
}

/** 會員區：未登入（訪客或管理員以外的非會員）導 /login?next=。 */
export async function requireMember(): Promise<ProtoIdentity> {
  const identity = await getIdentity();
  if (!isMemberIdentity(identity)) {
    const path = (await headers()).get("x-proto-path") ?? "/";
    redirect(`/login?next=${encodeURIComponent(path)}`);
  }
  return identity;
}

/** 管理區（G-07）：非管理員一律 404，不透露後台存在。 */
export async function requireAdmin(): Promise<ProtoIdentity> {
  const identity = await getIdentity();
  if (!isAdminIdentity(identity)) notFound();
  return identity;
}
