"use client";
import {useEffect,useState} from "react";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
export function CinematicTitle(){
 const {language}=useAthenaLanguage();
 const [ready,setReady]=useState(false);
 useEffect(()=>{setReady(true)},[]);
 const lines=language==="en"?["Professional websites.","Reasonable costs."]:["Website chuyên nghiệp.","Chi phí hợp lý."];
 return <h1 id="hero-title" data-athena-no-translate className={"ath-cinematic-title"+(ready?" ath-title-ready":"")} aria-label={lines.join(" ")}>{lines.map((line,i)=><span key={line} className={"ath-title-line"+(i?" ath-title-accent":"")} aria-hidden="true">{line.split(" ").map((word,j)=><span className="ath-word-mask" key={j}><span style={{"--word-delay":(i*180+j*75)+"ms"} as React.CSSProperties}>{word}</span></span>)}</span>)}</h1>
}
