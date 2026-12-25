"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export function CinematicMotion(){
 const path=usePathname();
 useEffect(()=>{
 const shell=document.querySelector<HTMLElement>(".athena-site-shell"),main=document.getElementById("main-content");
 if(!shell||!main||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const abort=new AbortController(),signal=abort.signal;
 const fine=matchMedia("(pointer:fine) and (hover:hover)").matches;
 const sections=".dna-home-hero,.athena-home-pricing,.studio-campaigns,.home-demo-section,.dna-home-services,.dna-method-section,.method-grid,.dna-product-lab,.athena-home-closing,.agency-footer";
 const media=".hero-window-image,.home-demo-picture,.dna-browser-preview,.studio-campaign-viewport";
 const cards=".home-demo-card,.dna-service-card,.athena-sales-package";
 const observed=new Map<HTMLElement,{p:number;visible:boolean;kind:string}>();
 let frame=0,scanFrame=0,settle=0;let previousY=scrollY;
 const stage=main.querySelector<HTMLElement>(".hero-windows-stage");
 const set=(el:HTMLElement,name:string,value:string)=>el.style.setProperty(name,value);
 const io=new IntersectionObserver(entries=>{for(const entry of entries){const el=entry.target as HTMLElement,state=observed.get(el);if(!state)continue;state.visible=entry.isIntersecting;el.classList.toggle("ath-film-visible",state.visible);if(state.visible){el.classList.add("ath-film-seen");request()}}},{rootMargin:"80px 0px 80px 0px",threshold:0});
 function scan(){scanFrame=0;shell?.querySelectorAll<HTMLElement>(sections+","+media+","+cards).forEach(el=>{if(observed.has(el))return;const kind=el.matches(sections)?"section":el.matches(media)?"media":"card";observed.set(el,{p:.5,visible:false,kind});el.classList.add("ath-film-"+kind);io.observe(el)});for(const el of observed.keys())if(!el.isConnected){io.unobserve(el);observed.delete(el)}}
 function paint(){frame=0;const y=scrollY,direction=y>=previousY?1:-1;previousY=y;let moving=false;
 const vh=innerHeight;for(const [el,s] of observed){if(!s.visible)continue;const r=el.getBoundingClientRect();if(!r.height)continue;const goal=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));s.p+=(goal-s.p)*.22;if(Math.abs(goal-s.p)>.001)moving=true;const p=s.p;set(el,"--film-progress",p.toFixed(4));set(el,"--film-depth",((p-.5)*(s.kind==="media"?24:10)).toFixed(2)+"px");set(el,"--film-line",Math.min(1,Math.max(0,(p-.08)*2.4)).toFixed(3));set(el,"--film-direction",String(direction))}
 if(moving&&settle++<45)frame=requestAnimationFrame(paint);else settle=0;
 }
 function request(){settle=0;if(!frame)frame=requestAnimationFrame(paint)}
 const mo=new MutationObserver(()=>{if(!scanFrame)scanFrame=requestAnimationFrame(scan)});mo.observe(main,{childList:true,subtree:true});scan();
 window.addEventListener("scroll",request,{passive:true,signal});window.addEventListener("resize",request,{passive:true,signal});
 if(stage&&fine){stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect();set(stage,"--film-pointer-x",((e.clientX-r.left)/Math.max(1,r.width)-.5).toFixed(3));set(stage,"--film-pointer-y",((e.clientY-r.top)/Math.max(1,r.height)-.5).toFixed(3))},{passive:true,signal});stage.addEventListener("pointerleave",()=>{set(stage,"--film-pointer-x","0");set(stage,"--film-pointer-y","0")},{signal})}
 // Reversible progress indication, native scroll remains in control.
 const nav=shell.querySelector<HTMLElement>(".agency-desktop-nav");
 const active=nav?.querySelector<HTMLElement>(".agency-nav-current");
 if(nav&&active){const underline=document.createElement("span");underline.className="ath-nav-tracer";underline.setAttribute("aria-hidden","true");nav.append(underline);
 const sync=()=>{const r=active.getBoundingClientRect(),n=nav.getBoundingClientRect();underline.style.width=r.width+"px";underline.style.transform="translateX("+(r.left-n.left)+"px)"};
 sync();window.addEventListener("resize",sync,{passive:true,signal});signal.addEventListener("abort",()=>underline.remove(),{once:true})}
 return()=>{abort.abort();io.disconnect();mo.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(scanFrame);for(const [el,s] of observed){el.classList.remove("ath-film-"+s.kind,"ath-film-visible","ath-film-seen");for(const k of ["--film-progress","--film-depth","--film-line","--film-direction"])el.style.removeProperty(k)}stage?.style.removeProperty("--film-pointer-x");stage?.style.removeProperty("--film-pointer-y")};
 },[path]);
 return null;
}
