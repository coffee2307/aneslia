"use client";
import {useEffect,useRef,useState} from "react";
export function MotionCount({value}:{value:number}){
 const ref=useRef<HTMLSpanElement>(null),[count,setCount]=useState(value);
 useEffect(()=>{const el=ref.current;if(!el||typeof IntersectionObserver==="undefined"||matchMedia("(prefers-reduced-motion: reduce)").matches){setCount(value);return;}let frame=0;const obs=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;obs.disconnect();const start=performance.now();const step=(t:number)=>{const p=Math.min(1,(t-start)/950);setCount(Math.round(value*(1-Math.pow(1-p,3))));if(p<1)frame=requestAnimationFrame(step)};frame=requestAnimationFrame(step)},{threshold:.4});obs.observe(el);return()=>{obs.disconnect();cancelAnimationFrame(frame)}},[value]);
 return <span ref={ref} className="ath-count" data-athena-no-translate aria-label={String(value)} style={{minWidth:String(value).length+"ch"}}><span aria-hidden="true">{count}</span></span>
}
