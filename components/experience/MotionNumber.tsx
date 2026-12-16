"use client";
import {useEffect,useRef,useState} from "react";
export function MotionNumber({value}:{value:string}){
 const ref=useRef<HTMLSpanElement>(null);const [run,setRun]=useState(false);
 useEffect(()=>{const el=ref.current;if(!el||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
 const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setRun(true);obs.disconnect()}},{threshold:.45});obs.observe(el);return()=>obs.disconnect()},[]);
 let digit=0;
 return <span ref={ref} className="ath-number" data-athena-no-translate aria-label={value}><span aria-hidden="true" className="ath-number-visual">{Array.from(value).map((ch,i)=>{if(!/^[0-9]$/.test(ch))return <span key={i}>{ch}</span>;const index=digit++,n=Number(ch),count=10+n;return <span key={i} className="ath-digit"><span className={run?"ath-digit-track is-running":"ath-digit-track"} style={{transform:"translateY(-"+count+"em)",animationDelay:index*45+"ms",animationDuration:850+index*65+"ms"}}>{Array.from({length:count+1},(_,k)=><span key={k}>{k%10}</span>)}</span></span>})}</span></span>
}
