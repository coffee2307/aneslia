"use client";
/* SONIQ subpages: full About and Contact pages with scroll, counter and hover effects. */
import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from "react";
import "./hiven-global.css";
import p from "./hiven-pages.module.css";
import {imagePath} from "./assets";
import {Icon,type IconName} from "./icons";
import {CursorGlow,Equalizer} from "./effects";

type PageProps={basePath?:string;assetBase?:string;brand?:string};

function useRouteTheme(active:string){
 useEffect(()=>{
  const html=document.documentElement;
  html.classList.add("hiven-route");
  const prevLang=html.lang;
  html.lang="en";
  return()=>{html.classList.remove("hiven-route");html.lang=prevLang;};
 },[active]);
}

function useReveal(active:string){
 useEffect(()=>{
  const nodes=Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const reduced=typeof window!=="undefined"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced||!("IntersectionObserver" in window)){
   for(const n of nodes)n.classList.add(p.in);
   return;
  }
  const io=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(e.isIntersecting){e.target.classList.add(p.in);io.unobserve(e.target);}
   }
  },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  for(const n of nodes)io.observe(n);
  return()=>io.disconnect();
 },[active]);
}

function useScrolled(){
 const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{
  let raf=0;
  const onScroll=()=>{
   if(raf)return;
   raf=requestAnimationFrame(()=>{raf=0;setScrolled(window.scrollY>14);});
  };
  onScroll();
  window.addEventListener("scroll",onScroll,{passive:true});
  return()=>{window.removeEventListener("scroll",onScroll);if(raf)cancelAnimationFrame(raf);};
 },[]);
 return scrolled;
}

function CountUp({to,suffix}:{to:number;suffix:string}){
 const [n,setN]=useState(0);
 const ref=useRef<HTMLSpanElement>(null);
 useEffect(()=>{
  const el=ref.current; if(!el)return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window)){setN(to);return;}
  let raf=0,started=false;
  const run=()=>{
   const t0=performance.now();
   const step=(t:number)=>{
    const k=Math.min(1,(t-t0)/1200);
    setN(Math.round(to*(1-Math.pow(1-k,3))));
    if(k<1)raf=requestAnimationFrame(step);
   };
   raf=requestAnimationFrame(step);
  };
  const io=new IntersectionObserver(es=>{
   if(es.some(e=>e.isIntersecting)&&!started){started=true;io.disconnect();run();}
  },{threshold:.4});
  io.observe(el);
  return()=>{io.disconnect();cancelAnimationFrame(raf);};
 },[to]);
 return <span ref={ref}>{n}{suffix}</span>;
}

const MARQUEE=["SPATIAL AUDIO","ADAPTIVE ANC","HI-RES 24-BIT","40H PLAYTIME","FAST CHARGE","STUDIO DRIVERS","MEMORY FOAM"];

function Marquee(){
 return <div className={p.marquee} aria-hidden="true">
  <div className={p.marqueeTrack}>
   {[0,1].map(copy=><div key={copy} className={p.marqueeGroup}>
    {MARQUEE.map(w=><span key={w}>{w}<i>◆</i></span>)}
   </div>)}
  </div>
 </div>;
}

function Header({basePath,active,brand,scrolled}:{basePath:string;active:"about"|"contact";brand:string;scrolled:boolean}){
 const home=basePath||"/";
 return <header className={p.top+(scrolled?" "+p.topScrolled:"")}>
  <a className={p.logo} href={home} aria-label={brand+" home"}>{brand}<i/></a>
  <nav className={p.links} aria-label={brand}>
   <a href={home}>Home</a>
   <a href={home+"?view=products"}>Products</a>
   <a href={basePath+"/about"} aria-current={active==="about"?"page":undefined}>About</a>
   <a href={basePath+"/contact"} aria-current={active==="contact"?"page":undefined}>Contact</a>
  </nav>
 </header>;
}

function Footer({basePath,brand}:{basePath:string;brand:string}){
 const home=basePath||"/";
 return <footer className={p.foot}>
  <Equalizer bars={22} className={p.footEq}/>
  <div className={p.footBrand}>
   <span className={p.footLogo}>{brand}</span>
   <p>Wireless headphones for people who listen closely.</p>
  </div>
  <div className={p.footCol}>
   <span className={p.footTitle}>Explore</span>
   <a href={home}>Home</a>
   <a href={basePath+"/about"}>About</a>
   <a href={basePath+"/contact"}>Contact</a>
  </div>
  <div className={p.footCol}>
   <span className={p.footTitle}>Contact</span>
   <a href="mailto:hello@soniq.audio">hello@soniq.audio</a>
   <span>Mon–Fri, 9:00–18:00 (GMT+7)</span>
  </div>
  <div className={p.footNote}>
   <span>© 2026 SONIQ Audio. A fictional brand made for this Aneslia Studio demo template.</span>
  </div>
 </footer>;
}

function Shell({basePath,active,brand,children}:{basePath:string;active:"about"|"contact";brand:string;children:ReactNode}){
 useRouteTheme(active);
 useReveal(active);
 const scrolled=useScrolled();
 return <div className={p.page} data-template-no-translate data-hiven-root data-dna04-artifact={"soniq-"+active}>
  <CursorGlow/>
  <div className={p.orbs} aria-hidden="true"><i/><i/><i/></div>
  <Header basePath={basePath} active={active} brand={brand} scrolled={scrolled}/>
  <main className={p.main}>{children}</main>
  <Footer basePath={basePath} brand={brand}/>
 </div>;
}

const stats:{to:number;suffix:string;label:string}[]=[
 {to:40,suffix:"h",label:"Playtime on one charge"},
 {to:24,suffix:"-bit",label:"Hi-res audio over USB-C and wireless"},
 {to:40,suffix:"mm",label:"Hand-tuned dynamic drivers"},
 {to:2,suffix:"yr",label:"Limited warranty on every pair"}
];

const values:{icon:IconName;title:string;text:string}[]=[
 {icon:"spatial",title:"Clarity first",text:"Every tuning choice starts with one question: can you hear the room, the breath and the small details in the mix?"},
 {icon:"comfort",title:"Comfort for hours",text:"Soft memory foam, even clamping force and 268 grams of balanced weight so a long album never feels long."},
 {icon:"shield",title:"Built to be kept",text:"Replaceable ear cushions, a replaceable battery and a steel headband that survives daily commutes and long tours."}
];

const steps:[string,string,string][]=[
 ["01","Listen","We record how music feels in real rooms: trains, studios, kitchens and late-night walks."],
 ["02","Tune","Our engineers shape drivers and noise cancelling by ear, then measure again until both agree."],
 ["03","Refine","Field testers wear each pair for a month before the sound and the fit are signed off."]
];

export function HivenAbout({basePath="",assetBase,brand="SONIQ"}:PageProps){
 return <Shell basePath={basePath} active="about" brand={brand}>
  <section className={p.hero}>
   <span className={`${p.eyebrow} ${p.rise}`} style={{"--d":"0ms"} as CSSProperties}>About {brand}</span>
   <h1 className={p.rise} style={{"--d":"110ms"} as CSSProperties}>Sound,<br/>shaped around you.</h1>
   <p className={`${p.lede} ${p.rise}`} style={{"--d":"240ms"} as CSSProperties}>{brand} builds wireless headphones for people who listen closely. Clear detail, calm design and comfort that lasts from the first track to the last.</p>
  </section>
  <Marquee/>
  <figure className={`${p.wide} ${p.zoom}`} data-reveal>
   <img src={imagePath(assetBase,"about.jpg")} alt={`Musician listening to music with ${brand} headphones in a recording studio`} loading="lazy"/>
  </figure>
  <section className={p.split}>
   <div data-reveal>
    <span className={p.eyebrow}>Our story</span>
    <h2>From a small listening room.</h2>
   </div>
   <div className={`${p.body} ${p.splitBody}`} data-reveal style={{"--d":"120ms"} as CSSProperties}>
    <p>{brand} started in 2021 as a weekend project between an audio engineer and an industrial designer. They were tired of headphones that measured well on paper but felt tiring after an hour of real listening.</p>
    <p>So they tuned by ear first, in real rooms, with real albums. That habit still guides every product we design: quiet design, honest materials and sound that lets the music stay in front.</p>
   </div>
  </section>
  <section className={p.stats} aria-label={`${brand} in numbers`} data-reveal>
   {stats.map((s,i)=><div key={s.label} className={p.stat} data-reveal style={{"--d":`${i*90}ms`} as CSSProperties}>
    <strong><CountUp to={s.to} suffix={s.suffix}/></strong><span>{s.label}</span>
   </div>)}
  </section>
  <section className={p.values}>
   <span className={p.eyebrow} data-reveal>What we value</span>
   <div className={p.grid3}>
    {values.map((v,i)=><article key={v.title} className={p.card} data-reveal style={{"--d":`${i*110}ms`} as CSSProperties}>
     <span className={p.cardIcon}><Icon name={v.icon}/></span>
     <h3>{v.title}</h3>
     <p>{v.text}</p>
    </article>)}
   </div>
  </section>
  <section className={p.steps}>
   <span className={p.eyebrow} data-reveal>How we tune</span>
   <ol className={p.stepList}>
    {steps.map(([n,title,text],i)=><li key={n} className={p.step} data-reveal style={{"--d":`${i*120}ms`} as CSSProperties}>
     <span className={p.stepNum}>{n}</span>
     <h3>{title}</h3>
     <p>{text}</p>
    </li>)}
   </ol>
  </section>
  <section className={p.band} data-reveal>
   <div className={p.bandEq} aria-hidden="true"><Equalizer bars={30}/></div>
   <h2>Ready to hear it?</h2>
   <p>Walk through the four-scene story or send us a note. We answer every message.</p>
   <div className={p.actions}>
    <a className={p.primary} href={basePath||"/"}>Explore the story</a>
    <a className={p.ghost} href={basePath+"/contact"}>Contact us</a>
   </div>
  </section>
 </Shell>;
}

const topics=["Product question","Order support","Press and partnerships","Something else"];

export function HivenContact({basePath="",assetBase,brand="SONIQ"}:PageProps){
 const [status,setStatus]=useState("");
 const send=(form:HTMLFormElement)=>{
  const data=new FormData(form);
  const name=String(data.get("name")||"").trim();
  const email=String(data.get("email")||"").trim();
  const topic=String(data.get("topic")||topics[0]);
  const message=String(data.get("message")||"").trim();
  if(!name||!email||!message){setStatus("Please fill in your name, email and message.");return;}
  const body=`Name: ${name}\nEmail: ${email}\n\n${message}`;
  window.location.href="mailto:hello@soniq.audio?subject="+encodeURIComponent(brand+" — "+topic)+"&body="+encodeURIComponent(body);
  setStatus("Opening your email app with this message.");
 };
 return <Shell basePath={basePath} active="contact" brand={brand}>
  <section className={p.hero}>
   <span className={`${p.eyebrow} ${p.rise}`} style={{"--d":"0ms"} as CSSProperties}>Contact {brand}</span>
   <h1 className={p.rise} style={{"--d":"110ms"} as CSSProperties}>Let's talk<br/>sound.</h1>
   <p className={`${p.lede} ${p.rise}`} style={{"--d":"240ms"} as CSSProperties}>Questions about a product, press or partnerships? Send a note and we will reply within two working days.</p>
  </section>
  <section className={p.contactGrid}>
   <div className={p.info} data-reveal>
    <a className={p.infoRow} href="mailto:hello@soniq.audio">
     <span className={p.infoIcon}><Icon name="mail"/></span>
     <span><strong>Email</strong><span>hello@soniq.audio</span></span>
    </a>
    <div className={p.infoRow}>
     <span className={p.infoIcon}><Icon name="pin"/></span>
     <span><strong>Listening studio</strong><span>18 Sound Lane, Hanoi, Vietnam</span></span>
    </div>
    <div className={p.infoRow}>
     <span className={p.infoIcon}><Icon name="clock"/></span>
     <span><strong>Hours</strong><span>Mon–Fri, 9:00–18:00 (GMT+7)</span></span>
    </div>
    <figure className={`${p.contactPhoto} ${p.zoom}`}>
     <img src={imagePath(assetBase,"about.jpg")} alt={`Person enjoying music on ${brand} headphones`} loading="lazy"/>
    </figure>
   </div>
   <form className={p.form} onSubmit={e=>{e.preventDefault();send(e.currentTarget);}} noValidate data-reveal style={{"--d":"130ms"} as CSSProperties}>
    <h2>Send a message</h2>
    <div className={p.fieldRow}>
     <label className={p.field}><span>Name</span><input name="name" type="text" autoComplete="name" placeholder="Your name" required/></label>
     <label className={p.field}><span>Email</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label>
    </div>
    <label className={p.field}><span>Topic</span>
     <select name="topic" defaultValue={topics[0]}>{topics.map(t=><option key={t} value={t}>{t}</option>)}</select>
    </label>
    <label className={p.field}><span>Message</span><textarea name="message" rows={6} placeholder="Tell us what you need help with." required/></label>
    <button className={p.primary} type="submit">Send message</button>
    <p className={p.formNote} role="status" aria-live="polite">{status||"This demo form opens your email app. No data is stored on this site."}</p>
   </form>
  </section>
  <Marquee/>
  <section className={p.faq}>
   <span className={p.eyebrow} data-reveal>Common questions</span>
   {[
    ["How long does shipping take?","Orders leave our studio in 1–2 working days. Standard delivery takes 3–5 working days in Vietnam and 7–12 days for international orders."],
    ["Can I return a pair if it does not fit?","Yes. You have 30 days to try your headphones at home. If the fit or the sound is not right, send them back in their original packaging for a full refund."],
    ["What does the warranty cover?","Every pair comes with a two-year limited warranty on drivers, battery and frame. Ear cushions are replaceable and sold separately."],
    [`Is ${brand} a real store?`,`No. ${brand} is a fictional audio brand created for this Aneslia Studio template demo. Product details and contact routes are example content.`]
   ].map(([q,a],i)=><details key={q} className={p.qa} data-reveal style={{"--d":`${i*70}ms`} as CSSProperties}><summary>{q}</summary><p>{a}</p></details>)}
  </section>
  <section className={p.band} data-reveal>
   <div className={p.bandEq} aria-hidden="true"><Equalizer bars={30}/></div>
   <h2>Prefer to look around first?</h2>
   <p>Explore the product story and see what the headphones can do.</p>
   <div className={p.actions}>
    <a className={p.primary} href={basePath||"/"}>Back to the story</a>
   </div>
  </section>
 </Shell>;
}
