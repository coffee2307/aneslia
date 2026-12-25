"use client";
import Link from "next/link";
import {useEffect,useRef,useState,type PointerEvent} from "react";
import {projects,services,stages,imagePath} from "./FormaContent";
import s from "./architecture-experience.module.css";

const images=[10,1,3,9,6,8];
const SPEED=.8;
function ImageMarquee({assetBase,hero=false}:{assetBase:string;hero?:boolean}){
 const track=useRef<HTMLDivElement>(null),first=useRef<HTMLDivElement>(null);
 const motion=useRef({offset:0,velocity:0,dragging:false,pointer:-1,startX:0,startOffset:0,lastX:0,lastTime:0});
 const [dragging,setDragging]=useState(false),[paused,setPaused]=useState(false);
 const pause=useRef(false);
 useEffect(()=>{pause.current=paused},[paused]);
 useEffect(()=>{
  let raf=0,last=0;
  const pref=window.matchMedia("(prefers-reduced-motion: reduce)");
  const tick=(now:number)=>{
   const el=track.current,group=first.current,m=motion.current;
   const dt=last?Math.min(2.5,(now-last)/16.667):1;last=now;
   if(el&&group){
    const w=group.getBoundingClientRect().width;
    if(!m.dragging&&!pause.current&&!pref.matches){
     if(Math.abs(m.velocity)>.1){m.offset+=m.velocity*dt;m.velocity*=Math.pow(.95,dt)}
     else{m.velocity=0;m.offset-=SPEED*dt}
    }
    const x=w>0?-(((-m.offset%w)+w)%w):m.offset;
    if(!m.dragging)m.offset=x;
    el.style.transform="translate3d("+x+"px,0,0)";
   }raf=requestAnimationFrame(tick);
  };raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
 },[]);
 const down=(e:PointerEvent<HTMLDivElement>)=>{
  if(!e.isPrimary||e.button!==0)return;
  const m=motion.current;m.dragging=true;m.pointer=e.pointerId;m.velocity=0;m.startX=e.clientX;m.startOffset=m.offset;m.lastX=e.clientX;m.lastTime=performance.now();
  e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);
 };
 const move=(e:PointerEvent<HTMLDivElement>)=>{
  const m=motion.current;if(!m.dragging||m.pointer!==e.pointerId)return;
  const now=performance.now();m.velocity=Math.max(-55,Math.min(55,(e.clientX-m.lastX)/Math.max(1,now-m.lastTime)*16));m.offset=m.startOffset+e.clientX-m.startX;m.lastX=e.clientX;m.lastTime=now;
 };
 const up=(e:PointerEvent<HTMLDivElement>)=>{
  const m=motion.current;if(m.pointer!==e.pointerId)return;
  if(performance.now()-m.lastTime>100||e.type==="pointercancel")m.velocity=0;
  m.dragging=false;m.pointer=-1;setDragging(false);if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 };
 return <section className={hero?s.heroGallery:s.gallery} aria-label="Material and spatial studies">
  {hero&&<><div className={s.maskTop} aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z"/></svg></div><div className={s.maskBottom} aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z"/></svg></div></>}
  {!hero&&<div className={s.galleryHead}><span>Drag to explore</span><button type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"Play gallery":"Pause gallery"}</button></div>}
  <div className={s.dragSurface} tabIndex={0} aria-label="Drag gallery, or use left and right arrows" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();motion.current.offset+=e.key==="ArrowLeft"?220:-220;motion.current.velocity=0}else if(e.key===" "){e.preventDefault();setPaused(v=>!v)}}} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} data-dragging={dragging}>
   <div ref={track} className={s.track} data-forma-marquee>{[0,1].map(copy=><div key={copy} className={s.group} ref={copy===0?first:undefined} aria-hidden={copy===1?true:undefined}>{images.map((id,i)=><figure className={s.slide} key={id}><img src={imagePath(assetBase,id)} alt="" draggable={false} loading={hero?"eager":"lazy"}/>{!hero&&<figcaption/>}</figure>)}</div>)}</div>
  </div>
  {hero&&<button className={s.heroPause} type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"Play gallery":"Pause gallery"}</button>}
 </section>
}
export function ArchitectureExperience({basePath="",assetBase=""}:{basePath?:string;assetBase?:string;images?:string[]}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=root.current;if(!el||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.setAttribute("data-visible","true");obs.unobserve(e.target)}}),{threshold:.08});
  el.querySelectorAll("[data-reveal]").forEach(x=>obs.observe(x));return()=>obs.disconnect();
 },[]);
 return <div className={s.experience} ref={root} data-forma-home>
  <section className={s.classicHero}><h1>Bespoke Architecture<br/>Studio</h1><p>The building you deserve has never been built before.</p></section>
  <ImageMarquee assetBase={assetBase} hero/>
  <section className={s.classicBottom}><p>We design private residences and commercial spaces from a blank page. No templates, no repeated floorplans, no shortcuts.</p><div className={s.classicActions}><Link href={basePath+"/contact"}>Book a meeting</Link><Link href={basePath+"/work"}>See Projects</Link></div></section>
  <section className={s.manifesto} data-reveal><div><h2>Less noise.<br/>More meaning.</h2><p>We believe the most enduring spaces are not the loudest. They are the ones that feel intuitive, grounded and deeply personal. Every line, opening and material has a reason to be there.</p><Link href={basePath+"/about"} className={s.textLink}>Get to know FORMA <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></div></section>
  <section className={s.work} data-reveal><div className={s.sectionHead}><div><h2>Places with presence.</h2></div><Link href={basePath+"/work"} className={s.textLink}>All projects <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></div><div className={s.projectGrid}>{projects.map((p,i)=><Link key={p.name} href={basePath+"/work/"+(i+1)} className={s.projectCard}><figure><img src={imagePath(assetBase,p.image)} alt={p.name+" architectural reference"} loading="lazy"/></figure><div className={s.projectMeta}><span className={s.eyebrow}>{p.category}</span><span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></div><h3>{p.name}</h3><p>{p.caption}</p></Link>)}</div><p className={s.note}>Concept studies illustrated with independent reference photography; not completed commissions.</p></section>
  <section className={s.services} data-reveal><div className={s.servicePicture}><img src={imagePath(assetBase,3)} alt="Minimal interior with timber, stone and natural light" loading="lazy"/></div><div className={s.serviceCopy}><h2>From space<br/>to detail.</h2>{services.map((x,i)=><Link key={x.name} href={basePath+"/services"} className={s.serviceRow}><div><h3>{x.name}</h3><p>{x.desc}</p></div><span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link>)}</div></section>
  <section className={s.process} data-reveal><div className={s.sectionHead}><div><h2>Considered at every step.</h2></div><p>From the first conversation to a resolved design direction, the process is deliberate and collaborative.</p></div><div className={s.steps}>{stages.map(([n,name,desc])=><article key={n}><h3>{name}</h3><p>{desc}</p></article>)}</div></section>
  <section className={s.contact} data-reveal><div><h2>Something<br/>worth building.</h2><p>Tell us what you have in mind. Every project begins with a conversation.</p><Link className={s.contactButton} href={basePath+"/contact"}>Start a project <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></div><img src={imagePath(assetBase,10)} alt="Contemporary residence exterior" loading="lazy"/></section>
 </div>
}
