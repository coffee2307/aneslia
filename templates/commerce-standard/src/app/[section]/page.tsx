import {notFound} from "next/navigation";
import {Site} from "../../components/Site";
const sections=["work","services","about","contact","pricing","menu"] as const;
export function generateStaticParams(){return sections.map(section=>({section}));}
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!sections.includes(section as typeof sections[number]))notFound();return <Site section={(section==="pricing"?"services":section==="menu"?"work":section) as "work"|"services"|"about"|"contact"}/>;}
