"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export function AdvancedMotion(){
 const path=usePathname();
 useEffect(()=>{
  const shell=document.querySelector<HTMLElement>(".athena-site-shell"),main=document.getElementById("main-content");if(!shell||!main)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");if(reduced.matches)return;
  const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const abort=new AbortController(),signal=abort.signal;
  const header=shell.querySelector<HTMLElement>(".agency-header");
  const buttons=".dna-button,.home-demo-visit,.home-demo-all,.package-card-cta,.pill-link";
  const cards=".home-demo-card,.dna-service-card,.athena-sales-package,.template-card,.ae-project-tile";
  const animated=new Set<HTMLElement>();let frame=0,last=scrollY,previous=scrollY,lastTime=performance.now(),velocity=0,hover:HTMLElement|null=null;
  const mark=(el:HTMLElement)=>{animated.add(el);return el};
  const reset=(el:HTMLElement)=>{for(const p of ["--ath-x","--ath-y","--ath-rx","--ath-ry","--ath-mx","--ath-my"])el.style.removeProperty(p);el.classList.remove("ath-hovering")};
  function pointer(e:PointerEvent){if(!fine||e.pointerType==="touch")return;const target=(e.target as Element)?.closest<HTMLElement>(buttons+","+cards);if(hover&&hover!==target)reset(hover);hover=target;if(!target)return;const r=target.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width))),y=Math.max(0,Math.min(1,(e.clientY-r.top)/Math.max(1,r.height)));mark(target).classList.add("ath-hovering");target.style.setProperty("--ath-x",x*100+"%");target.style.setProperty("--ath-y",y*100+"%");target.style.setProperty("--ath-rx",(0.5-y)*3+"deg");target.style.setProperty("--ath-ry",(x-.5)*3+"deg");target.style.setProperty("--ath-mx",(x-.5)*5+"px");target.style.setProperty("--ath-my",(y-.5)*4+"px")}
  shell.addEventListener("pointermove",pointer,{passive:true,signal});shell.addEventListener("pointerleave",()=>{if(hover)reset(hover);hover=null},{signal});
  shell.addEventListener("pointerdown",e=>{const b=(e.target as Element)?.closest<HTMLElement>(buttons);if(!b)return;const r=b.getBoundingClientRect(),dot=document.createElement("span");dot.className="ath-press-ripple";dot.setAttribute("aria-hidden","true");dot.style.left=e.clientX-r.left+"px";dot.style.top=e.clientY-r.top+"px";b.append(dot);dot.animate([{opacity:.25,transform:"translate(-50%,-50%) scale(0)"},{opacity:0,transform:"translate(-50%,-50%) scale(1)"}],{duration:550,easing:"ease-out"}).finished.then(()=>dot.remove(),()=>dot.remove())},{passive:true,signal});
  const inView=new Set<HTMLElement>(),observed=new WeakSet<HTMLElement>();const selector=".athena-ticker,.studio-campaign-viewport,.method-grid,.athena-home-closing,.athena-sales-package,.home-demo-picture,.hero-windows-stage,.dna-browser-preview,.agency-footer,.ae-project-tile";
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{const el=e.target as HTMLElement;if(e.isIntersecting){inView.add(el);el.classList.add("ath-onstage")}else{inView.delete(el);el.classList.remove("ath-onstage")}}),{rootMargin:"0px 0px 80px 0px"});
  function scan(){shell?.querySelectorAll<HTMLElement>(selector).forEach(el=>{if(!observed.has(el)){observed.add(el);mark(el);io.observe(el)}})}
  scan();const mo=new MutationObserver(()=>scan());mo.observe(main,{childList:true,subtree:true});
  function paint(){frame=0;const y=scrollY,now=performance.now(),dt=Math.max(16,now-lastTime);velocity=.75*velocity+.25*Math.max(-1,Math.min(1,(y-previous)/dt/2));previous=y;lastTime=now;
   if(header){const open=!!header.querySelector(".agency-mobile-panel.is-open,.agency-service-menu[open]");if(y<80||y<last-5||open)header.classList.remove("ath-scroll-down");else if(y>last+8&&y>240)header.classList.add("ath-scroll-down");if(Math.abs(y-last)>5)last=y}
   for(const el of inView){if(!el.isConnected){inView.delete(el);continue}const r=el.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));el.style.setProperty("--ath-view",p.toFixed(3));el.style.setProperty("--ath-depth",((p-.5)*(innerWidth>760?18:8)).toFixed(2)+"px");el.style.setProperty("--ath-speed",velocity.toFixed(3))}
  }
  const request=()=>{if(!frame)frame=requestAnimationFrame(paint)};window.addEventListener("scroll",request,{passive:true,signal});window.addEventListener("resize",request,{passive:true,signal});paint();
  const fields=main.querySelectorAll<HTMLElement>("input:not([type=checkbox]):not([type=radio]),textarea,select");fields.forEach(el=>{mark(el);el.classList.add("ath-motion-field")});
  return()=>{abort.abort();cancelAnimationFrame(frame);io.disconnect();mo.disconnect();header?.classList.remove("ath-scroll-down");for(const el of animated){reset(el);el.classList.remove("ath-onstage","ath-motion-field");for(const p of ["--ath-view","--ath-depth","--ath-speed"])el.style.removeProperty(p)}};
 },[path]);
 return null;
}
