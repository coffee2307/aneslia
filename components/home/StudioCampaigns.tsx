"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
const slides=[
 {id:"opening",tone:"opening",slug:"modern-corporate",label:"Ưu đãi khai trương",title:"Website riêng từ 990.000đ",text:"Thiết kế 1–3 trang. Không đặt cọc phí dịch vụ.",cta:"Xem gói Starter",href:"/pricing/starter"},
 {id:"commerce",tone:"commerce",slug:"pet-store",label:"Website bán hàng",title:"Một cửa hàng mang dấu ấn riêng.",text:"Khám phá các hướng thiết kế dành cho thương hiệu và cửa hàng.",cta:"Xem website mẫu",href:"/services/web-development/templates"},
 {id:"experience",tone:"experience",slug:"auto-showroom",label:"Trải nghiệm 3D",title:"Đưa sản phẩm vào không gian tương tác.",text:"Khám phá showroom McLaren với góc nhìn 3D và chuyển động theo cuộn.",cta:"Trải nghiệm showroom",href:"/template-demos/auto-showroom"},
 {id:"ai",tone:"ai",slug:"saas-product",label:"Website tích hợp AI",title:"Miễn phí vận hành AI 3 tháng đầu.",text:"Áp dụng cho gói Signature. Chi phí từ tháng thứ tư được thống nhất trước.",cta:"Xem gói Signature",href:"/pricing/signature"}
] as const;
export function StudioCampaigns(){
 const track=useRef<HTMLDivElement>(null),section=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[interacting,setInteracting]=useState(false),[documentVisible,setDocumentVisible]=useState(true);
 const lastManual=useRef(0);
 const go=(index:number,manual=false)=>{
  const rail=track.current;if(!rail)return;
  if(manual)lastManual.current=Date.now();
  const next=(index+slides.length)%slides.length;
  rail.scrollTo({left:next*rail.clientWidth,behavior:reduced?"instant":"smooth"});
 };
 useEffect(()=>{
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)"),update=()=>setReduced(mq.matches);
  update();mq.addEventListener("change",update);
  const visibility=()=>setDocumentVisible(!document.hidden);visibility();document.addEventListener("visibilitychange",visibility);
  if(!section.current||!("IntersectionObserver" in window)){setVisible(true);return()=>{mq.removeEventListener("change",update);document.removeEventListener("visibilitychange",visibility)}}
  const observer=new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:.35});observer.observe(section.current);
  return()=>{observer.disconnect();mq.removeEventListener("change",update);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 useEffect(()=>{
  if(paused||!visible||reduced||interacting||!documentVisible)return;
  const timer=window.setInterval(()=>{
   if(Date.now()-lastManual.current<6000)return;
   const rail=track.current;if(!rail)return;
   const next=(Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth))+1)%slides.length;
   rail.scrollTo({left:next*rail.clientWidth,behavior:next===0?"instant":"smooth"});
  },6500);
  return()=>window.clearInterval(timer);
 },[paused,visible,reduced,interacting,documentVisible]);
 return <section ref={section} className="studio-campaigns" aria-label="Ưu đãi và trải nghiệm nổi bật">
  <div className="container">
   <div className="studio-campaign-track" ref={track} onScroll={e=>{const el=e.currentTarget;setActive(Math.max(0,Math.min(slides.length-1,Math.round(el.scrollLeft/Math.max(1,el.clientWidth)))));}} onPointerDown={()=>{lastManual.current=Date.now();}} onMouseEnter={()=>setInteracting(true)} onMouseLeave={()=>setInteracting(false)} onFocusCapture={()=>setInteracting(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setInteracting(false);}} tabIndex={0} aria-label="Các banner có thể vuốt ngang" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(active+(e.key==="ArrowRight"?1:-1),true);}}}>
    {slides.map((s,i)=><article key={s.id} className={"studio-campaign-card campaign-"+s.tone} aria-label={s.label}>
     <div className="studio-campaign-art"><div className="studio-campaign-image"><LocalizedTemplateImage slug={s.slug} altVi={"Ảnh website mẫu: "+s.label} altEn={"Website preview: "+s.label} fill loading={i===0?"eager":"lazy"} sizes="(max-width:760px) 88vw, 46vw" style={{objectFit:"contain"}}/></div></div>
     <div className="studio-campaign-copy"><p className="studio-campaign-label">{s.label}</p><h2>{s.title}</h2><p>{s.text}</p><Link href={s.href} className="studio-campaign-cta">{s.cta}<span aria-hidden="true">→</span></Link></div>
    </article>)}
   </div>
   <div className="studio-campaign-controls">
    <button type="button" aria-label="Banner trước" onClick={()=>go(active-1,true)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 5-7 7 7 7"/></svg></button>
    <div className="studio-campaign-dots">{slides.map((s,i)=><button key={s.id} type="button" aria-label={"Xem banner "+s.label} aria-pressed={active===i} onClick={()=>go(i,true)}><span/></button>)}</div>
    <button type="button" aria-label="Banner tiếp theo" onClick={()=>go(active+1,true)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 5 7 7-7 7"/></svg></button>
    {!reduced&&<button type="button" aria-label={paused?"Tiếp tục chuyển banner":"Tạm dừng chuyển banner"} onClick={()=>setPaused(v=>!v)}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">{paused?<path d="m8 5 12 7-12 7Z"/>:<><rect x="7" y="5" width="3" height="14" rx="1"/><rect x="14" y="5" width="3" height="14" rx="1"/></>}</svg></button>}
   </div>
  </div>
 </section>
}
