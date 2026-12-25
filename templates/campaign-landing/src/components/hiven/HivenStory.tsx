"use client";
/* SONIQ wireless headphones four-scene pinned product story with rich motion effects. */
import {Fragment,useCallback,useEffect,useRef,type CSSProperties} from "react";
import css from "../hiven.module.css";
import "./hiven-global.css";
import {Scalar,Vec} from "./engine";
import {FONT_CSS,DEVICE_R,imagePath} from "./assets";
import {CHIPS,ROWS,computeLayout,type Layout,type Key} from "./layout";
import {Icon} from "./icons";
import {Equalizer} from "./effects";

type HivenStoryProps={brand?:string;basePath?:string;assetBase?:string;className?:string;marker?:string};
type Channels={device:Vec;hero:Scalar;bene:Scalar;rows:Scalar;scene:Scalar;intro:Scalar};
type HivenApi={go:(n:number,instant?:boolean)=>void;readonly state:number};
const BRAND_LETTERS=["S","O","N","I","Q"];
const PARTICLES=[
 {x:"8%",dl:"0s",du:"9s",s:"3px"},{x:"17%",dl:"-2s",du:"11s",s:"2px"},{x:"26%",dl:"-5s",du:"8s",s:"4px"},
 {x:"36%",dl:"-1s",du:"12s",s:"2px"},{x:"47%",dl:"-7s",du:"10s",s:"3px"},{x:"56%",dl:"-3s",du:"13s",s:"2px"},
 {x:"64%",dl:"-8s",du:"9s",s:"4px"},{x:"73%",dl:"-4s",du:"11s",s:"2px"},{x:"82%",dl:"-6s",du:"8s",s:"3px"},
 {x:"91%",dl:"-1.5s",du:"12s",s:"2px"}
];
const clampScene=(n:number)=>Math.max(0,Math.min(3,Math.round(n)));
const keyFor=(L:Layout,s:number):Key=>s===0?L.K0:s===1?L.K1:s===2?L.K2:L.K4;
const sceneFromView=(view:string|null)=>view==="products"?1:view==="features"?2:view==="story"?3:0;

export function HivenStory({brand,basePath="",assetBase,className,marker}:HivenStoryProps={}){
 const rootRef=useRef<HTMLDivElement>(null);
 const stageRef=useRef<HTMLDivElement>(null);
 const navRef=useRef<HTMLElement>(null);
 const wordRef=useRef<HTMLHeadingElement>(null);
 const heroRef=useRef<HTMLDivElement>(null);
 const heroFrameRef=useRef<HTMLDivElement>(null);
 const beneRef=useRef<HTMLDivElement>(null);
 const rowsRef=useRef<HTMLDivElement>(null);
 const sceneRef=useRef<HTMLDivElement>(null);
 const sceneFrameRef=useRef<HTMLDivElement>(null);
 const ctaRef=useRef<HTMLDivElement>(null);
 const ingrRef=useRef<HTMLDivElement>(null);
 const deviceRef=useRef<HTMLImageElement>(null);
 const glowRef=useRef<HTMLDivElement>(null);
 const chipRefs=useRef<(HTMLDivElement|null)[]>([]);
 const labelRefs=useRef<(HTMLDivElement|null)[]>([]);
 const dotRefs=useRef<(HTMLButtonElement|null)[]>([]);
 const layoutRef=useRef<Layout|null>(null);
 const channelsRef=useRef<Channels|null>(null);
 const stateRef=useRef(0);
 const lockUntilRef=useRef(0);
 const reducedRef=useRef(false);
 const introReadyRef=useRef(false);
 const pointerRef=useRef({x:0,y:0,tx:0,ty:0});
 const timersRef=useRef<Set<number>>(new Set());
 const rafRef=useRef(0);

 const later=(fn:()=>void,ms:number)=>{
  const id=window.setTimeout(()=>{timersRef.current.delete(id);fn();},ms);
  timersRef.current.add(id); return id;
 };
 const clearTimers=()=>{for(const id of timersRef.current)window.clearTimeout(id);timersRef.current.clear();};

 const render=useCallback(()=>{
  const L=layoutRef.current, ch=channelsRef.current;
  const device=deviceRef.current;
  if(!L||!ch||!device)return;
  const [jx,jy,jw]=ch.device.value;
  const W=Math.max(L.K0.w,L.K1.w,L.K2.w,L.K4.w);
  const p=pointerRef.current;
  const calm=reducedRef.current;
  const bob=calm?0:Math.sin(performance.now()/1500)*5;
  const rx=calm?0:-p.y*3.5, ry=calm?0:p.x*4.5;
  device.style.transform=`translate3d(${jx-W/2}px,${jy-W*DEVICE_R+ch.intro.value+bob}px,0) scale(${jw/W}) perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  const h=ch.hero.value, b=ch.bene.value, sc=ch.scene.value;
  if(heroRef.current)heroRef.current.style.opacity=String(h);
  if(heroFrameRef.current)heroFrameRef.current.style.transform=`scale(${1+(1-h)*0.06})`;
  if(beneRef.current)beneRef.current.style.transform=`translateY(${(1-b)*100}%)`;
  if(sceneRef.current)sceneRef.current.style.transform=`translateY(${(1-sc)*100}%)`;
  if(rowsRef.current)rowsRef.current.style.opacity=String(ch.rows.value);
  if(navRef.current)navRef.current.classList.toggle(css.light,sc>0.96);
  dotRefs.current.forEach((d,i)=>{
   if(!d)return;
   d.classList.toggle(css.dotOn,i===stateRef.current);
   d.classList.toggle(css.dotPast,i<stateRef.current);
  });
 },[]);

 const applyLayout=useCallback((L:Layout)=>{
  const root=rootRef.current; if(!root)return;
  root.style.setProperty("--c",L.c+"px"); root.style.setProperty("--s",L.s+"px");
  root.style.setProperty("--fl",((L.vw-1440*L.s)/2)+"px"); root.style.setProperty("--ft",((L.vh-900*L.s)/2)+"px");
  root.style.setProperty("--chip",L.chip.d+"px"); root.style.setProperty("--cn",L.chip.name+"px");
  root.style.setProperty("--cs",L.chip.line+"px"); root.style.setProperty("--cw",L.chip.maxW+"px");
  root.style.setProperty("--rt",L.rows.rt+"px"); root.style.setProperty("--rh",L.rows.rh+"px"); root.style.setProperty("--rp",L.rows.rp+"px");
  root.style.setProperty("--rw",L.rows.rw?L.rows.rw+"px":"none");
  root.style.setProperty("--th",L.cta.tagline+"px"); root.style.setProperty("--tf",L.cta.button+"px");
  if(navRef.current)navRef.current.style.fontSize=L.nav.font+"px";
  for(const f of [heroFrameRef.current,sceneFrameRef.current]){
   if(!f)continue;
   f.style.left=L.frame.left+"px"; f.style.top=L.frame.top+"px"; f.style.width=L.frame.w+"px"; f.style.height=L.frame.h+"px";
  }
  if(wordRef.current){wordRef.current.style.fontSize=L.wordmark.fontSize+"px"; wordRef.current.style.top=L.wordmark.top+"px";}
  L.chips.forEach((c,i)=>{
   const el=chipRefs.current[i];
   if(el)el.style.transform=`translate3d(${c.cx}px,${c.cy}px,0) translate(-50%,${-L.chip.d/2}px)`;
  });
  if(rowsRef.current){
   rowsRef.current.style.left=L.rows.left+"px"; rowsRef.current.style.right=L.rows.right?L.rows.right+"px":"auto";
   rowsRef.current.style.top=L.rows.top+"px"; rowsRef.current.style.transform=L.rows.translateY?`translateY(${L.rows.translateY}%)`:"none";
   rowsRef.current.style.gap=L.rows.rg+"px";
   rowsRef.current.style.textAlign="";
  }
  if(ctaRef.current){ctaRef.current.style.top=L.cta.top+"px"; ctaRef.current.style.gap=L.cta.gap+"px";}
  if(deviceRef.current)deviceRef.current.style.width=Math.max(L.K0.w,L.K1.w,L.K2.w,L.K4.w)+"px";
  root.classList.toggle(css.portrait,L.portrait);
  root.style.setProperty("--vh",L.vh+"px");
 },[]);

 const recompute=useCallback(()=>{
  const root=rootRef.current, stage=stageRef.current, word=wordRef.current;
  if(!root||!stage||!word)return;
  const vw=root.clientWidth||window.innerWidth;
  const vh=stage.clientHeight||window.innerHeight;
  const navBottom=navRef.current?navRef.current.getBoundingClientRect().bottom:0;
  const measure=(px:number)=>{
   word.style.fontSize=px+"px";
   const range=document.createRange(); range.selectNodeContents(word);
   return range.getBoundingClientRect().width;
  };
  let L=computeLayout(vw,vh,navBottom,0,measure);
  applyLayout(L);
  let labelBottom=0;
  for(const lab of labelRefs.current){if(lab){const r=lab.getBoundingClientRect(); if(r.bottom>labelBottom)labelBottom=r.bottom;}}
  L=computeLayout(vw,vh,navBottom,labelBottom,measure);
  layoutRef.current=L;
  applyLayout(L);
 },[]);

 const snapToState=useCallback((s:number)=>{
  const L=layoutRef.current, ch=channelsRef.current; if(!L||!ch)return;
  const k=keyFor(L,s);
  ch.device.snap([k.x,k.y,k.w]); ch.hero.snap(s===0?1:0); ch.bene.snap(s===2?1:0);
  ch.scene.snap(s===3?1:0); ch.rows.snap(s===2?1:0);
 },[]);

 const syncClassesInstant=useCallback((s:number)=>{
  const root=rootRef.current; if(!root)return;
  root.classList.add(css.snap);
  ingrRef.current?.classList.remove(css.on); beneRef.current?.classList.remove(css.on); sceneRef.current?.classList.remove(css.on);
  if(s===1)ingrRef.current?.classList.add(css.on);
  if(s===2)beneRef.current?.classList.add(css.on);
  if(s===3)sceneRef.current?.classList.add(css.on);
  void root.offsetWidth;
  later(()=>root.classList.remove(css.snap),60);
 },[later]);

 const animateTo=useCallback((to:number,from:number)=>{
  const L=layoutRef.current, ch=channelsRef.current; if(!L||!ch)return;
  const k=keyFor(L,to);
  if(to===3&&from===2)ch.device.set([k.x,k.y,k.w],[0,0,0],[700,1600,1600],["EJ","EY","EJ"]);
  else ch.device.set([k.x,k.y,k.w],0,1150,"EJ");
  ch.hero.set(to===0?1:0,0,700,"EP");
  ch.bene.set(to===2?1:0,0,650,"EP");
  ch.rows.set(to===2?1:0,to===2&&from===3?300:0,to===2?500:400,"EF");
  ch.scene.set(to===3?1:0,to===3?350:0,650,"EP");
  clearTimers();
  ingrRef.current?.classList.remove(css.on); beneRef.current?.classList.remove(css.on); sceneRef.current?.classList.remove(css.on);
  if(to===1){const d=from===0?1000:600; later(()=>{if(stateRef.current===1)ingrRef.current?.classList.add(css.on);},d);}
  if(to===2){const d=from===3?350:550; later(()=>{if(stateRef.current===2)beneRef.current?.classList.add(css.on);},d);}
  if(to===3){later(()=>{if(stateRef.current===3)sceneRef.current?.classList.add(css.on);},1350);}
 },[clearTimers,later]);

 const go=useCallback((raw:number,instant=false)=>{
  const target=clampScene(raw), from=stateRef.current;
  if(!layoutRef.current||!channelsRef.current)return;
  clearTimers();
  const immediate=instant||reducedRef.current;
  if(immediate){
   lockUntilRef.current=0;
   stateRef.current=target;
   snapToState(target);
   syncClassesInstant(target);
   render();
   return;
  }
  stateRef.current=target;
  lockUntilRef.current=performance.now()+1000;
  animateTo(target,from);
 },[animateTo,clearTimers,render,snapToState,syncClassesInstant]);

 const step=useCallback((dir:number)=>{
  if(!reducedRef.current&&performance.now()<lockUntilRef.current)return;
  const from=stateRef.current, target=clampScene(from+dir);
  if(target===from)return;
  go(target,false);
 },[go]);

 const onResize=useCallback(()=>{
  recompute();
  const ch=channelsRef.current; if(!ch)return;
  snapToState(stateRef.current);
  ch.intro.snap(introReadyRef.current||reducedRef.current?0:0.276*(stageRef.current?.clientHeight||window.innerHeight));
  syncClassesInstant(stateRef.current);
  render();
 },[recompute,render,snapToState,syncClassesInstant]);

 useEffect(()=>{
  const root=rootRef.current; if(!root)return;
  const html=document.documentElement;
  const reducedQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedRef.current=reducedQuery.matches;
  html.classList.add("hiven-route","hiven-intro","hiven-lock");
  const prevLang=html.lang;
  html.lang="en";
  document.body.classList.add("hiven-body");
  const links:HTMLLinkElement[]=[];

  const addLink=(rel:string,href:string,cors:boolean)=>{
   const l=document.createElement("link"); l.rel=rel; l.href=href; if(cors)l.crossOrigin="anonymous"; l.dataset.hiven="true";
   document.head.appendChild(l); links.push(l); return l;
  };
  addLink("preconnect","https://fonts.googleapis.com",false);
  addLink("preconnect","https://fonts.gstatic.com",true);
  const fontLink=addLink("stylesheet",FONT_CSS,false);

  recompute();
  const L=layoutRef.current!;
  const vh0=stageRef.current?.clientHeight||window.innerHeight;
  const start=sceneFromView(new URLSearchParams(window.location.search).get("view"));
  const k0=keyFor(L,start);
  channelsRef.current={
   device:new Vec([k0.x,k0.y,k0.w]),hero:new Scalar(start===0?1:0),bene:new Scalar(start===2?1:0),
   rows:new Scalar(start===2?1:0),scene:new Scalar(start===3?1:0),
   intro:new Scalar(reducedRef.current?0:0.276*vh0)
  };
  stateRef.current=start;
  syncClassesInstant(start);
  render();

  let cancelled=false;
  const markReady=()=>{
   if(cancelled||introReadyRef.current)return;
   introReadyRef.current=true;
   recompute();
   const ch=channelsRef.current;
   if(ch){if(reducedRef.current||reducedQuery.matches)ch.intro.snap(0); else ch.intro.set(0,0,1600,"INTRO");}
   html.classList.remove("hiven-intro");
   root.classList.add(css.ready);
  };
  const failsafe=later(markReady,3500);

  const fontsReady=(async()=>{
   try{
    await new Promise<void>(resolve=>{
     if(fontLink.sheet)return resolve();
     const done=()=>resolve();
     fontLink.addEventListener("load",done,{once:true});
     fontLink.addEventListener("error",done,{once:true});
     window.setTimeout(resolve,2500);
    });
    if("fonts" in document){
     const specs=["400 100px Outfit","500 100px Outfit","400 100px 'Playfair Display'","500 100px 'Playfair Display'"];
     await Promise.allSettled(specs.map(spec=>document.fonts.load(spec,"SONIQ 0123456789")));
     await document.fonts.ready;
    }
   }catch{}
  })();
  fontsReady.then(()=>{if(!cancelled)markReady();}).catch(()=>{if(!cancelled)markReady();});

  let lastWheelTime=0,prevDelta=0,accum=0;
  const onWheel=(e:WheelEvent)=>{
   if(e.ctrlKey)return;
   e.preventDefault();
   const now=performance.now();
   let dy=e.deltaY;
   if(e.deltaMode===1)dy*=16; else if(e.deltaMode===2)dy*=window.innerHeight;
   const fresh=(now-lastWheelTime>160)||(Math.abs(dy)>1.6*Math.abs(prevDelta)+4);
   lastWheelTime=now; prevDelta=dy;
   if(reducedRef.current){if(fresh){accum=dy;}else{accum+=dy;} if(Math.abs(accum)>24){const d=accum>0?1:-1;accum=0;step(d);} return;}
   if(now<lockUntilRef.current){if(fresh)accum=0;return;}
   if(fresh)accum=dy; else accum+=dy;
   if(Math.abs(accum)>24){const d=accum>0?1:-1;accum=0;step(d);}
  };
  let touchStart=0,touchUsed=false;
  const onTouchStart=(e:TouchEvent)=>{if(e.touches.length===1){touchStart=e.touches[0].clientY;touchUsed=false;}};
  const onTouchMove=(e:TouchEvent)=>{
   e.preventDefault();
   if(e.touches.length!==1||touchUsed)return;
   if(!reducedRef.current&&performance.now()<lockUntilRef.current)return;
   const dy=e.touches[0].clientY-touchStart;
   if(Math.abs(dy)>40){touchUsed=true;step(dy<0?1:-1);}
  };
  const onKey=(e:KeyboardEvent)=>{
   const t=e.target as HTMLElement|null;
   if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;
   let target:number|null=null;
   if(e.key==="ArrowDown"||e.key==="PageDown"||e.key===" ")target=clampScene(stateRef.current+1);
   else if(e.key==="ArrowUp"||e.key==="PageUp")target=clampScene(stateRef.current-1);
   else if(e.key==="Home")target=0;
   else if(e.key==="End")target=3;
   if(target===null)return;
   e.preventDefault();
   if(e.key==="Home"||e.key==="End"){go(target,false);return;}
   if(!reducedRef.current&&performance.now()<lockUntilRef.current)return;
   if(target!==stateRef.current)go(target,false);
  };
  const onPointer=(e:PointerEvent)=>{
   const p=pointerRef.current;
   p.tx=Math.max(-1,Math.min(1,(e.clientX/window.innerWidth-0.5)*2));
   p.ty=Math.max(-1,Math.min(1,(e.clientY/window.innerHeight-0.5)*2));
   if(glowRef.current)glowRef.current.style.transform=`translate3d(${e.clientX-260}px,${e.clientY-260}px,0)`;
  };
  const onPointerLeave=()=>{pointerRef.current.tx=0;pointerRef.current.ty=0;};

  const api:HivenApi={go:(n,instant)=>go(n,!!instant),get state(){return stateRef.current;}};
  (window as unknown as {hiven?:HivenApi}).hiven=api;
  window.addEventListener("wheel",onWheel,{passive:false});
  window.addEventListener("touchstart",onTouchStart,{passive:true});
  window.addEventListener("touchmove",onTouchMove,{passive:false});
  window.addEventListener("keydown",onKey);
  window.addEventListener("resize",onResize);
  window.addEventListener("pointermove",onPointer,{passive:true});
  document.documentElement.addEventListener("pointerleave",onPointerLeave);
  const onReduced=()=>{
   reducedRef.current=reducedQuery.matches;
   const ch=channelsRef.current; if(!ch)return;
   if(reducedRef.current){
    snapToState(stateRef.current); syncClassesInstant(stateRef.current); render();
    if(introReadyRef.current)ch.intro.snap(0);
   }
  };
  reducedQuery.addEventListener?.("change",onReduced);

  let last=performance.now();
  const frame=(t:number)=>{
   rafRef.current=requestAnimationFrame(frame);
   const dt=Math.min(50,Math.max(0,t-last)); last=t;
   const ch=channelsRef.current; if(!ch)return;
   const p=pointerRef.current;
   p.x+=(p.tx-p.x)*Math.min(1,dt/140); p.y+=(p.ty-p.y)*Math.min(1,dt/140);
   ch.device.advance(dt); ch.hero.advance(dt); ch.bene.advance(dt);
   ch.rows.advance(dt); ch.scene.advance(dt); ch.intro.advance(dt);
   render();
  };
  rafRef.current=requestAnimationFrame(frame);

  return()=>{
   cancelled=true;
   cancelAnimationFrame(rafRef.current);
   window.clearTimeout(failsafe);
   clearTimers();
   window.removeEventListener("wheel",onWheel);
   window.removeEventListener("touchstart",onTouchStart);
   window.removeEventListener("touchmove",onTouchMove);
   window.removeEventListener("keydown",onKey);
   window.removeEventListener("resize",onResize);
   window.removeEventListener("pointermove",onPointer);
   document.documentElement.removeEventListener("pointerleave",onPointerLeave);
   reducedQuery.removeEventListener?.("change",onReduced);
   for(const l of links)l.remove();
   html.classList.remove("hiven-route","hiven-intro","hiven-lock");
   html.lang=prevLang;
   document.body.classList.remove("hiven-body");
   root.classList.remove(css.ready,css.snap);
   const w=window as unknown as {hiven?:HivenApi};
   if(w.hiven===api)delete w.hiven;
  };
 },[]);

 const homeHref=basePath||"/";
 const aboutHref=basePath+"/about";
 const contactHref=basePath+"/contact";

 return <div ref={rootRef} className={css.root+(className?" "+className:"")} data-template-no-translate data-hiven-root data-dna04-artifact={marker??brand??"soniq"}>
  <div ref={glowRef} className={css.glow} aria-hidden="true"/>
  <div ref={stageRef} className={css.stage}>
   <div ref={heroRef} className={css.hero}>
    <div className={css.aurora} aria-hidden="true"><i/><i/><i/></div>
    <div ref={heroFrameRef} className={css.frame} aria-hidden="true">
     <img className={css.heroImg} src={imagePath(assetBase,"hero.jpg")} alt="" draggable={false}/>
    </div>
    <div className={css.rings} aria-hidden="true"><span/><span/><span/></div>
    <Equalizer bars={36} className={css.heroEq}/>
    <h1 ref={wordRef} className={css.wordmark}>{BRAND_LETTERS.map((ch,i)=><span key={i} style={{"--i":i} as CSSProperties}>{ch}</span>)}</h1>
    <div className={css.hint} aria-hidden="true"><span>Scroll</span><i/></div>
   </div>
   <div ref={ingrRef} className={css.ingr}>
    {CHIPS.map((c,i)=><div key={c.name} ref={el=>{chipRefs.current[i]=el;}} className={css.chipWrap}>
     <div className={css.inW} style={{"--i":i} as CSSProperties}>
      <div className={css.chipCircle}><span className={css.icon}><Icon name={c.icon}/></span></div>
      <div ref={el=>{labelRefs.current[i]=el;}} className={css.chipText}>
       <div className={css.chipName}>{c.name}</div>
       <div className={css.chipBenefit}>{c.benefit}</div>
      </div>
     </div>
    </div>)}
   </div>
   <div ref={beneRef} className={css.bene}>
    <div ref={rowsRef} className={css.rows}>
     {ROWS.map(r=><div key={r.title} className={css.row}>
      <div className={css.thumb}><span className={css.icon}><Icon name={r.icon}/></span></div>
      <div className={css.rowText}><h3>{r.title}</h3><p>{r.text}</p></div>
     </div>)}
    </div>
    <Equalizer bars={26} className={css.beneEq}/>
   </div>
   <div ref={sceneRef} className={css.scene}>
    <div ref={sceneFrameRef} className={css.frame} aria-hidden="true">
     <img className={css.sceneImg} src={imagePath(assetBase,"scene.jpg")} alt="" draggable={false}/>
    </div>
    <div className={css.sceneBeam} aria-hidden="true"/>
    <div className={css.sceneParticles} aria-hidden="true">
     {PARTICLES.map((q,i)=><span key={i} style={{"--x":q.x,"--dl":q.dl,"--du":q.du,"--s":q.s} as CSSProperties}/>)}
    </div>
    <Equalizer bars={44} className={css.sceneEq}/>
    <div ref={ctaRef} className={css.cta}>
     <h2 className={css.tagline}>
      {["HEAR","EVERY","DETAIL,"].map((w,i)=><Fragment key={w}><span style={{"--i":i} as CSSProperties}>{w}</span>{" "}</Fragment>)}
      <br/>
      {["FEEL","EVERY","NOTE."].map((w,i)=><Fragment key={w}><span style={{"--i":i+3} as CSSProperties}>{w}</span>{" "}</Fragment>)}
     </h2>
     <div className={css.ctaActions}>
      <a className={css.discover} href="#home" onClick={e=>{e.preventDefault();go(0);}}>Discover</a>
      <a className={css.secondary} href={aboutHref}>Meet {brand||"SONIQ"}</a>
     </div>
    </div>
   </div>
   <img ref={deviceRef} className={css.device} src={imagePath(assetBase,"device.png")} alt="SONIQ wireless headphones" draggable={false} decoding="async"/>
   <div className={css.dots} role="group" aria-label="Scenes">
    {[0,1,2,3].map(i=><button key={i} type="button" aria-label={"Scene "+(i+1)} onClick={()=>go(i)} ref={el=>{dotRefs.current[i]=el;}}/>)}
   </div>
  </div>
  <nav ref={navRef} className={css.nav} aria-label="SONIQ">
   <span className={css.brand}>SONIQ<i/></span>
   <div className={css.navLinks}>
    <a href={homeHref} onClick={e=>{e.preventDefault();go(0);}}>Home</a>
    <a href={homeHref+"?view=products"} onClick={e=>{e.preventDefault();go(1);}}>Products</a>
    <a href={homeHref+"?view=features"} onClick={e=>{e.preventDefault();go(2);}}>Features</a>
    <a href={aboutHref}>About</a>
    <a href={contactHref}>Contact</a>
   </div>
  </nav>
 </div>;
}
