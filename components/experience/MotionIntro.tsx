"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
export function MotionIntro(){
 const [shown,setShown]=useState(false),[progress,setProgress]=useState(0);
 useEffect(()=>{
  if(window.location.pathname!=="/"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  try{if(sessionStorage.getItem("athena-motion-intro"))return;sessionStorage.setItem("athena-motion-intro","1")}catch{}
  let alive=true;let completed=0;const initial=Array.from(document.querySelectorAll<HTMLImageElement>(".hero-window-image img")).slice(0,2);
  const tasks=[Promise.resolve(document.fonts?.ready),...initial.map(img=>Promise.resolve().then(()=>typeof img.decode==="function"?img.decode():undefined).catch(()=>{}))];
  setShown(true);const finish=()=>{if(alive)setShown(false)};const timeout=window.setTimeout(finish,1600);
  for(const task of tasks)Promise.resolve(task).catch(()=>{}).then(()=>{if(alive)setProgress(Math.round(++completed/tasks.length*100))});
  Promise.allSettled(tasks).then(()=>{if(alive){window.clearTimeout(timeout);finish()}});
  return()=>{alive=false;window.clearTimeout(timeout)};
 },[]);
 return shown?<div className="ath-intro" aria-hidden="true"><Image src="/branding/logo-symbol-black.svg" alt="" width={38} height={38}/><span>ANESLIA STUDIO</span><div><i style={{transform:"scaleX("+progress/100+")"}}/></div><small>{progress}%</small></div>:null
}
