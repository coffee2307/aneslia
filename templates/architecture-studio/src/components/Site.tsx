"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import site from "../data/site.json";
import {ArchitectureExperience} from "./ArchitectureExperience";
import {FormaAtlas} from "./FormaAtlas";
import "./GeistLocal.module.css";
import s from "./FormaFrame.module.css";
type Section="home"|"work"|"services"|"about"|"contact"|"detail";
const nav=[["Work","/work"],["Index","/services"],["Events","/about"],["Projects","/work"]] as const;
function Logo(){return <svg width="28" height="28" viewBox="0 0 256 256" fill="#1a1a1a" aria-hidden="true"><path d="M 144 256 L 27.598 256 L 144 139.598 Z M 256 207.5 L 200 256 L 200 56 L 0 56 L 48 0 L 256 0 Z M 0 204.402 L 0 112 L 92.402 112 Z"/></svg>}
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
  };
  window.addEventListener("keydown",k);
  return()=>{window.removeEventListener("keydown",k);document.body.style.overflow=before;opener.current?.focus()};
 },[open]);
 return <div className={s.shell} data-world="architecture-studio">
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&display=swap"/>
  <header className={s.header}>
   <Link href={basePath} className={s.logo} aria-label="FORMA home"><Logo/></Link>
   <button ref={opener} className={s.menu} type="button" onClick={()=>setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="forma-menu"><span/><span/></button>
   <Link className={s.meeting} href={basePath+"/contact"}>Book a meeting</Link><span className={s.spacer} aria-hidden="true"/>
  </header>
  <div className={s.overlay} data-open={open} aria-hidden="true" onClick={()=>setOpen(false)}/>
  <aside id="forma-menu" ref={drawer} className={s.drawer} data-open={open} aria-label="Navigation menu" role="dialog" aria-modal={open?true:undefined} inert={!open}>
   <div className={s.drawerHead}><Link href={basePath} aria-label="FORMA home" onClick={()=>setOpen(false)}><Logo/></Link><button ref={close} className={s.close} type="button" onClick={()=>setOpen(false)} aria-label="Close menu"><span/><span/></button></div>
   <nav className={s.drawerLinks}>{nav.map(([label,path],i)=><Link key={label} href={basePath+path} onClick={()=>setOpen(false)} style={{transitionDelay:open?150+i*60+"ms":"0ms"}}>{label}</Link>)}</nav>
   <div className={s.drawerCta}><Link href={basePath+"/contact"} className={s.meeting} onClick={()=>setOpen(false)}>Book a meeting</Link></div>
  </aside>
  <main className={section==="home"?s.home:s.inner}>
  {section==="home"?<ArchitectureExperience basePath={basePath} assetBase={assetBase}/>:<div data-dna04-artifact="architecture-studio-atlas"><FormaAtlas section={section} itemIndex={itemIndex} basePath={basePath} assetBase={assetBase} images={site.images}/></div>}
  </main>
 </div>
}