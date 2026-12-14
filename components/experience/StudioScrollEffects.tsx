"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
const selectors=".athena-sales-package,.dna-service-card,.home-demo-card,.athena-process-step,.detail-tile,.delivery-item,.package-doc-content section,.agency-faq-list details,.athena-cost-list>div,.ae-project-tile,.dna04-about-proof-card,.athena-product-card,.template-card,.legal-content>h2,.contact-box,.about-v22-service,.about-v22-value,.about-v22-heading,.about-v22-vision-grid,.library-intro-copy,.library-intro-aside,.templates-catalog-heading,.library-toolbar,.page-section>h2,.dna-section-heading,.section-heading,.agency-footer-cta,.dna-method-section .method-item,.athena-home-closing";
export function StudioScrollEffects(){
 const path=usePathname();
 useEffect(()=>{
  const header=document.querySelector<HTMLElement>(".agency-header");
  if(!header)return;
  const update=()=>document.documentElement.style.setProperty("--athena-header-height",header.getBoundingClientRect().height+"px");
  update();const observer=new ResizeObserver(update);observer.observe(header);
  return()=>observer.disconnect();
 },[path]);
 useEffect(()=>{
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");
  const main=document.getElementById("main-content");if(!main||mq.matches||!("IntersectionObserver" in window))return;
  const observer=new IntersectionObserver(entries=>{
   for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);if(!mq.matches){e.target.classList.add("athena-scroll-enter");e.target.addEventListener("animationend",()=>e.target.classList.remove("athena-scroll-enter"),{once:true});}}
  },{threshold:0,rootMargin:"0px 0px 0px 0px"});
  const seen=new WeakSet<Element>();
  const scan=()=>{main.querySelectorAll(selectors).forEach(node=>{if(seen.has(node))return;seen.add(node);if(node.getBoundingClientRect().top>window.innerHeight*.84)observer.observe(node);});};
  scan();const mutations=new MutationObserver(scan);mutations.observe(main,{childList:true,subtree:true});
  return()=>{observer.disconnect();mutations.disconnect();main.querySelectorAll(".athena-scroll-enter").forEach(n=>n.classList.remove("athena-scroll-enter"));};
 },[path]);
 return null;
}
