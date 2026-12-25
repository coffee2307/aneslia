"use client";
/* HIVEN subpages: full About and Contact pages in the music theme. */
import {useEffect,useState,type ReactNode} from "react";
import "./hiven-global.css";
import p from "./hiven-pages.module.css";
import {imagePath} from "./assets";
import {Icon,type IconName} from "./icons";

type PageProps={basePath?:string;assetBase?:string;brand?:string};

function useRouteTheme(){
 useEffect(()=>{
  const html=document.documentElement;
  html.classList.add("hiven-route");
  const prevLang=html.lang;
  html.lang="en";
  return()=>{html.classList.remove("hiven-route");html.lang=prevLang;};
 },[]);
}

function Header({basePath,active,brand}:{basePath:string;active:"about"|"contact";brand:string}){
 const home=basePath||"/";
 return <header className={p.top}>
  <a className={p.logo} href={home} aria-label={brand+" home"}>{brand}</a>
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
   <a href="mailto:hello@hiven.audio">hello@hiven.audio</a>
   <span>Mon–Fri, 9:00–18:00 (GMT+7)</span>
  </div>
  <div className={p.footNote}>
   <span>© 2026 HIVEN Audio. A fictional brand made for this Aneslia Studio demo template.</span>
  </div>
 </footer>;
}

function Shell({basePath,active,brand,children}:{basePath:string;active:"about"|"contact";brand:string;children:ReactNode}){
 useRouteTheme();
 return <div className={p.page} data-template-no-translate data-hiven-root data-dna04-artifact={"hiven-"+active}>
  <Header basePath={basePath} active={active} brand={brand}/>
  <main className={p.main}>{children}</main>
  <Footer basePath={basePath} brand={brand}/>
 </div>;
}

const stats:[string,string][]=[
 ["40h","Playtime on one charge"],
 ["24-bit","Hi-res audio over USB-C and wireless"],
 ["40mm","Hand-tuned dynamic drivers"],
 ["2yr","Limited warranty on every pair"]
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

export function HivenAbout({basePath="",assetBase,brand="HIVEN"}:PageProps){
 return <Shell basePath={basePath} active="about" brand={brand}>
  <section className={p.hero}>
   <span className={p.eyebrow}>About HIVEN</span>
   <h1>Sound,<br/>shaped around you.</h1>
   <p className={p.lede}>HIVEN builds wireless headphones for people who listen closely. Clear detail, calm design and comfort that lasts from the first track to the last.</p>
  </section>
  <figure className={p.wide}>
   <img src={imagePath(assetBase,"about.jpg")} alt="Musician listening to music with HIVEN headphones in a recording studio" loading="lazy"/>
  </figure>
  <section className={p.split}>
   <div>
    <span className={p.eyebrow}>Our story</span>
    <h2>From a small listening room.</h2>
   </div>
   <div className={p.body}>
    <p>HIVEN started in 2021 as a weekend project between an audio engineer and an industrial designer. They were tired of headphones that measured well on paper but felt tiring after an hour of real listening.</p>
    <p>So they tuned by ear first, in real rooms, with real albums. That habit still guides every product we design: quiet design, honest materials and sound that lets the music stay in front.</p>
   </div>
  </section>
  <section className={p.stats} aria-label="HIVEN in numbers">
   {stats.map(([value,label])=><div key={label} className={p.stat}>
    <strong>{value}</strong><span>{label}</span>
   </div>)}
  </section>
  <section className={p.values}>
   <span className={p.eyebrow}>What we value</span>
   <div className={p.grid3}>
    {values.map(v=><article key={v.title} className={p.card}>
     <span className={p.cardIcon}><Icon name={v.icon}/></span>
     <h3>{v.title}</h3>
     <p>{v.text}</p>
    </article>)}
   </div>
  </section>
  <section className={p.steps}>
   <span className={p.eyebrow}>How we tune</span>
   <ol className={p.stepList}>
    {steps.map(([n,title,text])=><li key={n} className={p.step}>
     <span className={p.stepNum}>{n}</span>
     <h3>{title}</h3>
     <p>{text}</p>
    </li>)}
   </ol>
  </section>
  <section className={p.band}>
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

export function HivenContact({basePath="",assetBase,brand="HIVEN"}:PageProps){
 const [status,setStatus]=useState("");
 const send=(form:HTMLFormElement)=>{
  const data=new FormData(form);
  const name=String(data.get("name")||"").trim();
  const email=String(data.get("email")||"").trim();
  const topic=String(data.get("topic")||topics[0]);
  const message=String(data.get("message")||"").trim();
  if(!name||!email||!message){setStatus("Please fill in your name, email and message.");return;}
  const body=`Name: ${name}\nEmail: ${email}\n\n${message}`;
  window.location.href="mailto:hello@hiven.audio?subject="+encodeURIComponent("HIVEN — "+topic)+"&body="+encodeURIComponent(body);
  setStatus("Opening your email app with this message.");
 };
 return <Shell basePath={basePath} active="contact" brand={brand}>
  <section className={p.hero}>
   <span className={p.eyebrow}>Contact HIVEN</span>
   <h1>Let's talk<br/>sound.</h1>
   <p className={p.lede}>Questions about a product, press or partnerships? Send a note and we will reply within two working days.</p>
  </section>
  <section className={p.contactGrid}>
   <div className={p.info}>
    <a className={p.infoRow} href="mailto:hello@hiven.audio">
     <span className={p.infoIcon}><Icon name="mail"/></span>
     <span><strong>Email</strong><span>hello@hiven.audio</span></span>
    </a>
    <div className={p.infoRow}>
     <span className={p.infoIcon}><Icon name="pin"/></span>
     <span><strong>Listening studio</strong><span>18 Sound Lane, Hanoi, Vietnam</span></span>
    </div>
    <div className={p.infoRow}>
     <span className={p.infoIcon}><Icon name="clock"/></span>
     <span><strong>Hours</strong><span>Mon–Fri, 9:00–18:00 (GMT+7)</span></span>
    </div>
    <figure className={p.contactPhoto}>
     <img src={imagePath(assetBase,"about.jpg")} alt="Person enjoying music on HIVEN headphones" loading="lazy"/>
    </figure>
   </div>
   <form className={p.form} onSubmit={e=>{e.preventDefault();send(e.currentTarget);}} noValidate>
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
  <section className={p.faq}>
   <span className={p.eyebrow}>Common questions</span>
   <details className={p.qa}><summary>How long does shipping take?</summary><p>Orders leave our studio in 1–2 working days. Standard delivery takes 3–5 working days in Vietnam and 7–12 days for international orders.</p></details>
   <details className={p.qa}><summary>Can I return a pair if it does not fit?</summary><p>Yes. You have 30 days to try your headphones at home. If the fit or the sound is not right, send them back in their original packaging for a full refund.</p></details>
   <details className={p.qa}><summary>What does the warranty cover?</summary><p>Every pair comes with a two-year limited warranty on drivers, battery and frame. Ear cushions are replaceable and sold separately.</p></details>
   <details className={p.qa}><summary>Is HIVEN a real store?</summary><p>No. HIVEN is a fictional audio brand created for this Aneslia Studio template demo. Product details and contact routes are example content.</p></details>
  </section>
  <section className={p.band}>
   <h2>Prefer to look around first?</h2>
   <p>Explore the product story and see what the headphones can do.</p>
   <div className={p.actions}>
    <a className={p.primary} href={basePath||"/"}>Back to the story</a>
   </div>
  </section>
 </Shell>;
}
