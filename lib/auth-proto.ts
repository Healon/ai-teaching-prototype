/**
 * 原型版身分與權限（工作計畫 §4.2）：只讀 cookie，展示用，**不證明正式版的權限與安全**。
 * 伺服端專用。
 */
import "server-only";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { PROTO_NOW_COOKIE, resolveProtoNow } from "@/lib/clock";
import type { ProtoIdentity, RequestCtx } from "@/lib/data/types";
import { isAdminIdentity, isMemberIdentity, parseIdentity, PROTO_IDENTITY_COOKIE, userIdFor } from "@/lib/identity";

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
