import {NextResponse} from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export function GET(){
 return NextResponse.json({status:"ok",service:"athena-public-site",...(process.env.NEXT_PUBLIC_ATHENA_STUDIO_ONLY==="true"?{profile:"STUDIO_ONLY"}:{})},{
  status:200,headers:{"Cache-Control":"no-store"}});
}
