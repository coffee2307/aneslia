"use client";
import Link from "next/link";
import {useEffect,useRef,useState,type PointerEvent} from "react";
import s from "./architecture-experience.module.css";

const sourceIds=[
 "120544_94be5de4-0f4f-494c-bb78-c532290040a6",
 "120601_5c6e4705-b992-4227-9dff-9b000351c283",
 "120619_7bc65416-a3d7-4e8c-9929-743f233378fe",
 "120627_b40a97b0-c5fa-408c-a77e-dc8fa44f8584",
 "120635_515cde41-2dc6-48ce-a236-088a5bc74ca8",
 "120645_5a1170c6-145b-477b-abd2-f8620acccd8d"
];
const original=(id:string)=>"https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260725_"+id+".png";
const images=sourceIds.map(id=>"https://images.higgs.ai/?default=1&output=webp&url="+encodeURIComponent(original(id))+"&w=1920&q=85");
const SPEED=.8;
function ImageMarquee({assetBase}:{assetBase:string}){
 const track=useRef<HTMLDivElement>(null);
 const first=useRef<HTMLDivElement>(null);
 const motion=useRef({offset:0,velocity:0,dragging:false,pointer:-1,startX:0,startOffset:0,lastX:0,lastTime:0});
 const [dragging,setDragging]=useState(false);
 const [paused,setPaused]=useState(false);
 const pause=useRef(false);
 useEffect(()=>{pause.current=paused},[paused]);
 useEffect(()=>{
  let raf=0,last=0;
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  const wrap=(offset:number,w:number)=>w>0?-(((-offset%w)+w)%w):offset;
  const tick=(now:number)=>{
   const el=track.current, group=first.current,m=motion.current;
   const dt=last?Math.min(2.5,(now-last)/16.667):1;last=now;
   if(el&&group){
    const width=group.getBoundingClientRect().width;
    if(!m.dragging&&!pause.current&&!preference.matches){
     if(Math.abs(m.velocity)>.1){m.offset+=m.velocity*dt;m.velocity*=Math.pow(.95,dt)}
     else{m.velocity=0;m.offset-=SPEED*dt}
    }
    const x=wrap(m.offset,width);
    if(!m.dragging)m.offset=x;
    el.style.transform="translate3d("+x+"px,0,0)";
   }
   raf=requestAnimationFrame(tick);
  };
  raf=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(raf);
 },[]);
 const down=(e:PointerEvent<HTMLDivElement>)=>{
  if(!e.isPrimary||e.button!==0)return;
  const m=motion.current;m.dragging=true;m.pointer=e.pointerId;m.velocity=0;m.startX=e.clientX;m.startOffset=m.offset;m.lastX=e.clientX;m.lastTime=performance.now();
  e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);
 };
 const move=(e:PointerEvent<HTMLDivElement>)=>{
  const m=motion.current;if(!m.dragging||m.pointer!==e.pointerId)return;
  const now=performance.now(),dt=Math.max(1,now-m.lastTime);
  m.velocity=Math.max(-64,Math.min(64,(e.clientX-m.lastX)/dt*16));m.offset=m.startOffset+e.clientX-m.startX;m.lastX=e.clientX;m.lastTime=now;
 };
 const up=(e:PointerEvent<HTMLDivElement>)=>{
  const m=motion.current;if(m.pointer!==e.pointerId)return;
  if(performance.now()-m.lastTime>100||e.type==="pointercancel")m.velocity=0;
  m.dragging=false;m.pointer=-1;setDragging(false);
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 };
 return <section className={s.marquee} aria-label="Architecture gallery">
  <div className={s.maskTop} aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z"/></svg></div>
  <div className={s.maskBottom} aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z"/></svg></div>
  <div className={s.dragSurface} tabIndex={0} aria-label="Drag gallery, or use left and right arrows" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();motion.current.offset+=e.key==="ArrowLeft"?180:-180;motion.current.velocity=0}else if(e.key===" "){e.preventDefault();setPaused(v=>!v)}}} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} data-dragging={dragging}>
   <div ref={track} className={s.track} data-forma-marquee>
    {[0,1].map(copy=><div key={copy} className={s.group} ref={copy===0?first:undefined} aria-hidden={copy===1?true:undefined}>{images.map((src,i)=><div className={s.slide} key={src}><img src={assetBase+"/bespoke/architecture-"+(i+1)+".webp"} data-source={src} alt="" draggable={false} loading="lazy" onError={e=>{const el=e.currentTarget;const fallback=src;if(!el.dataset.fallback){el.dataset.fallback="true";el.src=fallback}else if(el.dataset.fallback==="true"){el.dataset.fallback="raw";el.src=original(sourceIds[i])}}}/></div>)}</div>)}
   </div>
  </div>
  <button className={s.pause} type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"Play gallery":"Pause gallery"}</button>
 </section>
}
export function ArchitectureExperience({basePath="",assetBase=""}:{basePath?:string;assetBase?:string;images?:string[]}){
 return <div className={s.experience} data-forma-home>
  <section className={s.hero}><h1>Bespoke Architecture<br/>Studio</h1><p>The building you deserve has never been built before.</p></section>
  <ImageMarquee assetBase={assetBase}/>
  <section className={s.bottom}><p>We design private residences and commercial spaces from a blank page. No templates, no repeated floorplans, no shortcuts.</p><div className={s.actions}><Link href={basePath+"/contact"}>Book a meeting</Link><Link href={basePath+"/work"}>See Projects</Link></div></section>
 </div>
}