import {notFound,redirect} from "next/navigation";
import {SovereignDemoRoute} from "@/components/sovereign/SovereignDemoRoute";
import {getTemplate,templates} from "@/lib/templates";
import type {Metadata} from "next";

type Props={params:Promise<{slug:string}>;searchParams:Promise<{embed?:string;lang?:string}>};
export function generateStaticParams(){return templates.filter(template=>template.slug!=="digital-creators").map(template=>({slug:template.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const item=getTemplate(slug);
 if(!item)return {title:"Không tìm thấy demo"};
 return {title:slug==="architecture-studio"?"Bespoke Architecture Studio":"Demo "+item.title+" — Athena Studio",description:item.description,robots:{index:false,follow:false}};
}
export default async function TemplateDemoPage({params,searchParams}:Props){
 const [{slug},{embed,lang}]=await Promise.all([params,searchParams]);
 if(!getTemplate(slug))notFound();
 if(slug==="saas-product"){const q=new URLSearchParams();if(lang==="vi"||lang==="en")q.set("lang",lang);if(embed==="1")q.set("embed","1");redirect("/immersive/qrio/index.html"+(q.size?"?"+q.toString():""));}
 return slug==="auto-showroom"?<>
  <link rel="preload" href="/models/mclaren-poster.webp?v=20261103" as="image" type="image/webp" fetchPriority="high"/>
  <link rel="preload" href="/models/mclaren.glb?v=20261029-p1-vecarz" as="fetch" type="model/gltf-binary" crossOrigin="anonymous" fetchPriority="high"/>
  <SovereignDemoRoute slug={slug} section="home" embedded={embed==="1"}/>
 </>:<SovereignDemoRoute slug={slug} section="home" embedded={embed==="1"}/>;
}
