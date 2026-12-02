export const SERVICE_SESSION_COOKIE = "proto_service_session";
export const serviceSessionCookieOptions = { path: "/", httpOnly: true, sameSite: "lax" } as const;

export function parseServiceSession(value?: string) {
  return value && /^[a-f0-9-]{36}$/.test(value) ? value : undefined;
}
