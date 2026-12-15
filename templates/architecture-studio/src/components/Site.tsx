"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import site from "../data/site.json";
import {ArchitectureExperience} from "./ArchitectureExperience";
import {FormaAtlas} from "./FormaAtlas";
import "./GeistLocal.module.css";
import s from "./FormaFrame.module.css";
type Section="home"|"work"|"services"|"about"|"contact"|"detail";
const nav=[["Projects","/work"],["Services","/services"],["Studio","/about"]] as const;
function Logo(){return <span className={s.brand} data-forma-brand data-template-no-translate><svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M8 40V8H40M16 40V16H40M24 40V24H35" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="miter"/><path d="M8 40H24" stroke="currentColor" strokeWidth="2.6"/></svg><span>FORMA<small>SPATIAL ATELIER</small></span></span>}
export function Site({section="home",itemIndex=1,basePath="/template-demos/architecture-studio",assetBase="/sovereign/architecture-studio"}:{section?:Section;itemIndex?:number;basePath?:string;assetBase?:string;embedded?:boolean}){
 const [open,setOpen]=useState(false);
 const opener=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null),drawer=useRef<HTMLElement>(null);
 useEffect(()=>setOpen(false),[section,itemIndex]);
 useEffect(()=>{
  if(!open)return;
  const before=document.body.style.overflow;document.body.style.overflow="hidden";close.current?.focus();
  const k=(e:KeyboardEvent)=>{
   if(e.key==="Escape"){e.preventDefault();setOpen(false)}
   if(e.key==="Tab"){
    const items=drawer.current?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");if(!items?.length)return;
    const a=items[0],z=items[items.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
   }
  };window.addEventListener("keydown",k);
  return()=>{window.removeEventListener("keydown",k);document.body.style.overflow=before;opener.current?.focus()};
 },[open]);
 return <div className={s.shell} data-world="architecture-studio" data-forma-version="atelier-v2">
  <header className={s.header}>
   <Link href={basePath} className={s.logo} aria-label="FORMA home"><Logo/></Link>
   <nav className={s.desktopNav} aria-label="Main navigation">{nav.map(([label,path])=><Link key={label} href={basePath+path} aria-current={section===path.slice(1)||section==="detail"&&path==="/work"?"page":undefined}>{label}</Link>)}</nav>
   <Link className={s.meeting} href={basePath+"/contact"}>Start a project <span aria-hidden="true">→</span></Link>
   <button ref={opener} className={s.menu} type="button" onClick={()=>setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="forma-menu"><span/><span/></button>
  </header>
  <div className={s.overlay} data-open={open} aria-hidden="true" onClick={()=>setOpen(false)}/>
  <aside id="forma-menu" ref={drawer} className={s.drawer} data-open={open} aria-label="Navigation menu" role="dialog" aria-modal={open?true:undefined} inert={!open}>
   <div className={s.drawerHead}><Link href={basePath} aria-label="FORMA home" onClick={()=>setOpen(false)}><Logo/></Link><button ref={close} className={s.close} type="button" onClick={()=>setOpen(false)} aria-label="Close menu"><span/><span/></button></div>
   <nav className={s.drawerLinks}>{[["Home",""],...nav,["Contact","/contact"]].map(([label,path],i)=><Link key={label} href={basePath+path} onClick={()=>setOpen(false)} style={{transitionDelay:open?100+i*45+"ms":"0ms"}}>{label}</Link>)}</nav>
   <div className={s.drawerCta}><Link href={basePath+"/contact"} className={s.meeting} onClick={()=>setOpen(false)}>Start a project</Link></div>
  </aside>
  <main className={section==="home"?s.home:s.inner}>
  {section==="home"?<ArchitectureExperience basePath={basePath} assetBase={assetBase}/>:<div data-dna04-artifact="architecture-studio-atlas"><FormaAtlas section={section} itemIndex={itemIndex} basePath={basePath} assetBase={assetBase} images={site.images}/></div>}
  </main>
  <footer className={s.footer}><div className={s.footerTop}><Link href={basePath} aria-label="FORMA home"><Logo/></Link><p>Thoughtful spaces. Enduring forms.</p><nav>{nav.map(([label,path])=><Link key={label} href={basePath+path}>{label}</Link>)}<Link href={basePath+"/contact"}>Contact</Link></nav></div><div className={s.footerBottom}><span>FORMA / SPATIAL ATELIER</span><span>Independent concept by Athena Studio</span><span>© 2026</span></div></footer>
 </div>
}
