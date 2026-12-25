import {notFound,redirect} from "next/navigation";
import {SovereignDemoRoute} from "@/components/sovereign/SovereignDemoRoute";
import {getTemplate,templates} from "@/lib/templates";
import type {Metadata} from "next";

type Props={params:Promise<{slug:string}>;searchParams:Promise<{embed?:string;lang?:string;rec?:string}>};
export function generateStaticParams(){return templates.filter(template=>template.slug!=="digital-creators").map(template=>({slug:template.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const item=getTemplate(slug);
 if(!item)return {title:"Không tìm thấy demo"};
 return {title:slug==="architecture-studio"?"FORMA — Spatial Atelier":slug==="creative-studio"?"SORA — Freight & Logistics":"Demo "+item.title+" — Aneslia Studio",description:item.description,robots:{index:false,follow:false}};
}
export default async function TemplateDemoPage({params,searchParams}:Props){
 const [{slug},{embed,lang,rec}]=await Promise.all([params,searchParams]);
 if(!getTemplate(slug))notFound();
 if(slug==="hospitality-booking"){redirect("/immersive/bep-chuyen/index.html?"+new URLSearchParams({lang:"vi",...(embed==="1"?{embed:"1"}:{}),...(rec==="1"?{rec:"1"}:{})}));}
 if(slug==="property-showcase"){redirect("/immersive/meridian/index.html?"+new URLSearchParams({lang:lang==="en"?"en":"vi",...(embed==="1"?{embed:"1"}:{}),...(rec==="1"?{rec:"1"}:{})}));}
 if(slug==="mellow-cafe"){redirect("/immersive/mellow/index.html?"+new URLSearchParams({lang:lang==="en"?"en":"vi",...(embed==="1"?{embed:"1"}:{})}));}
 if(slug==="wellness-clinic"){redirect("/immersive/an-nhien/index.html?"+new URLSearchParams({lang:lang==="en"?"en":"vi",...(embed==="1"?{embed:"1"}:{})}));}
 if(slug==="modern-corporate"){redirect("/immersive/my-kayyy/index.html?"+new URLSearchParams({lang:lang==="en"?"en":"vi",...(embed==="1"?{embed:"1"}:{})}));}
 if(slug==="creative-studio"){const q=new URLSearchParams();q.set("lang",lang==="en"?"en":"vi");if(rec==="1")q.set("rec","1");if(embed==="1")q.set("embed","1");redirect("/immersive/sora/index.html?"+q.toString());}
 if(slug==="saas-product"){const q=new URLSearchParams();if(lang==="vi"||lang==="en")q.set("lang",lang);if(embed==="1")q.set("embed","1");redirect("/immersive/qrio/index.html"+(q.size?"?"+q.toString():""));}
 if(slug==="auto-showroom"){redirect("/immersive/velar/index.html?"+new URLSearchParams({lang:lang==="en"?"en":"vi",...(embed==="1"?{embed:"1"}:{})}));}
 return <SovereignDemoRoute slug={slug} section="home" embedded={embed==="1"}/>;
}
