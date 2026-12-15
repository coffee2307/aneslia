import {Site as SoraSite} from "@/templates/creative-studio/src/components/Site";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {SovereignDemoRoute} from "@/components/sovereign/SovereignDemoRoute";
import type {SovereignSection} from "@/data/sovereign-site-registry";
import {getTemplate,templates} from "@/lib/templates";
const sections=["work","services","about","contact"] as const;
const soraSections=["pricing","process","journal","faq","booking","privacy","terms"] as const;
type Props={params:Promise<{slug:string;section:string}>};
export function generateStaticParams(){return templates.flatMap(t=>(t.slug==="creative-studio"?[...sections,...soraSections]:sections).map(section=>({slug:t.slug,section})));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug,section}=await params;const item=getTemplate(slug);
 return {title:(sections.find(s=>s===section)??"Website")+" — "+(item?.title??"Demo"),robots:{index:false,follow:false}};
}
export default async function DemoSectionPage({params}:Props){
 const {slug,section}=await params;
 if(slug==="creative-studio"&&soraSections.some(s=>s===section))return <SoraSite section={section as typeof soraSections[number]} basePath="/template-demos/creative-studio" assetBase="/sovereign/creative-studio"/>;
 if(!getTemplate(slug)||!sections.some(s=>s===section))notFound();
 return <SovereignDemoRoute slug={slug} section={section as SovereignSection}/>;
}
