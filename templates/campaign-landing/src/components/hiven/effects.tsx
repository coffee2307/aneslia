"use client";
/* SONIQ shared motion effects: equalizer bars and pointer glow. All decorative. */
import {useEffect} from "react";
import css from "./effects.module.css";

export function Equalizer({bars=28,className}:{bars?:number;className?:string}){
 return <div className={(css.eq+" "+(className||"")).trim()} aria-hidden="true">
  {Array.from({length:bars},(_,i)=><span key={i} style={{animationDelay:(-(i%7)*0.17).toFixed(2)+"s",animationDuration:(0.9+(i%5)*0.18).toFixed(2)+"s"}}/>)}
 </div>;
}

export function CursorGlow(){
 useEffect(()=>{
  if(typeof window==="undefined")return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  const el=document.createElement("div");
  el.className=css.glow; el.setAttribute("aria-hidden","true");
  document.body.appendChild(el);
  let raf=0,x=window.innerWidth/2,y=window.innerHeight/2,tx=x,ty=y;
  const onMove=(e:PointerEvent)=>{tx=e.clientX;ty=e.clientY;};
  const tick=()=>{raf=requestAnimationFrame(tick);x+=(tx-x)*0.14;y+=(ty-y)*0.14;el.style.transform=`translate3d(${(x-260).toFixed(1)}px,${(y-260).toFixed(1)}px,0)`;};
  window.addEventListener("pointermove",onMove,{passive:true});
  tick();
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("pointermove",onMove);el.remove();};
 },[]);
 return null;
}
