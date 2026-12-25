import {notFound,redirect} from "next/navigation";
const sections=["work","services","about","contact","menu","shop","visit","booking","favorites","checkout","faq"] as const;
export function generateStaticParams(){return sections.map(section=>({section}));}
export default async function Page({params,searchParams}:{params:Promise<{section:string}>;searchParams:Promise<{lang?:string}>}){const [{section},q]=await Promise.all([params,searchParams]);if(!sections.some(s=>s===section))notFound();redirect("/matcha/index.html?"+new URLSearchParams({view:section==="booking"?"visit":section,lang:q.lang==="en"?"en":"vi"}));}
