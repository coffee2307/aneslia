import {redirect} from "next/navigation";
export default async function Page({searchParams}:{searchParams:Promise<{lang?:string;embed?:string}>}){const q=await searchParams;redirect("/meridian-experience/index.html?"+new URLSearchParams({lang:q.lang==="en"?"en":"vi",...(q.embed==="1"?{embed:"1"}:{})}));}
