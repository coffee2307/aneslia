"use client";
import {useState} from "react";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import Link from "next/link";
const previews=[{slug:"creative-studio",name:"Studio sáng tạo"},{slug:"pet-store",name:"Cửa hàng"}] as const;
export function AthenaHeroStage(){
 const [active,setActive]=useState(0);
 const {language}=useAthenaLanguage();
 const item=previews[active];
 return <figure className="athena-hero-portfolio dna02-preview-stage" aria-label="Website mẫu">
  <div className="athena-hero-preview-image">
   <LocalizedTemplateImage slug={item.slug} altVi={"Website mẫu "+item.name} altEn={"Website preview "+item.slug} fill priority sizes="(max-width:760px) 92vw, 52vw" style={{objectFit:"contain",objectPosition:"center"}}/>
  </div>
  <figcaption className="athena-hero-preview-caption">
   <div className="athena-hero-preview-tabs" role="group" aria-label="Chọn mẫu website">
    {previews.map((p,i)=><button type="button" key={p.slug} aria-pressed={active===i} onClick={()=>setActive(i)}>{p.name}</button>)}
   </div>
   <Link href={"/template-demos/"+item.slug+"?lang="+language}>Xem demo <span aria-hidden="true">→</span></Link>
  </figcaption>
 </figure>;
}
