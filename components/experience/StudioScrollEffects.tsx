"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
const targets=".home-pricing-heading>*,.athena-sales-package,.dna-service-card,.home-demo-intro>h2,.home-demo-intro>p,.home-demo-facts,.home-demo-card,.studio-campaign-viewport,.athena-process-step,.detail-tile,.delivery-item,.package-doc-content section,.agency-faq-list details,.athena-cost-list>div,.ae-project-tile,.dna04-about-proof-card,.athena-product-card,.template-card,.legal-content>h2,.contact-box,.about-v22-service,.about-v22-value,.about-v22-heading,.about-v22-vision-grid,.library-intro-copy,.library-intro-aside,.templates-catalog-heading,.library-toolbar,.page-section>h2,.dna-section-heading,.section-heading,.dna-section-intro>h2,.client-section-heading h2,.dna-method-section .method-item,.athena-lab-inline>*,.closing-inner>*,.agency-footer-cta,.agency-footer-column,.agency-footer-brand";
export function StudioScrollEffects(){
 const path=usePathname();
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{const mq=window.matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setReduced(mq.matches);sync();if(typeof mq.addEventListener==="function"){mq.addEventListener("change",sync);return()=>mq.removeEventListener("change",sync)}mq.addListener?.(sync);return()=>mq.removeListener?.(sync)},[]);
 useEffect(()=>{
  const header=document.querySelector<HTMLElement>(".agency-header");if(!header)return;
  const update=()=>document.documentElement.style.setProperty("--athena-header-height",header.getBoundingClientRect().height+"px");
  update();if(typeof ResizeObserver==="undefined"){window.addEventListener("resize",update,{passive:true});return()=>window.removeEventListener("resize",update)}const observer=new ResizeObserver(update);observer.observe(header);return()=>observer.disconnect();
 },[path]);
 useEffect(()=>{
  const shell=document.querySelector<HTMLElement>(".athena-site-shell"),main=document.getElementById("main-content");if(!shell||!main)return;
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(reduced||mq.matches||typeof IntersectionObserver!=="function")return;
  const seen=new WeakSet<Element>(),active=new Set<HTMLElement>();let scanFrame=0,frame=0;
  const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;const el=e.target as HTMLElement;observer.unobserve(el);el.classList.add("ath-motion-in");}}, {threshold:0,rootMargin:"0px 0px 30px 0px"});
  const scan=()=>{scanFrame=0;shell.querySelectorAll<HTMLElement>(targets).forEach(el=>{
   if(seen.has(el)||el.closest("[inert],.agency-mobile-panel")||!el.getClientRects().length)return;seen.add(el);
   const r=el.getBoundingClientRect();if(r.bottom<=0)return;
   const order=Math.min(3,Math.max(0,Array.from(el.parentElement?.children||[]).indexOf(el)));
   el.style.setProperty("--ath-delay",order*55+"ms");
   active.add(el);el.classList.add("ath-motion-ready");if(el.matches(".home-demo-card,.dna-service-card,.template-card,.athena-product-card,.ae-project-tile"))el.classList.add("ath-motion-image");if(el.matches("h2,.section-heading,.dna-section-heading,.home-pricing-heading>*"))el.classList.add("ath-motion-title");
   if(r.top<innerHeight*.87)el.classList.add("ath-motion-in");else observer.observe(el);
  })};
  const bar=document.createElement("div");bar.className="ath-page-progress";bar.setAttribute("aria-hidden","true");bar.append(document.createElement("i"));shell.querySelector(".agency-header")?.append(bar);
  const stage=main.querySelector<HTMLElement>(".athena-hero-windows-v24");const campaign=main.querySelector<HTMLElement>(".studio-campaign-viewport");
  const paint=()=>{frame=0;const max=document.documentElement.scrollHeight-innerHeight;const p=max>0?Math.max(0,Math.min(1,scrollY/max)):0;bar.firstElementChild?.setAttribute("style","transform:scaleX("+p+")");
   if(campaign&&innerWidth>760){const r=campaign.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)campaign.style.setProperty("--ath-campaign-glow",Math.max(0,Math.min(1,1-Math.abs(r.top+r.height/2-innerHeight/2)/innerHeight)).toFixed(3))}if(stage&&innerWidth>760){const r=stage.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)stage.style.setProperty("--ath-parallax",Math.max(0,Math.min(24,scrollY*.065))+"px")}
  };
  const request=()=>{if(!frame)frame=requestAnimationFrame(paint)};
  const mutations=typeof MutationObserver==="undefined"?null:new MutationObserver(()=>{if(!scanFrame)scanFrame=requestAnimationFrame(scan)});
  mutations?.observe(main,{childList:true,subtree:true});scan();paint();
  window.addEventListener("scroll",request,{passive:true});window.addEventListener("resize",request,{passive:true});
  return()=>{observer.disconnect();mutations?.disconnect();cancelAnimationFrame(scanFrame);cancelAnimationFrame(frame);window.removeEventListener("scroll",request);window.removeEventListener("resize",request);bar.remove();stage?.style.removeProperty("--ath-parallax");campaign?.style.removeProperty("--ath-campaign-glow");active.forEach(el=>{el.classList.remove("ath-motion-ready","ath-motion-in","ath-motion-image","ath-motion-title");el.style.removeProperty("--ath-delay")})};
 },[path,reduced]);
 return null;
}
