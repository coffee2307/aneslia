"use client";
/* HIVEN raw honey four-scene pinned product story. All measurements follow the owner brief. */
import {useCallback,useEffect,useRef,useState} from "react";
import css from "../hiven.module.css";
import "./hiven-global.css";
import {Scalar,Vec} from "./engine";
import {ASSETS,FONT_CSS,JAR_CROP,HAND_CROP,JAR_R,processCutout} from "./assets";
import {CHIPS,ROWS,computeLayout,type Layout,type Key} from "./layout";

const NAV:[string,number][]=[["Home",0],["Products",1],["About",2],["Reviews",2],["Contact",3]];
type Channels={jar:Vec;hero:Scalar;bene:Scalar;handOut:Scalar;rows:Scalar;scene:Scalar;intro:Scalar};
type HivenApi={go:(n:number,instant?:boolean)=>void;readonly state:number};
type VideoState={active:"A"|"B";incoming:"A"|"B"|null;crossfading:boolean;fadeStart:number;started:boolean};
const clampScene=(n:number)=>Math.max(0,Math.min(3,Math.round(n)));
const keyFor=(L:Layout,s:number):Key=>s===0?L.K0:s===1?L.K1:s===2?L.K2:L.K4;

export function HivenStory({brand,className,marker}:{brand?:string;className?:string;marker?:string}={}){
 const [jarSrc,setJarSrc]=useState<string>(ASSETS.jar);
 const [handSrc,setHandSrc]=useState<string>(ASSETS.hand);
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
 const jarRef=useRef<HTMLImageElement>(null);
 const handRef=useRef<HTMLImageElement>(null);
 const videoARef=useRef<HTMLVideoElement>(null);
 const videoBRef=useRef<HTMLVideoElement>(null);
 const chipRefs=useRef<(HTMLDivElement|null)[]>([]);
 const labelRefs=useRef<(HTMLDivElement|null)[]>([]);
 const layoutRef=useRef<Layout|null>(null);
 const channelsRef=useRef<Channels|null>(null);
 const stateRef=useRef(0);
 const lockUntilRef=useRef(0);
 const reducedRef=useRef(false);
 const introReadyRef=useRef(false);
 const videoStateRef=useRef<VideoState>({active:"A",incoming:null,crossfading:false,fadeStart:0,started:false});
 const timersRef=useRef<Set<number>>(new Set());
 const rafRef=useRef(0);
 const blobUrlsRef=useRef<string[]>([]);

 const later=(fn:()=>void,ms:number)=>{
  const id=window.setTimeout(()=>{timersRef.current.delete(id);fn();},ms);
  timersRef.current.add(id); return id;
 };
 const clearTimers=()=>{for(const id of timersRef.current)window.clearTimeout(id);timersRef.current.clear();};

 const render=useCallback(()=>{
  const L=layoutRef.current, ch=channelsRef.current;
  const jar=jarRef.current, hand=handRef.current;
  if(!L||!ch||!jar||!hand)return;
  const [jx,jy,jw]=ch.jar.value;
  const W=Math.max(L.K0.w,L.K1.w,L.K2.w,L.K4.w);
  jar.style.transform=`translate3d(${jx-W/2}px,${jy-W*JAR_R+ch.intro.value}px,0) scale(${jw/W})`;
  const h=ch.hero.value, b=ch.bene.value, sc=ch.scene.value, ho=ch.handOut.value;
  if(heroRef.current)heroRef.current.style.opacity=String(h);
  if(heroFrameRef.current)heroFrameRef.current.style.transform=`scale(${1+(1-h)*0.06})`;
  if(beneRef.current)beneRef.current.style.transform=`translateY(${(1-b)*100}%)`;
  if(sceneRef.current)sceneRef.current.style.transform=`translateY(${(1-sc)*100}%)`;
  if(rowsRef.current)rowsRef.current.style.opacity=String(ch.rows.value);
  hand.style.transform=`translate3d(${L.hand.hx0-ho*(L.hand.hx0+1.05*L.hand.hw)}px,${L.hand.top+(1-b)*L.vh}px,0)`;
  if(navRef.current)navRef.current.classList.toggle(css.light,sc>0.96);
 },[]);

 const updateVideo=useCallback(()=>{
  const A=videoARef.current, B=videoBRef.current;
  if(!A||!B)return;
  const ch=channelsRef.current;
  if(!ch)return;
  if(!introReadyRef.current||reducedRef.current){
   if(!A.paused)A.pause(); if(!B.paused)B.pause(); return;
  }
  const hidden=stateRef.current!==0&&ch.hero.value<0.01;
  if(hidden){ if(!A.paused)A.pause(); if(!B.paused)B.pause(); return; }
  const vs=videoStateRef.current;
  if(!vs.started){
   vs.started=true; vs.active="A"; A.currentTime=0; A.style.opacity="0";
   const p=A.play(); if(p&&p.catch)p.catch(()=>{});
  }
  const active=vs.active==="A"?A:B, incoming=vs.active==="A"?B:A;
  if(vs.crossfading){
   const t=performance.now()-vs.fadeStart;
   const inc=vs.incoming==="A"?A:B;
   inc.style.opacity=String(Math.min(1,Math.max(0,t/600)));
   if(t>=600){
    active.pause(); active.style.opacity="0"; active.style.zIndex="1";
    inc.style.zIndex="1"; inc.style.opacity="1";
    vs.active=vs.incoming||vs.active; vs.incoming=null; vs.crossfading=false;
   }
   return;
  }
  if(active.paused){ const p=active.play(); if(p&&p.catch)p.catch(()=>{}); }
  else if(active.style.opacity!=="1")active.style.opacity="1";
  if(active.readyState>=2&&active.duration&&active.currentTime>=active.duration-0.6){
   const name=vs.active==="A"?"B":"A";
   incoming.currentTime=0; incoming.style.opacity="0"; incoming.style.zIndex="2";
   const p=incoming.play(); if(p&&p.catch)p.catch(()=>{});
   vs.incoming=name; vs.crossfading=true; vs.fadeStart=performance.now();
  }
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
  if(jarRef.current)jarRef.current.style.width=Math.max(L.K0.w,L.K1.w,L.K2.w,L.K4.w)+"px";
  if(handRef.current)handRef.current.style.width=L.hand.hw+"px";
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
  ch.jar.snap([k.x,k.y,k.w]); ch.hero.snap(s===0?1:0); ch.bene.snap(s===2?1:0);
  ch.scene.snap(s===3?1:0); ch.rows.snap(s===2?1:0); ch.handOut.snap(s===3?1:0);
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
  if(to===3&&from===2)ch.jar.set([k.x,k.y,k.w],[0,0,0],[700,1600,1600],["EJ","EY","EJ"]);
  else ch.jar.set([k.x,k.y,k.w],0,1150,"EJ");
  ch.hero.set(to===0?1:0,0,700,"EP");
  ch.bene.set(to===2?1:0,0,650,"EP");
  ch.rows.set(to===2?1:0,to===2&&from===3?300:0,to===2?500:400,"EF");
  ch.scene.set(to===3?1:0,to===3?350:0,650,"EP");
  if(to===3)ch.handOut.set(1,0,600,"EP");
  else if(to===2&&from===3)ch.handOut.set(0,150,650,"EP");
  else ch.handOut.set(0,0,650,"EP");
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
  html.classList.add("hiven-route","hiven-intro");
  const prevLang=html.lang;
  html.lang="en";
  document.body.classList.add("hiven-body");
  const links:HTMLLinkElement[]=[];

  const addLink=(rel:string,href:string,cors:boolean)=>{
   const l=document.createElement("link"); l.rel=rel; l.href=href; if(cors)l.crossOrigin="anonymous"; l.dataset.hiven="true";
   document.head.appendChild(l); links.push(l); return l;
  };
  addLink("preconnect","https://images.higgs.ai",true);
  addLink("preconnect","https://fonts.googleapis.com",false);
  addLink("preconnect","https://fonts.gstatic.com",true);
  const fontLink=addLink("stylesheet",FONT_CSS,false);

  recompute();
  const L=layoutRef.current!;
  const vh0=stageRef.current?.clientHeight||window.innerHeight;
  channelsRef.current={
   jar:new Vec([L.K0.x,L.K0.y,L.K0.w]),hero:new Scalar(1),bene:new Scalar(0),handOut:new Scalar(0),
   rows:new Scalar(0),scene:new Scalar(0),intro:new Scalar(reducedRef.current?0:0.276*vh0)
  };
  stateRef.current=0;
  render();

  let cancelled=false;
  const A=videoARef.current, B=videoBRef.current;
  if(A){A.muted=true; A.playsInline=true;} if(B){B.muted=true; B.playsInline=true;}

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
     await Promise.allSettled(specs.map(spec=>document.fonts.load(spec,"HIVEN 0123456789")));
     await document.fonts.ready;
    }
   }catch{}
  })();
  const cutouts=(async()=>{
   const [jar,hand]=await Promise.all([processCutout(ASSETS.jar,JAR_CROP),processCutout(ASSETS.hand,HAND_CROP)]);
   for(const c of [jar,hand]){if(c.blobUrl){if(cancelled){URL.revokeObjectURL(c.blobUrl);}else{blobUrlsRef.current.push(c.blobUrl);}}}
   if(cancelled)return;
   if(jar.blobUrl)setJarSrc(jar.blobUrl);
   if(hand.blobUrl)setHandSrc(hand.blobUrl);
  })();
  Promise.all([fontsReady,cutouts]).then(()=>{if(!cancelled)markReady();}).catch(()=>{if(!cancelled)markReady();});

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

  const api:HivenApi={go:(n,instant)=>go(n,!!instant),get state(){return stateRef.current;}};
  (window as unknown as {hiven?:HivenApi}).hiven=api;
  window.addEventListener("wheel",onWheel,{passive:false});
  window.addEventListener("touchstart",onTouchStart,{passive:true});
  window.addEventListener("touchmove",onTouchMove,{passive:false});
  window.addEventListener("keydown",onKey);
  window.addEventListener("resize",onResize);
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
   ch.jar.advance(dt); ch.hero.advance(dt); ch.bene.advance(dt); ch.handOut.advance(dt);
   ch.rows.advance(dt); ch.scene.advance(dt); ch.intro.advance(dt);
   updateVideo();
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
   reducedQuery.removeEventListener?.("change",onReduced);
   if(A){A.pause();A.removeAttribute("src");A.load();}
   if(B){B.pause();B.removeAttribute("src");B.load();}
   for(const u of blobUrlsRef.current)URL.revokeObjectURL(u);
   blobUrlsRef.current=[];
   for(const l of links)l.remove();
   html.classList.remove("hiven-route","hiven-intro");
   html.lang=prevLang;
   document.body.classList.remove("hiven-body");
   root.classList.remove(css.ready,css.snap);
   const w=window as unknown as {hiven?:HivenApi};
   if(w.hiven===api)delete w.hiven;
  };
 },[]);

 return <div ref={rootRef} className={css.root+(className?" "+className:"")} data-template-no-translate data-hiven-root data-dna04-artifact={marker??brand??"hiven"}>
  <div ref={stageRef} className={css.stage}>
   <div ref={heroRef} className={css.hero}>
    <div ref={heroFrameRef} className={css.frame}>
     <img className={css.heroImg} src={ASSETS.hero} alt="" draggable={false}/>
     <video ref={videoARef} className={css.heroVideo} src={ASSETS.video} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}/>
     <video ref={videoBRef} className={css.heroVideo} src={ASSETS.video} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}/>
    </div>
    <h1 ref={wordRef} className={css.wordmark}>HIVEN</h1>
   </div>
   <div ref={ingrRef} className={css.ingr}>
    {CHIPS.map((c,i)=><div key={c.name} ref={el=>{chipRefs.current[i]=el;}} className={css.chipWrap}>
     <div className={css.inW}>
      <div className={css.chipCircle}><i style={{backgroundImage:`url(${c.sheet===1?ASSETS.sheet1:ASSETS.sheet2})`,backgroundPosition:c.pos}}/></div>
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
      <div className={css.thumb}><i style={{backgroundImage:`url(${r.sheet===1?ASSETS.sheet1:ASSETS.sheet2})`,backgroundPosition:r.pos}}/></div>
      <div className={css.rowText}><h3>{r.title}</h3><p>{r.text}</p></div>
     </div>)}
    </div>
   </div>
   <div ref={sceneRef} className={css.scene}>
    <div ref={sceneFrameRef} className={css.frame}>
     <img className={css.sceneImg} src={ASSETS.scene} alt="" draggable={false}/>
    </div>
    <div ref={ctaRef} className={css.cta}>
     <h2 className={css.tagline}>FROM THE HIVE,<br/>STRAIGHT TO YOU.</h2>
     <a className={css.discover} href="#home" onClick={e=>{e.preventDefault();go(0);}}>Discover</a>
    </div>
   </div>
   <img ref={jarRef} className={css.jar} src={jarSrc} alt="HIVEN raw honey jar" draggable={false} crossOrigin="anonymous" decoding="async"/>
   <img ref={handRef} className={css.hand} src={handSrc} alt="" aria-hidden="true" draggable={false} crossOrigin="anonymous" decoding="async"/>
  </div>
  <nav ref={navRef} className={css.nav} aria-label="HIVEN">
   {NAV.map(([label,scene])=><a key={label} href={"#"+label.toLowerCase()} onClick={e=>{e.preventDefault();go(scene);}}>{label}</a>)}
  </nav>
 </div>;
}
