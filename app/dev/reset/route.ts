import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
async function reset(request:Request) {
 if(new URL(request.url).searchParams.has('consume')) {
  const pending=(await cookies()).get('proto_reset_pending')?.value==='1';
  const response=new NextResponse(null,{status:pending?204:403});
  response.cookies.set('proto_reset_pending','',{path:'/',maxAge:0,httpOnly:true,sameSite:'lax'});
  return response;
 }
 const response=new NextResponse(null,{status:303,headers:{Location:'/dev/reset/done'}});
 for(const name of ['proto_identity','proto_now','proto_host','proto_signup','proto_verify_branch']) response.cookies.set(name,'',{path:'/',maxAge:0,sameSite:'lax',httpOnly:name==='proto_signup'||name==='proto_verify_branch'});
 response.cookies.set('proto_reset_pending','1',{path:'/',maxAge:60,httpOnly:true,sameSite:'lax'});
 return response;
}
export const POST=reset;
