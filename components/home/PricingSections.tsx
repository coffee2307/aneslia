"use client";
import {useEffect,useState,type ReactNode} from "react";
const sections=[{id:"website",label:"Website",hash:"#website-packages"},{id:"care",label:"Nâng cấp",hash:"#maintenance-pricing"},{id:"ai",label:"AI",hash:"#ai-pricing"}] as const;
type Group=typeof sections[number]["id"];
function groupForHash(hash:string):Group{return hash==="#maintenance-pricing"?"care":hash==="#ai-pricing"||hash==="#ai-monthly-pricing"?"ai":"website"}
export function PricingSections({website,care,ai}:{website:ReactNode;care:ReactNode;ai:ReactNode}){
 const [active,setActive]=useState<Group>("website");
 useEffect(()=>{let frame=0;const sync=()=>{const hash=window.location.hash;if(!hash)return;setActive(groupForHash(hash));cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{document.getElementById(hash.slice(1))?.scrollIntoView({block:"start"})})};sync();window.addEventListener("hashchange",sync);return()=>{cancelAnimationFrame(frame);window.removeEventListener("hashchange",sync)}},[]);
 function choose(group:Group,hash:string){setActive(group);window.history.replaceState(window.history.state,"",hash)}
 return <div className="pricing-sections"><div className="container pricing-switcher-wrap"><nav className="athena-price-navigation pricing-switcher" aria-label="Nhóm dịch vụ">{sections.map(s=><button key={s.id} type="button" aria-pressed={active===s.id} aria-controls={"pricing-group-"+s.id} onClick={()=>choose(s.id,s.hash)}>{s.label}</button>)}</nav></div>
  <div id="pricing-group-website" hidden={active!=="website"}>{website}</div><div id="pricing-group-care" hidden={active!=="care"}>{care}</div><div id="pricing-group-ai" hidden={active!=="ai"}>{ai}</div>
 </div>
}
