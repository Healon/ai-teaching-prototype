import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { hostPanelAvailable, parseHostMode } from '@/lib/host-mode';

export async function POST(request: Request) {
  const jar = await cookies();
  if (!hostPanelAvailable(parseHostMode(process.env.PROTO_HOST_PANEL), jar.get('proto_host')?.value)) return new Response(null, { status: 403 });
  const value = (await request.formData()).get('branch');
  if (value !== 'a' && value !== 'b') return new Response(null, { status: 400 });
  const response = new NextResponse(null, { status: 303, headers: { Location: '/dev' } });
  response.cookies.set('proto_verify_branch', value, { path: '/', sameSite: 'lax', httpOnly: true });
  return response;
}
