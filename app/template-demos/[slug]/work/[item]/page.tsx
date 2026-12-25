import {notFound,redirect} from "next/navigation";
import type {Metadata} from "next";
import {SovereignDemoRoute} from "@/components/sovereign/SovereignDemoRoute";
import {getTemplate,templates} from "@/lib/templates";
type Props={params:Promise<{slug:string;item:string}>;searchParams:Promise<{lang?:string;embed?:string}>};
export function generateStaticParams(){return templates.flatMap(t=>Array.from({length:t.slug==="hospitality-booking"?8:t.slug==="wellness-clinic"?18:(t.slug==="creative-studio"||t.slug==="pet-store"||t.slug==="property-showcase")?6:t.slug==="commerce-standard"?5:3},(_,i)=>({slug:t.slug,item:String(i+1)})));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug,item}=await params;const t=getTemplate(slug);
 return {title:(t?.title??"Demo")+" — Nội dung "+item,robots:{index:false,follow:false}};
}
export default async function DemoDetailPage({params,searchParams}:Props){
 const {slug,item}=await params;
 const max=slug==="hospitality-booking"?8:slug==="wellness-clinic"?18:(slug==="creative-studio"||slug==="pet-store"||slug==="property-showcase")?6:slug==="commerce-standard"?5:3;
 if(!getTemplate(slug)||!Number.isInteger(Number(item))||Number(item)<1||Number(item)>max)notFound();
 if(slug==="property-showcase"&&Number(item)===1){const p=await searchParams;redirect("/immersive/meridian/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:"listing",...(p.embed==="1"?{embed:"1"}:{})}));}
 if(slug==="auto-showroom"){const p=await searchParams;redirect("/immersive/velar/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:"detail",item}));}
 if(slug==="wellness-clinic"){const p=await searchParams;redirect("/immersive/an-nhien/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:"detail",item}));}
 if(slug==="modern-corporate"){const p=await searchParams;redirect("/immersive/my-kayyy/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:"menu"}));}
 if(slug==="creative-studio"){const p=await searchParams;redirect("/immersive/sora/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:"detail",item}));}
 return <SovereignDemoRoute slug={slug} section="detail" itemIndex={Number(item)}/>;
}
