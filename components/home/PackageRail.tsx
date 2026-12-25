"use client";
import {useEffect,useRef,type ReactNode} from "react";
export function PackageRail({children,label,service=false}:{children:ReactNode;label:string;service?:boolean}){
 const rail=useRef<HTMLDivElement>(null),progress=useRef<HTMLSpanElement>(null);
 useEffect(()=>{
  const el=rail.current,bar=progress.current;if(!el||!bar)return;
  let frame=0;
  const update=()=>{const max=el.scrollWidth-el.clientWidth;const width=max>0?Math.max(.16,el.clientWidth/el.scrollWidth):1;const ratio=max>0?Math.max(0,Math.min(1,el.scrollLeft/max)):0;bar.style.width=width*100+"%";bar.style.left=ratio*(1-width)*100+"%";};
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)};
  const observer=new ResizeObserver(schedule);observer.observe(el);el.addEventListener("scroll",schedule,{passive:true});update();
  return()=>{observer.disconnect();el.removeEventListener("scroll",schedule);cancelAnimationFrame(frame)};
 },[]);
 return <div className="athena-package-rail">
  <div className="athena-package-swipe-hint"><span>Vuốt ngang để xem các gói khác</span><svg aria-hidden="true" width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9h20M6 5 2 9l4 4m12-8 4 4-4 4"/></svg></div>
  <div className="package-rail-progress" aria-hidden="true"><span ref={progress}/></div>
  <div ref={rail} className={"athena-sales-packages"+(service?" athena-service-price-grid":"")} role="region" aria-label={label} tabIndex={0}>{children}</div>
 </div>;
}
