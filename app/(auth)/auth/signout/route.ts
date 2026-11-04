import { NextResponse } from "next/server";

export async function POST() {
  const response = new NextResponse(null, { status: 303, headers: { Location: "/?signedOut=1" } });
  response.cookies.set("proto_identity", "", { path: "/", sameSite: "lax", maxAge: 0 });
  return response;
}
