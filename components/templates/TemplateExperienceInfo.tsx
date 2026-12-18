"use client";
import {Suspense,useEffect} from "react";
import {usePathname,useSearchParams} from "next/navigation";
type PopupAPI={mount:(slug:string)=>Promise<void>;unmount:()=>void};
declare global{interface Window{AnesliaDemoInfo?:PopupAPI}}
let loading:Promise<void>|undefined;
function load(){if(window.AnesliaDemoInfo)return Promise.resolve();return loading??=new Promise<void>((resolve,reject)=>{const s=document.createElement("script");s.src="/athena-demo-info.js?v=5";s.onload=()=>resolve();s.onerror=()=>{loading=undefined;s.remove();reject(new Error("Popup unavailable"))};document.head.append(s)})}
function SharedPopup({slug}:{slug:string}){
 const path=usePathname(),params=useSearchParams(),query=params.toString();
 useEffect(()=>{let alive=true;load().then(()=>{if(alive)void window.AnesliaDemoInfo?.mount(slug)}).catch(console.warn);return()=>{alive=false;window.AnesliaDemoInfo?.unmount()}},[slug,path,query]);return null;
}
export function TemplateExperienceInfo({slug}:{slug:string}){return <Suspense fallback={null}><SharedPopup slug={slug}/></Suspense>}
