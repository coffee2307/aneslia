"use client";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
export function CinematicTitle(){
 const {language}=useAnesliaLanguage();
 const lines=language==="en"?["Professional websites.","Reasonable costs."]:["Website chuyên nghiệp.","Chi phí hợp lý."];
 return <h1 id="hero-title" data-athena-no-translate className="ath-cinematic-title ath-title-ready" aria-label={lines.join(" ")}>{lines.map((line,i)=><span key={line} className={"ath-title-line"+(i?" ath-title-accent":"")} aria-hidden="true"><span className="ath-title-text">{line}</span></span>)}</h1>
}
