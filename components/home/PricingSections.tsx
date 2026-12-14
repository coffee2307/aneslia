"use client";
import {useEffect,useState,type ReactNode,type CSSProperties} from "react";
const sections=[{id:"website",label:"Website",hash:"#website-packages"},{id:"care",label:"Bảo trì",hash:"#maintenance-pricing"},{id:"ai",label:"AI",hash:"#ai-pricing"}] as const;
type Group=typeof sections[number]["id"];
function groupForHash(hash:string):Group|undefined{return hash==="#maintenance-pricing"?"care":hash==="#ai-pricing"||hash==="#ai-monthly-pricing"?"ai":hash==="#website-packages"||hash==="#so-sanh-goi"?"website":undefined}
export function PricingSections({website,care,ai}:{website:ReactNode;care:ReactNode;ai:ReactNode}){
 const [active,setActive]=useState<Group>("website");
 useEffect(()=>{let frame=0;const sync=()=>{const hash=window.location.hash;if(!hash)return;const group=groupForHash(hash);if(group)setActive(group);cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const target=document.getElementById(hash.slice(1));if(hash==="#pricing-other-costs"){const details=target?.querySelector("details");if(details)details.open=true;}target?.scrollIntoView({block:"start"})})};sync();window.addEventListener("hashchange",sync);return()=>{cancelAnimationFrame(frame);window.removeEventListener("hashchange",sync)}},[]);
 function choose(group:Group,hash:string){setActive(group);window.history.replaceState(window.history.state,"",hash)}
 return <div className="pricing-sections"><div className="container pricing-switcher-wrap"><nav className="athena-price-navigation pricing-switcher pricing-switcher-animated" aria-label="Nhóm dịch vụ" style={{"--pricing-tab-index":sections.findIndex(s=>s.id===active)} as CSSProperties}><span className="pricing-tab-indicator" aria-hidden="true"/>{sections.map(s=><button key={s.id} type="button" aria-pressed={active===s.id} aria-controls={"pricing-group-"+s.id} onClick={()=>choose(s.id,s.hash)}>{s.label}</button>)}</nav></div>
  <div id="pricing-group-website" className={active==="website"?"pricing-group-enter":undefined} hidden={active!=="website"}>{website}</div><div id="pricing-group-care" className={active==="care"?"pricing-group-enter":undefined} hidden={active!=="care"}>{care}</div><div id="pricing-group-ai" className={active==="ai"?"pricing-group-enter":undefined} hidden={active!=="ai"}>{ai}</div>
 </div>
}
