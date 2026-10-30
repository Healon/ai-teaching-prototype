import { NextResponse } from 'next/server';
function reset() {
 const response=new NextResponse(null,{status:303,headers:{Location:'/dev/reset/done'}});
 for(const name of ['proto_identity','proto_now','proto_host']) response.cookies.set(name,'',{path:'/',maxAge:0,sameSite:'lax'});
 return response;
}
export const POST=reset;
