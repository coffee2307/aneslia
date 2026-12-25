import {Site as HospitalityBookingSite} from "@/templates/hospitality-booking/src/components/Site";
import {VelarInlineModel} from "@/components/immersive/Velar3DStudio";
import "@/app/velar-3d-studio.css";
import {notFound,redirect} from "next/navigation";
import type {Metadata} from "next";
import {SovereignDemoRoute} from "@/components/sovereign/SovereignDemoRoute";
import type {SovereignSection} from "@/data/sovereign-site-registry";
import {getTemplate,templates} from "@/lib/templates";
const sections=["work","services","about","contact"] as const;
const velarSections=["overview","config","booking","model-frame"] as const;
const annSections=["shop","booking","journal","care","checkout","bespoke"] as const;
const kaySections=["menu","booking","visit"] as const;
const mellowSections=["menu","shop","visit","booking","favorites","checkout","faq"] as const;
const soraSections=["pricing","process","journal","faq","booking","privacy","terms"] as const;
type Props={params:Promise<{slug:string;section:string}>;searchParams:Promise<{lang?:string;embed?:string}>};
export function generateStaticParams(){return templates.flatMap(t=>(t.slug==="hospitality-booking"?[...sections,"booking"]:t.slug==="commerce-standard"?[...sections,"pricing","menu"]:t.slug==="mellow-cafe"?[...sections,...mellowSections]:t.slug==="creative-studio"?[...sections,...soraSections]:t.slug==="modern-corporate"?[...sections,...kaySections]:t.slug==="wellness-clinic"?[...sections,...annSections]:t.slug==="auto-showroom"?[...sections,...velarSections]:sections).map(section=>({slug:t.slug,section})));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug,section}=await params;const item=getTemplate(slug);
 return {title:(sections.find(s=>s===section)??"Website")+" — "+(item?.title??"Demo"),robots:{index:false,follow:false}};
}
export default async function DemoSectionPage({params,searchParams}:Props){
 const {slug,section}=await params;
 if(slug==="mellow-cafe"&&[...sections,...mellowSections].some(s=>s===section)){const p=await searchParams;redirect("/immersive/mellow/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:section==="booking"?"visit":section,...(p.embed==="1"?{embed:"1"}:{})}));}
 if(slug==="auto-showroom"&&section==="model-frame")return <VelarInlineModel/>;
 if(slug==="auto-showroom"&&section==="3d"){const p=await searchParams;redirect("/immersive/velar/index.html?lang="+(p.lang==="en"?"en":"vi")+"&view=overview#velar-inline-track");}
 if(slug==="auto-showroom"&&[...sections,...velarSections].some(s=>s===section)){const p=await searchParams;redirect("/immersive/velar/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:section,...(p.embed==="1"?{embed:"1"}:{})}));}
 if(slug==="wellness-clinic"&&[...sections,...annSections].some(s=>s===section)){const p=await searchParams;redirect("/immersive/an-nhien/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:section,...(p.embed==="1"?{embed:"1"}:{})}));}
 if(slug==="modern-corporate"&&[...sections,...kaySections].some(s=>s===section)){const p=await searchParams;redirect("/immersive/my-kayyy/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:section==="contact"?"visit":section,...(p.embed==="1"?{embed:"1"}:{})}));}
 if(slug==="creative-studio"&&[...sections,...soraSections].some(s=>s===section)){const p=await searchParams;redirect("/immersive/sora/index.html?"+new URLSearchParams({lang:p.lang==="en"?"en":"vi",view:section,...(p.embed==="1"?{embed:"1"}:{})}));}
 if(slug==="commerce-standard"&&(section==="pricing"||section==="menu"))return <SovereignDemoRoute slug={slug} section={section==="pricing"?"services":"work"}/>;
 if(slug==="hospitality-booking"&&section==="booking")return <HospitalityBookingSite section="booking" basePath="/template-demos/hospitality-booking" assetBase="/sovereign/hospitality-booking"/>;
 if(!getTemplate(slug)||!sections.some(s=>s===section))notFound();
 return <SovereignDemoRoute slug={slug} section={section as SovereignSection}/>;
}
