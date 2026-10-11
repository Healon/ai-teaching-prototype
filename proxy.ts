import { NextResponse, type NextRequest } from "next/server";

// 把目前路徑交給伺服端（requireMember() 組 /login?next= 用）。
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-proto-path", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
