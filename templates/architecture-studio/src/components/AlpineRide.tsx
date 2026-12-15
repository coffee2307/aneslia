"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import manifest from "../data/forma-ride.json";
import s from "./AlpineRide.module.css";

type Lang="vi"|"en";
type Key=[number,number,number,number,number];
const KEYS:Key[][]=[
 [[0,1,1,0,0],[1.2,1,1,0,0],[1.8,1,1.38,0,-.19],[2.05,0,1.5,0,-.25]],
 [[1.7,0,1.22,0,.1],[2.05,1,1.1,0,-.02],[2.6,1,1.3,0,-.066],[3.2,1,1.8,0,-.4],[3.45,0,2.1,0,-.46]],
 [[3.15,0,1,0,0],[3.45,1,1.03,0,0],[4.3,1,1.12,0,0],[4.68,0,1.45,0,.22]],
 [[4.45,0,1.4,0,-.2],[4.78,1,1.3,0,-.15],[5.9,1,1.04,0,0],[6.6,1,1.08,0,0],[7,0,1.12,0,0]],
 [[6.45,0,1.06,0,0],[7,1,1.08,0,0],[8,1,1.14,0,0],[8.5,0,1.45,0,.22]],
 [[8.2,0,1.45,0,-.22],[8.55,1,1.25,0,-.12],[9,1,1.05,0,0],[9.3,0,1.06,0,0]],
 [[9,0,1.1,0,0],[9.3,1,1.05,0,0],[10,1,1,0,0]]
];
const SPANS=[[1.2,2.3],[2.45,3.7],[4.3,5.75],[6.45,7.5],[8,8.7]];
const TAGS=[
 [1,.305,.70,2.15,2.62,"Lối vào riêng","PRIVATE ARRIVAL"],
 [1,.74,.66,2.25,2.62,"Dịch vụ trượt tuyết 24/7","24/7 SKI VALET"],
 [2,.14,.62,3.72,4.32,"Quầy bar bên lò sưởi","FIRESIDE BAR"],
 [2,.5,.62,3.86,4.32,"Lễ tân","CONCIERGE"],
 [2,.85,.70,4,4.32,"Sảnh cư dân","RESIDENTS' LOUNGE"],
 [3,.55,.42,5.8,6.45,"32 · Căn hộ","32 · RESIDENCE"],
 [4,.55,.4,7.52,8,"Căn hộ toàn cảnh","PANORAMIC RESIDENCE"],
 [5,.38,.8,8.72,9.02,"Hồ bơi vô cực","INFINITY POOL"],
 [5,.84,.62,8.8,9.02,"Phòng ăn riêng","PRIVATE DINING"]
] as const;
const clamp=(n:number,a=0,b=1)=>Math.min(b,Math.max(a,n));
const ease=(x:number)=>x<.5?2*x*x:1-(-2*x+2)**2/2;
const lerp=(a:number,b:number,p:number)=>a+(b-a)*p;
function values(k:number,t:number){
 const q=KEYS[k],first=q[0],last=q[q.length-1];
 if(t<first[0])return [first[0]===0?first[1]:0,...first.slice(2)];
 if(t>last[0])return [last[0]===10?last[1]:0,...last.slice(2)];
 for(let i=1;i<q.length;i++)if(t<=q[i][0]){const a=q[i-1],b=q[i],p=ease(clamp((t-a[0])/(b[0]-a[0])));return [1,2,3,4].map(n=>lerp(a[n],b[n],p))}
 return last.slice(1)
}
function frameAt(t:number){
 if(t<1.2||t>=9.3)return null;
 let c=0;for(let i=0;i<SPANS.length;i++)if(t>=SPANS[i][0])c=i;
 const [a,b]=SPANS[c],n=manifest.counts[c];return {c,f:Math.round(clamp((t-a)/(b-a))*(n-1))}
}
function floorAt(t:number){
 if(t<4.35)return 0;
 if(t>=6.45)return Math.min(48,32+Math.floor(clamp((t-6.45)/1.05)*16));
 const steps=[[4.35,1],[4.6,2],[4.85,3],[5,8],[5.12,14],[5.24,21],[5.36,27],[5.46,33],[5.56,34],[5.66,36],[5.76,32]];
 let n=1;for(const [a,v] of steps)if(t>=a)n=v;return n
}
export function AlpineRide({basePath,assetBase,brand}:{basePath:string;assetBase:string;brand:string}){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),[lang,setLang]=useState<Lang>("vi"),[menu,setMenu]=useState(false),[embed,setEmbed]=useState(false),[ready,setReady]=useState(false);
 const [reduced,setReduced]=useState(false);
 const source=assetBase+"/forma-ride/";
 const t=(vi:string,en:string)=>lang==="vi"?vi:en;
 const go=(path:string)=> (basePath+(path==="/"?"":path)||"/")+"?lang="+lang+(embed?"&embed=1":"");
 const jump=(time:number)=>{const el=root.current;if(!el)return;const top=window.scrollY+el.getBoundingClientRect().top;window.scrollTo({top:top+(el.offsetHeight-(stage.current?.offsetHeight||innerHeight))*.96*time/10,behavior:reduced?"auto":"smooth"});setMenu(false)};
 useEffect(()=>{const q=new URLSearchParams(location.search);let l=q.get("lang");if(l!=="vi"&&l!=="en")try{l=localStorage.getItem("athena-studio-language")}catch{}setLang(l==="en"?"en":"vi");setEmbed(q.get("embed")==="1");const m=matchMedia("(prefers-reduced-motion: reduce)"),on=()=>setReduced(m.matches);on();m.addEventListener("change",on);return()=>m.removeEventListener("change",on)},[]);
 useEffect(()=>{if(!menu)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenu(false)};addEventListener("keydown",key);return()=>removeEventListener("keydown",key)},[menu]);
 const changeLang=()=>{const next=lang==="vi"?"en":"vi";setLang(next);const u=new URL(location.href);u.searchParams.set("lang",next);history.replaceState(null,"",u);try{localStorage.setItem("athena-studio-language",next)}catch{}document.documentElement.lang=next};
 useEffect(()=>{
 const el=root.current,st=stage.current,cv=canvas.current;if(!el||!st||!cv)return;const ctx=cv.getContext("2d",{alpha:false});if(!ctx)return;
 const layers=Array.from(st.querySelectorAll<HTMLElement>("[data-scene]")),tags=Array.from(st.querySelectorAll<HTMLElement>("[data-tag]"));
 const q=(name:string)=>st.querySelector<HTMLElement>('[data-part="'+name+'"]')!;
 const hero=q("hero"),explore=q("explore"),dots=q("dots"),counter=q("counter"),small=q("small"),word=q("word"),num=q("num"),rail=q("railLabel"),stat=q("stat"),info=q("info"),dashes=q("dashes"),resi=q("residence"),timeline=q("timeline"),scrub=q("scrub"),now=q("now"),finale=q("finale"),trace=q("trace"),progress=q("progress");
 const cache=new Map<string,HTMLImageElement>(),pending=new Set<string>();let alive=true,raf=0,W=1,H=1,iw=1,ih=1,cur=0,target=0,lastDraw="",lastAtlas="",lastFrame=-1,lastClip=-1,dirty=true,mobile=false;
 const maxCache=innerWidth<820?4:6;
 const resize=()=>{W=st.clientWidth;H=st.clientHeight;mobile=W/H<=2/3&&W<820;dirty=true;st.style.setProperty("--hero-end",Math.ceil(hero.offsetTop+hero.offsetHeight+12)+"px");const ar=2688/1520;iw=Math.ceil(Math.max(W,H*ar));ih=Math.ceil(Math.max(H,W/ar));st.style.setProperty("--iw",iw+"px");st.style.setProperty("--ih",ih+"px");const d=Math.min(devicePixelRatio,innerWidth<820?1.5:2);cv.width=Math.round(W*d);cv.height=Math.round(H*d);lastDraw="";measure()};
 const measure=()=>{const scrollable=Math.max(1,el.offsetHeight-H);target=clamp(-el.getBoundingClientRect().top/(scrollable*.96))*10};
 const show=(e:HTMLElement,b:boolean)=>{if(e.dataset.show!==String(b))e.dataset.show=String(b)};
 const roll=(e:HTMLElement,v:string)=>{if(e.textContent===v)return;const old=e.textContent||"",dir=(Number(v)<Number(old)?-1:1);e.textContent=v;e.animate?.([{transform:"translateY("+dir*12+"px)",opacity:.1},{transform:"translateY(0)",opacity:1}],{duration:reduced?0:280,easing:"cubic-bezier(.2,.8,.2,1)"})};
 const load=(c:number,a:number,priority=false)=>{
  if(c<0||c>=manifest.counts.length||a<0||a>=Math.ceil(manifest.counts[c]/12))return;
  const key=(mobile?"mobile-":"flight-")+c+"-"+a;if(cache.has(key)||pending.has(key)||pending.size>=(priority?6:4)||!alive)return;
  pending.add(key);const im=new Image();im.decoding="async";im.onload=()=>{pending.delete(key);if(!alive)return;cache.set(key,im);dirty=true;while(cache.size>maxCache){const k=cache.keys().next().value as string;if(k===lastAtlas){const saved=cache.get(k)!;cache.delete(k);cache.set(k,saved);continue}cache.delete(k)}};
  im.onerror=()=>pending.delete(key);im.src=source+key+".webp";
 };
 const draw=(c:number,f:number)=>{
  const a=Math.floor(f/12),key=(mobile?"mobile-":"flight-")+c+"-"+a,im=cache.get(key);
  load(c,a,true);load(c,a+1);load(c,a+2);load(c,a-1);if(f>=manifest.counts[c]-15)load(c+1,0);if(f<12&&c>0)load(c-1,Math.floor((manifest.counts[c-1]-1)/12));
  if(!im)return false;
  cache.delete(key);cache.set(key,im);
  if(lastDraw!==key+":"+f){const j=f%12,sw=mobile?manifest.mobile.width:manifest.width,sh=mobile?manifest.mobile.height:manifest.height,scale=Math.max(cv.width/sw,cv.height/sh),dw=sw*scale,dh=sh*scale;ctx.drawImage(im,(j%4)*sw,Math.floor(j/4)*sh,sw,sh,(cv.width-dw)/2,(cv.height-dh)/2,dw,dh);lastDraw=key+":"+f;lastAtlas=key;lastClip=c;lastFrame=f}return true
 };
 const project=(u:number,v:number,sc:number,px:number,py:number)=>[W/2+((u-.5)*iw)*sc+px*W,H/2+((v-.5)*ih)*sc+py*H];
 const render=(x:number)=>{
  const f=frameAt(x),tf=frameAt(target);if(!reduced&&tf){load(tf.c,Math.floor(tf.f/12),true)}if(!reduced&&x<1.2){load(0,0,true);load(0,1);load(0,2)}
  const positions=KEYS.map((_,k)=>{let [o,z,px,py]=values(k,x);if(k===6&&iw*z>W*1.3)px+=(.5-(W/H<.6?.7:.645))*iw*z/W;px=clamp(px,-Math.max(0,(iw*z-W)/2/W),Math.max(0,(iw*z-W)/2/W));py=clamp(py,-Math.max(0,(ih*z-H)/2/H),Math.max(0,(ih*z-H)/2/H));const n=layers[k];n.style.opacity=String(o);n.style.visibility=o>.001?"visible":"hidden";n.style.transform="translate3d("+px*W+"px,"+py*H+"px,0) scale("+z+")";return [o,z,px,py]});
  // Cross-fade to stills if the requested atlas has not decoded yet; do not freeze the scene on slow networks.
  const flight=!!f&&!reduced&&(draw(f.c,f.f)||(lastClip===f.c&&Math.abs(lastFrame-f.f)<=5&&!!lastDraw));
  cv.style.opacity=flight?String(1-clamp((x-9)/.3)):"0";
  const hk=clamp((x-1.2)/.45);for(const n of [hero,explore,dots]){n.style.opacity=String(1-hk);n.style.filter=reduced?"none":"blur("+hk*8+"px)";n.style.transform=reduced?"none":"translateY("+(-30*hk)+"px)";n.style.pointerEvents=hk>.5?"none":""}
  show(counter,x<9.25);show(q("big"),x>=1.7);roll(small,x<8.1?t("CHÂN THUNG LŨNG","VALLEY LEVEL"):t("ĐỈNH CAO","SUMMIT LEVEL"));
  roll(word,x<4.35?t("TẦNG TRỆT","GROUND FLOOR"):t("TẦNG","LEVEL"));const fl=floorAt(x);num.style.display=fl?"block":"none";if(fl)roll(num,String(fl).padStart(2,"0"));
  const lab=x<1.7?"01":x<3.4?t("LỐI VÀO","ARRIVAL"):x<4.35?t("SẢNH","LOUNGE"):x<5.6?t("MẶT ĐỨNG","FACADE"):x<6.9?t("CĂN HỘ","RESIDENCE"):x<8.3?t("TOÀN CẢNH","PANORAMIC"):x<9.25?t("SÂN THƯỢNG","ROOFTOP"):"01";
  roll(rail,lab);rail.dataset.compact=String(lab!=="01");show(stat,x>=4.75&&x<5.6);
  show(info,x>=1.7&&x<9.25);roll(info,x<5.5?t("DỊCH VỤ TRƯỢT TUYẾT 24/7","24/7 SKI VALET"):t("245 m² · 3 PHÒNG NGỦ","245 m² · 3 BEDROOMS"));
  show(dashes,x>=1.7&&x<5.55);const dash=x<3.3?0:x<4.35?1:x<6.6?2:x<8.1?3:4;Array.from(dashes.children).forEach((n,i)=>(n as HTMLElement).dataset.active=String(i===dash));
  show(resi,x>=5.6&&x<8.1);show(timeline,x>=5.6&&x<9.25);
  const p=clamp((x-5.6)/3.65),minutes=960+Math.round(p*270),time=String(Math.floor(minutes/60)).padStart(2,"0")+":"+String(minutes%60).padStart(2,"0");scrub.style.left=p*100+"%";now.style.left=clamp(p,.1,.9)*100+"%";now.textContent=time+" · "+(x<7?t("GIỜ VÀNG","GOLDEN HOUR"):x<8.2?t("HOÀNG HÔN","SUNSET"):t("ẨM THỰC","DINING"));
  const occupied:{l:number;r:number;t:number;b:number}[]=[];
  tags.forEach((n,i)=>{const [k,u,v,a,b]=TAGS[i];const [o,z,px,py]=positions[k];let [xx,yy]=project(u,v,flight?1:z,flight?0:px,flight?0:py);const half=n.offsetWidth/2;xx=clamp(xx,half+8,Math.max(half+8,W-half-8));yy=clamp(yy,Math.min(180,H*.45),H-80);n.style.left=xx+"px";n.style.top=yy+"px";const box={l:xx-half,r:xx+half,t:yy-n.offsetHeight,b:yy};let visible=x>=a&&x<=b&&(flight||o>.4);if(visible&&occupied.some(v=>box.l<v.r&&box.r>v.l&&box.t<v.b&&box.b>v.t))visible=false;if(visible)occupied.push(box);show(n,visible)});
  const fin=x>=9.25;show(finale,fin);finale.inert=!fin;explore.inert=hk>.5;
  const [,z,px,py]=positions[6],a=project(.7715,.17,z,px,py),b=project(.7715,.875,z,px,py),tk=clamp((x-9.5)/.5);
  trace.style.left=a[0]+"px";trace.style.top=a[1]+"px";trace.style.height=(b[1]-a[1])+"px";trace.style.opacity=String(Math.min(1,3*tk));trace.style.transform="scaleY("+ease(tk)+")";
  progress.style.height=x*10+"%";el.dataset.rideTime=x.toFixed(3);
 };
 const loop=()=>{const old=cur;cur=reduced?target:Math.abs(cur-target)<.0005?target:cur+(target-cur)*.085;if(dirty||old!==cur){dirty=false;render(cur)}raf=requestAnimationFrame(loop)};
 resize();cur=target;addEventListener("scroll",measure,{passive:true});addEventListener("resize",resize);const ro=new ResizeObserver(resize);ro.observe(st);ro.observe(hero);raf=requestAnimationFrame(loop);
 return()=>{alive=false;cancelAnimationFrame(raf);removeEventListener("scroll",measure);removeEventListener("resize",resize);ro.disconnect();cache.clear();pending.clear()}
 },[lang,reduced,source]);
 useEffect(()=>{const i=stage.current?.querySelector<HTMLImageElement>("[data-scene='0'] img");if(i?.complete&&i.naturalWidth)setReady(true);else i?.decode().then(()=>setReady(true)).catch(()=>setReady(true));const id=setTimeout(()=>setReady(true),2500);return()=>clearTimeout(id)},[]);
 const chapters=[[0,"Khởi hành","Start"],[2.3,"Lối vào","Arrival"],[3.7,"Sảnh","Lobby"],[5.8,"Tầng 32","Level 32"],[7.5,"Tầng 48","Level 48"],[8.7,"Sân thượng","Rooftop"],[9.8,"Đêm","Night"]] as const;
 const fonts=manifest.fonts.map(f=>"@font-face{font-family:'"+f.family+"';font-style:normal;font-weight:"+f.weight+";font-display:swap;src:url('"+source+f.file+"') format('woff2');"+(f.range?"unicode-range:"+f.range+";":"")+"}").join("");
 return <section ref={root} className={s.ride} data-forma-ride="1" data-template-no-translate lang={lang} data-ready={ready} data-reduced={reduced} aria-label={t("Hành trình kiến trúc Halden Peaks","Halden Peaks architectural ride")}>
 <style>{fonts}</style>
 <div ref={stage} className={s.stage}>
 <div className={s.scenes} aria-hidden="true">{KEYS.map((_,k)=><div className={s.layer} data-scene={k} key={k}><img src={source+"scene-"+k+".webp"} alt="" loading={k===0?"eager":"lazy"} fetchPriority={k===0?"high":"auto"} decoding="async"/></div>)}</div>
 <canvas ref={canvas} className={s.flight} aria-hidden="true"/><div className={s.trace} data-part="trace"/><div className={s.shade}/>
 <div className={s.ui}>
 <div className={s.util}><span>{t("FORMA / NGHIÊN CỨU KIẾN TRÚC","FORMA / ARCHITECTURAL STUDIES")}</span><span>{t("CONCEPT MINH HỌA","FICTIONAL CONCEPT")} · 01</span></div>
 <nav className={s.nav} aria-label={t("Điều hướng","Navigation")}><Link href={go("/")} className={s.brand}>{brand}<small>HALDEN PEAKS</small></Link><div className={s.links}><Link href={go("/work")}>{t("Dự án","Projects")}</Link><button onClick={()=>jump(3.9)}>{t("Tiện ích","Amenities")}</button><Link href={go("/services")}>{t("Kiến trúc","Architecture")}</Link><button onClick={()=>jump(7.6)}>{t("Toàn cảnh","Panorama")}</button><button onClick={()=>jump(8.8)}>{t("Không gian","Gallery")}</button></div><div className={s.navActions}><button className={s.lang} onClick={changeLang} aria-label={t("Đổi sang tiếng Anh","Switch to Vietnamese")}>{lang.toUpperCase()} ⌄</button><Link href={go("/contact")} className={s.book}>{t("GỬI BRIEF","SEND A BRIEF")}</Link><button className={s.burger} onClick={()=>setMenu(v=>!v)} aria-label={menu?t("Đóng menu","Close menu"):t("Mở menu","Open menu")} aria-expanded={menu}><i/><i/><i/></button></div></nav>
 {menu&&<nav className={s.menu} aria-label={t("Menu chương","Chapter menu")}><Link href={go("/about")}>{t("Về FORMA","About FORMA")}</Link>{chapters.map(([a,vi,en])=><button key={a} onClick={()=>jump(a)}>{t(vi,en)} <span>→</span></button>)}<Link href={go("/contact")}>{t("Gửi brief","Send a brief")}</Link></nav>}
 <div className={s.hero} data-part="hero"><div className={s.eyebrow}>Halden Peaks · {t("Thung lũng Alpine","Upper Valley")}</div><h1>{t("SỐNG TRÊN NHỮNG RẶNG THÔNG.","LIVE ABOVE THE PINES.")}</h1><p>{t("Một hành trình không gian từ chân núi đến tầng mây.","An architectural journey from the valley to the clouds.")}</p></div>
 <div className={s.dots} data-part="dots" aria-hidden="true"><i/><i/><i/></div>
 <button className={s.explore} data-part="explore" onClick={()=>jump(2.3)}>{t("KHÁM PHÁ KHÔNG GIAN","EXPLORE THE RESIDENCE")} <span>↓</span></button>
 <div className={s.rail}><span className={s.railTop}>02</span><div className={s.railLine}><i data-part="progress"/></div><span className={s.railWord}>{t("CAO ĐỘ","ALTITUDE")}</span><div className={s.railDot}/><div data-part="railLabel" className={s.railLabel}>01</div><div className={s.stat} data-part="stat">245 m²<small>{t("NỘI THẤT","INTERIOR")}</small></div></div>
 <div className={s.counter} data-part="counter" data-show="true"><div data-part="small">{t("CHÂN THUNG LŨNG","VALLEY LEVEL")}</div><div className={s.big} data-part="big"><span data-part="word"/><strong data-part="num"/></div></div>
 <div className={s.info} data-part="info"/><div className={s.dashes} data-part="dashes">{Array.from({length:5},(_,i)=><i key={i}/>)}</div>
 <div className={s.residence} data-part="residence">{t("CĂN HỘ BA PHÒNG NGỦ","THREE-BEDROOM RESIDENCE")}</div>
 <div className={s.timeline} data-part="timeline"><div className={s.tline}/>{["16:00","17:30","19:00","20:30"].map((v,i)=><span key={v} style={{left:i*100/3+"%"}}><i/>{v}</span>)}<b data-part="scrub"/><strong data-part="now"/></div>
 {TAGS.map((tag,i)=><div className={s.tag} data-tag={i} key={i} aria-hidden="true"><span>{t(tag[5],tag[6])}</span><i/><b/></div>)}
 <div className={s.finale} data-part="finale"><div className={s.finCopy}><div className={s.eyebrow}>{t("Đỉnh cao","Summit Level")}</div><h2>{t("THỨC GIẤC TRÊN TẦNG MÂY.","WAKE ABOVE THE CLOUDS.")}</h2><p>{t("Bốn mươi tám tầng của gỗ, kính và ánh sáng Alpine.","Forty-eight floors of timber, glass and alpine light.")}</p><Link href={go("/contact")}>{t("TRAO ĐỔI VỀ DỰ ÁN CỦA BẠN","DISCUSS YOUR OWN PROJECT")}</Link></div><div className={s.finActions}><Link href={go("/work")}>{t("XEM HỒ SƠ KIẾN TRÚC","EXPLORE PROJECTS")}</Link><button onClick={()=>jump(0)}>{t("XEM LẠI HÀNH TRÌNH","REPLAY THE TOUR")}</button></div></div>
 <button className={s.round} onClick={()=>setMenu(v=>!v)} aria-label={t("Mục lục hành trình","Ride chapters")}><i/><i/><i/></button>
 <span className={s.concept}>{t("Hình ảnh concept · Không phải dự án đang mở bán","Concept imagery · Not a live property listing")}</span>
 </div></div></section>
}
