"use client";
import {useEffect,useState} from "react";
export function MotionLabel({text}:{text:string}){
 const [display,setDisplay]=useState<string|null>(null);
 useEffect(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let frame=0;const start=performance.now(),alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";let last=-1;const tick=(now:number)=>{const p=Math.min(1,(now-start)/550),step=Math.floor(p*12);if(step!==last){last=step;setDisplay(p===1?null:Array.from(text).map((ch,i)=>ch===" "||p>i/text.length?ch:alphabet[(i*7+step*3)%26]).join(""))}if(p<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame)},[text]);
 return <span className="hero-window-name ath-scramble"><span style={{visibility:display===null?"visible":"hidden"}}>{text}</span>{display!==null&&<span className="ath-scramble-visual" aria-hidden="true">{display}</span>}</span>
}
