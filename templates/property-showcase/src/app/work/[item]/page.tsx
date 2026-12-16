import {notFound,redirect} from "next/navigation";
import {Site} from "../../../components/Site";
export function generateStaticParams(){return [1,2,3,4,5,6].map(item=>({item:String(item)}));}
export default async function Detail({params,searchParams}:{params:Promise<{item:string}>;searchParams:Promise<{lang?:string;embed?:string}>}){const {item}=await params;if(!["1","2","3","4","5","6"].includes(item))notFound();if(item==="1"){const q=await searchParams;redirect("/meridian-experience/index.html?"+new URLSearchParams({lang:q.lang==="en"?"en":"vi",view:"listing",...(q.embed==="1"?{embed:"1"}:{})}));}return <Site section="detail" itemIndex={Number(item)}/>;}
