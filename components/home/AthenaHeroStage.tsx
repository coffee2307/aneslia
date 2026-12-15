"use client";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import Link from "next/link";
const previews=[
 {slug:"creative-studio",name:"Creative Studio",vi:"Studio \u00b7 H\u1ed3 s\u01a1 n\u0103ng l\u1ef1c",en:"Studio \u00b7 Portfolio"},
 {slug:"pet-store",name:"Pet Store",vi:"C\u1eeda h\u00e0ng \u00b7 Th\u01b0\u01a1ng m\u1ea1i",en:"Shop \u00b7 E-commerce"}
] as const;
export function AthenaHeroStage(){
 const {language}=useAthenaLanguage();
 const en=language==="en";
 return <section className="athena-hero-gallery-v23" data-athena-no-translate aria-label={en?"Website templates":"M\u1eabu website"}>
  <div className="hero-gallery-heading"><div><h2>{en?"Website templates":"M\u1eabu website"}</h2><p>{en?"Explore interactive demos.":"Kh\u00e1m ph\u00e1 c\u00e1c m\u1eabu t\u01b0\u01a1ng t\u00e1c."}</p></div><Link href="/services/web-development/templates">{en?"View all":"Xem t\u1ea5t c\u1ea3"} <span aria-hidden="true">{"\u2192"}</span></Link></div>
  <div className="hero-gallery-grid">
   {previews.map((item,i)=><Link key={item.slug} className="hero-gallery-card" href={"/template-demos/"+item.slug+"?lang="+language} aria-label={(en?"Explore ":"Kh\u00e1m ph\u00e1 ")+item.name}>
    <div className="hero-gallery-image"><LocalizedTemplateImage slug={item.slug} altVi={"Giao di\u1ec7n m\u1eabu "+item.name} altEn={"Preview of "+item.name} fill priority={i===0} loading={i===0?undefined:"eager"} sizes="(max-width:760px) 44vw, 25vw" style={{objectFit:"contain",objectPosition:"center"}}/></div>
    <div className="hero-gallery-card-body"><div><h3>{item.name}</h3><p>{en?item.en:item.vi}</p></div><span className="hero-gallery-arrow" aria-hidden="true">{"\u2192"}</span></div>
   </Link>)}
  </div>
 </section>;
}
