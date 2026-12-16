import {redirect} from "next/navigation";
export default async function Page({searchParams}:{searchParams:Promise<{lang?:string}>}){const p=await searchParams;redirect("/matcha/index.html?lang="+(p.lang==="en"?"en":"vi"));}
