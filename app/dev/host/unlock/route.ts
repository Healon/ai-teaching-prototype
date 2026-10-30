import { NextResponse } from 'next/server';
import { parseHostMode } from '@/lib/host-mode';
export async function POST(request:Request) {
 const form=await request.formData();
 const configured=process.env.PROTO_HOST_CODE;
 const success=parseHostMode(process.env.PROTO_HOST_PANEL)!=='off'&&Boolean(configured)&&form.get('code')===configured;
 const response=new NextResponse(null,{status:303,headers:{Location:success?'/dev':'/dev/host?error=1'}});
 if(success) response.cookies.set('proto_host','unlocked',{httpOnly:true,sameSite:'lax',path:'/'});
 return response;
}
