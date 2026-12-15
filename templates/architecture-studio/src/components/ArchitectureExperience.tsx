"use client";
import Link from "next/link";
import {useEffect,useRef,useState,type PointerEvent} from "react";
import {projects,services,stages,imagePath} from "./FormaContent";
import s from "./architecture-experience.module.css";

const images=[10,1,3,9,6,8];
const SPEED=.55;
function ImageMarquee({assetBase}:{assetBase:string}){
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
 return <section className={s.gallery} aria-label="Material and spatial studies">
  <div className={s.galleryHead}><span className={s.eyebrow}>FIELD NOTES / 06</span><span>Drag to explore</span><button type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"Play gallery":"Pause gallery"}</button></div>
  <div className={s.dragSurface} tabIndex={0} aria-label="Drag gallery, or use left and right arrows" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();motion.current.offset+=e.key==="ArrowLeft"?220:-220;motion.current.velocity=0}else if(e.key===" "){e.preventDefault();setPaused(v=>!v)}}} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} data-dragging={dragging}>
   <div ref={track} className={s.track} data-forma-marquee>{[0,1].map(copy=><div key={copy} className={s.group} ref={copy===0?first:undefined} aria-hidden={copy===1?true:undefined}>{images.map((id,i)=><figure className={s.slide} key={id}><img src={imagePath(assetBase,id)} alt="" draggable={false} loading="lazy"/><figcaption>STUDY {String(i+1).padStart(2,"0")}</figcaption></figure>)}</div>)}</div>
  </div>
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
  <section className={s.hero} aria-label="FORMA introduction">
   <div className={s.heroTop}><span className={s.eyebrow}>INDEPENDENT ARCHITECTURAL ATELIER</span><span className={s.eyebrow}>FORM / LIGHT / LIFE</span></div>
   <div className={s.heroTitle}><h1>Space to live.<br/><span>Room to feel.</span></h1><div className={s.heroIntro}><p>Architecture and interiors for a more considered way of living.</p><Link href={basePath+"/work"} className={s.textLink}>Explore our work <span aria-hidden="true">→</span></Link></div></div>
   <Link className={s.heroImage} href={basePath+"/work/1"}><img src={imagePath(assetBase,4)} alt="Contemporary timber and glass residence in a garden at dusk" fetchPriority="high"/><span className={s.imageTag}>01 / COURTYARD RESIDENCE</span></Link>
   <div className={s.heroFoot}><span>DESIGN CONCEPT / RESIDENTIAL</span><span>SCROLL TO DISCOVER ↓</span></div>
  </section>
  <section className={s.manifesto} data-reveal><span className={s.eyebrow}>01 / OUR PHILOSOPHY</span><div><h2>Less noise.<br/>More meaning.</h2><p>We believe the most enduring spaces are not the loudest. They are the ones that feel intuitive, grounded and deeply personal. Every line, opening and material has a reason to be there.</p><Link href={basePath+"/about"} className={s.textLink}>Get to know FORMA <span aria-hidden="true">→</span></Link></div></section>
  <section className={s.work} data-reveal><div className={s.sectionHead}><div><span className={s.eyebrow}>02 / SELECTED STUDIES</span><h2>Places with presence.</h2></div><Link href={basePath+"/work"} className={s.textLink}>All projects <span aria-hidden="true">→</span></Link></div><div className={s.projectGrid}>{projects.map((p,i)=><Link key={p.name} href={basePath+"/work/"+(i+1)} className={s.projectCard}><figure><img src={imagePath(assetBase,p.image)} alt={p.name+" architectural reference"} loading="lazy"/></figure><div className={s.projectMeta}><span className={s.eyebrow}>0{i+1} / {p.category}</span><span aria-hidden="true">→</span></div><h3>{p.name}</h3><p>{p.caption}</p></Link>)}</div><p className={s.note}>Concept studies illustrated with independent reference photography; not completed commissions.</p></section>
  <section className={s.services} data-reveal><div className={s.servicePicture}><img src={imagePath(assetBase,3)} alt="Minimal interior with timber, stone and natural light" loading="lazy"/></div><div className={s.serviceCopy}><span className={s.eyebrow}>03 / WHAT WE DO</span><h2>From space<br/>to detail.</h2>{services.map((x,i)=><Link key={x.name} href={basePath+"/services"} className={s.serviceRow}><span>0{i+1}</span><div><h3>{x.name}</h3><p>{x.desc}</p></div><span aria-hidden="true">→</span></Link>)}</div></section>
  <section className={s.process} data-reveal><div className={s.sectionHead}><div><span className={s.eyebrow}>04 / OUR APPROACH</span><h2>Considered at every step.</h2></div><p>From the first conversation to a resolved design direction, the process is deliberate and collaborative.</p></div><div className={s.steps}>{stages.map(([n,name,desc])=><article key={n}><span>{n}</span><h3>{name}</h3><p>{desc}</p></article>)}</div></section>
  <ImageMarquee assetBase={assetBase}/>
  <section className={s.contact} data-reveal><div><span className={s.eyebrow}>05 / BEGIN A CONVERSATION</span><h2>Something<br/>worth building.</h2><p>Tell us what you have in mind. Every project begins with a conversation.</p><Link className={s.contactButton} href={basePath+"/contact"}>Start a project <span aria-hidden="true">→</span></Link></div><img src={imagePath(assetBase,10)} alt="Contemporary residence exterior" loading="lazy"/></section>
 </div>
}
