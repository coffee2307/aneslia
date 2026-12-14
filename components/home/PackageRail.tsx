"use client";
import {Children,useEffect,useRef,useState,type ReactNode} from "react";
export function PackageRail({children,label,service=false}:{children:ReactNode;label:string;service?:boolean}){
 const rail=useRef<HTMLDivElement>(null),[active,setActive]=useState(0),count=Children.count(children);
 useEffect(()=>{
  const el=rail.current;if(!el)return;
  const update=()=>{const rect=el.getBoundingClientRect();if(!rect.width||!window.matchMedia("(max-width:760px)").matches)return;const center=rect.left+rect.width/2;let best=Infinity,index=0;Array.from(el.children).forEach((child,i)=>{const r=child.getBoundingClientRect();const dist=Math.abs(r.left+r.width/2-center);if(dist<best){best=dist;index=i}});setActive(index)};
  el.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);const observer=new ResizeObserver(update);observer.observe(el);update();
  return()=>{el.removeEventListener("scroll",update);window.removeEventListener("resize",update);observer.disconnect()};
 },[]);
 function go(index:number){const el=rail.current,card=el?.children[index];if(!el||!card)return;const a=el.getBoundingClientRect(),b=card.getBoundingClientRect();el.scrollTo({left:el.scrollLeft+b.left+b.width/2-a.left-a.width/2,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
 return <div className="athena-package-rail">
  <div className="athena-package-swipe-hint"><span>Vuốt để xem gói</span><div className="package-rail-controls"><button type="button" aria-label="Gói trước" disabled={active===0} onClick={()=>go(active-1)}>←</button><span aria-live="polite">{active+1} / {count}</span><button type="button" aria-label="Gói tiếp theo" disabled={active===count-1} onClick={()=>go(active+1)}>→</button></div></div>
  <div ref={rail} className={"athena-sales-packages"+(service?" athena-service-price-grid":"")} role="region" aria-label={label} tabIndex={0}>{children}</div>
 </div>;
}
