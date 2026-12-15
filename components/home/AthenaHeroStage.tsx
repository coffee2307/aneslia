"use client";
import {useState} from "react";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import Link from "next/link";

const previews=[
 {slug:"creative-studio",name:"Creative Studio"},
 {slug:"pet-store",name:"Pet Store"}
] as const;

export function AthenaHeroStage(){
 const [active,setActive]=useState(0);
 const {language}=useAthenaLanguage();
 const en=language==="en";
 return <section className="athena-hero-windows-v24" data-athena-no-translate aria-label={en?"Explore website templates":"Kh\u00e1m ph\u00e1 m\u1eabu website"}>
  <div className="hero-windows-stage" data-active={active}>
   {[previews[active],previews[1-active]].map((item,i)=><button key={i} type="button" className={"hero-preview-window "+(i===0?"is-primary":"is-secondary")} onClick={()=>i===1&&setActive(1-active)} aria-pressed={i===0} aria-label={(en?"Preview ":"Xem tr\u01b0\u1edbc ")+item.name}>
    <span key={item.slug} className="hero-window-content">
     <span className="hero-window-chrome"><span className="hero-window-dots" aria-hidden="true"><i/><i/><i/></span><span className="hero-window-name">{item.name}</span><span className="hero-window-status" aria-hidden="true">{i===0?"\u25CF":"\u21C4"}</span></span>
     <span className="hero-window-image"><LocalizedTemplateImage slug={item.slug} altVi={"Giao di\u1ec7n "+item.name} altEn={"Preview of "+item.name} fill priority sizes="(max-width:760px) 80vw, 42vw" style={{objectFit:"contain",objectPosition:"center"}}/></span>
    </span>
   </button>)}
   <div className="hero-windows-caption"><span className="hero-preview-index"><i aria-hidden="true"/>{en?"Template previews":"M\u1eabu website"} <b>0{active+1} / 02</b></span><Link href={"/template-demos/"+previews[active].slug+"?lang="+language}>{en?"Explore ":"Tr\u1ea3i nghi\u1ec7m "}{previews[active].name} <span aria-hidden="true">{"\u2192"}</span></Link><small className="hero-preview-hint">{en?"Select the smaller window to switch.":"Ch\u1ea1m khung nh\u1ecf \u0111\u1ec3 \u0111\u1ed5i m\u1eabu."}</small></div>
  </div>
 </section>;
}
