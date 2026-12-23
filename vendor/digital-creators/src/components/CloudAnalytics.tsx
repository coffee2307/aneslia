'use client';
import {useEffect,useState,useRef} from 'react';

type SDK={enabled:boolean;enable(path?:string):void;disable():void;track(kind:string,path?:string):void;reportResourceError?(kind:string):void};
const sdk=()=> (window as Window & {AnesliaAnalytics?:SDK}).AnesliaAnalytics;
const origin=import.meta.env.VITE_CLOUD_ORIGIN||'';
const site=import.meta.env.VITE_CLOUD_SITE_KEY||'';
function endpoint(){try{const u=new URL(origin);if(/^[a-f0-9]{64}$/i.test(site)&&(u.protocol==='https:'||(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname))))return new URL('/tracker.js',u).href;}catch{}return '';}
const url=endpoint();
export default function CloudAnalytics(){
 const getPath=()=>{const h=window.location.hash.slice(1);return h.startsWith('/')?h.split(/[?#]/)[0]:'/';};const [path,setPath]=useState(getPath);useEffect(()=>{const update=()=>setPath(getPath());window.addEventListener('hashchange',update);return ()=>window.removeEventListener('hashchange',update)},[]);
 const [choice,setChoice]=useState<'yes'|'no'|null>(null),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const last=useRef<string|null>(null),latest=useRef(path);latest.current=path;
 const storage='aneslia.analytics.consent:'+site;
 useEffect(()=>{if(!url)return;try{const v=localStorage.getItem(storage);if(v==='yes'||v==='no')setChoice(v)}catch{}setReady(true)},[storage]);
 useEffect(()=>{
  if(!ready||choice!=='yes'||!url){sdk()?.disable();last.current=null;return;}
  let active=true;const activate=()=>{if(active&&sdk()){sdk()!.enable(latest.current);last.current=latest.current;}};
  if(sdk()){activate();return ()=>{active=false;sdk()?.disable()}}
  let script=document.querySelector<HTMLScriptElement>('script[data-aneslia-tracker]');
  if(!script){script=document.createElement('script');script.src=url;script.dataset.site=site;script.dataset.anesliaTracker='true';script.dataset.autoClicks='true';script.async=true;document.head.appendChild(script)}
  const error=()=>{if(active){setFailed(true);script?.remove()}};
  script.addEventListener('load',activate);script.addEventListener('error',error);
  if(sdk())activate();
  return ()=>{active=false;script?.removeEventListener('load',activate);script?.removeEventListener('error',error);sdk()?.disable()};
 },[choice,ready]);
 useEffect(()=>{if(choice==='yes'&&sdk()?.enabled&&last.current!==path){sdk()?.track('pageview',path);last.current=path}},[path,choice]);
 function decide(v:'yes'|'no'){if(v==='no')sdk()?.disable();setFailed(false);try{localStorage.setItem(storage,v)}catch{}setChoice(v)}
 function reset(){sdk()?.disable();try{localStorage.removeItem(storage)}catch{}setChoice(null);setFailed(false)}
 if(!ready||!url)return null;
 return <aside data-aneslia-privacy aria-label={'Quy\u1ec1n ri\u00eang t\u01b0 ph\u00e2n t\u00edch'} style={{position:'fixed',bottom:12,left:12,zIndex:90,maxWidth:'min(360px,calc(100vw - 24px))',background:'#fff',color:'#222',padding:12,border:'1px solid #aaa',borderRadius:8,fontSize:13}}>{choice===null?<><p>{'Cho ph\u00e9p \u0111o l\u01b0\u1ee3t xem, t\u01b0\u01a1ng t\u00e1c, hi\u1ec7u n\u0103ng v\u00e0 lo\u1ea1i l\u1ed7i k\u1ef9 thu\u1eadt \u0111\u1ec3 c\u1ea3i thi\u1ec7n website? Kh\u00f4ng thu n\u1ed9i dung bi\u1ec3u m\u1eabu qua tracking.'}</p><button type="button" onClick={()=>decide('yes')}>{'\u0110\u1ed3ng \u00fd'}</button>{' '}<button type="button" onClick={()=>decide('no')}>{'T\u1eeb ch\u1ed1i'}</button></>:<><button type="button" onClick={reset}>{'C\u00e0i \u0111\u1eb7t quy\u1ec1n ri\u00eang t\u01b0'}</button>{failed&&<p role="status">{'Kh\u00f4ng t\u1ea3i \u0111\u01b0\u1ee3c tracking; website v\u1eabn ho\u1ea1t \u0111\u1ed9ng.'}</p>}</>}</aside>;
}
