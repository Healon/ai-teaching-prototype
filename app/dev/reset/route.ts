// TODO(PM1)：重設示範資料。實際清除在 client（lib/client-store）；此 Route Handler 只清 cookie 並導回。
export function GET() {
  return Response.json({ status: "todo", milestone: "PM1" }, { status: 501 });
}
