"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {PreviewImage} from "@/components/templates/PreviewImage";
import {websitePackages} from "@/lib/website-packages";
import {getPackagePromotion} from "@/lib/package-merchandising";

const slides=[
 {id:"opening",label:"Ưu đãi khai trương",title:"Website riêng cho thương hiệu",text:"1–3 trang theo yêu cầu. Thanh toán sau bàn giao.",cta:"Chọn gói Starter",href:"/pricing/starter"},
 {id:"commerce",label:"Website bán hàng",title:"Cửa hàng của bạn. Dấu ấn của bạn.",text:"Thiết kế riêng từ giao diện sản phẩm đến trải nghiệm mua sắm.",cta:"Khám phá website mẫu",href:"/services/web-development/templates"},
 {id:"experience",label:"Showroom 3D",title:"Không chỉ là hình ảnh.",text:"Xoay, khám phá và quan sát McLaren P1 qua chuyển động theo cuộn.",cta:"Trải nghiệm McLaren",href:"/template-demos/auto-showroom"},
 {id:"ai",label:"Gói Signature",title:"Website có thêm trợ lý AI.",text:"Chatbot tích hợp theo nhu cầu. Chi phí vận hành từ tháng thứ tư được thống nhất trước.",cta:"Khám phá Signature",href:"/pricing/signature"}
] as const;
const starter=websitePackages[0];
const offer=getPackagePromotion(starter.id,starter.price);
function Shot({slug,alt,className=""}:{slug:string;alt:string;className?:string}){
 return <div className={"campaign-shot "+className}><LocalizedTemplateImage slug={slug} altVi={alt} altEn={alt} fill loading="lazy" sizes="(max-width:760px) 80vw, 45vw" style={{objectFit:"contain"}}/></div>;
}
function CampaignArt({id}:{id:typeof slides[number]["id"]}){
 if(id==="opening")return <div className="campaign-art campaign-opening-art">
  <Shot slug="modern-corporate" alt="Website doanh nghiệp mẫu" className="campaign-shot-main"/>
  <Shot slug="creative-studio" alt="Website studio sáng tạo mẫu" className="campaign-shot-secondary"/>
  <span className="campaign-art-caption">Thiết kế theo nhận diện riêng</span>
 </div>;
 if(id==="commerce")return <div className="campaign-art campaign-commerce-art">
  <Shot slug="commerce-standard" alt="Website cửa hàng Mộc" className="campaign-shop-main"/>
  <Shot slug="pet-store" alt="Website cửa hàng Poppy & Co." className="campaign-shop-secondary"/>
  <span className="campaign-art-caption">Hai hướng thiết kế cửa hàng mẫu</span>
 </div>;
 if(id==="experience")return <div className="campaign-art campaign-car-art"><div className="campaign-car-image"><PreviewImage src="/models/mclaren-poster.webp" fallbackSrc="/template-previews/auto-showroom.jpg" alt="McLaren P1 trong showroom 3D mẫu" fill loading="lazy" sizes="(max-width:760px) 90vw, 55vw" style={{objectFit:"contain"}}/></div><span className="campaign-art-caption">BLACK VELOCITY · Website mẫu</span></div>;
 return <div className="campaign-art campaign-ai-art">
  <div className="campaign-ai-number"><strong>3</strong><div><span>tháng</span><b>miễn phí vận hành AI</b></div></div>
  <div className="campaign-ai-rules">{["Trả lời câu hỏi thường gặp","Tra cứu nội dung được duyệt","Chuyển tiếp cho nhân viên khi cần"].map(t=><span key={t}><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>{t}</span>)}</div>
 </div>;
}
export function StudioCampaigns(){
 const section=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[documentVisible,setDocumentVisible]=useState(true);
 const lastManual=useRef(0),touch=useRef<{x:number;y:number}|null>(null);
 const go=(index:number)=>{lastManual.current=Date.now();setActive((index+slides.length)%slides.length);};
 useEffect(()=>{
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)"),update=()=>setReduced(mq.matches);
  update();mq.addEventListener("change",update);
  const visibility=()=>setDocumentVisible(!document.hidden);visibility();document.addEventListener("visibilitychange",visibility);
  const observer=section.current&&"IntersectionObserver" in window?new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:.25}):null;
  if(observer&&section.current)observer.observe(section.current);else setVisible(true);
  return()=>{observer?.disconnect();mq.removeEventListener("change",update);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 useEffect(()=>{
  if(paused||!visible||reduced||hovered||focused||!documentVisible)return;
  const timer=window.setInterval(()=>{if(Date.now()-lastManual.current>=6500)setActive(i=>(i+1)%slides.length);},7000);
  return()=>window.clearInterval(timer);
 },[paused,visible,reduced,hovered,focused,documentVisible]);
 return <section ref={section} className="studio-campaigns campaign-editorial" aria-label="Ưu đãi và trải nghiệm nổi bật" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false);}}>
  <div className="container">
   <div className="studio-campaign-viewport" tabIndex={0} aria-label="Các banner có thể vuốt ngang" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(active+(e.key==="ArrowRight"?1:-1));}}} onTouchStart={e=>{const t=e.touches[0];touch.current=t?{x:t.clientX,y:t.clientY}:null;lastManual.current=Date.now();}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{const start=touch.current,t=e.changedTouches[0];touch.current=null;if(!start||!t)return;const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2)go(active+(dx<0?1:-1));}}>
    <div className="studio-campaign-track" data-active={active} style={{transform:"translate3d(-"+active*100+"%,0,0)"}}>
    {slides.map((s,i)=><article key={s.id} className={"studio-campaign-card campaign-"+s.id} aria-label={s.label} aria-hidden={i!==active} inert={i!==active}>
     <div className="studio-campaign-copy"><p className="studio-campaign-label">{s.label}</p><h2>{s.title}</h2>
      {s.id==="opening"&&<div className="campaign-price"><div><del>{offer?.standardPrice}</del><span>−{offer?.percent}%</span></div><strong>{starter.price}</strong><small>Tiết kiệm {offer?.savings} · giá tiêu chuẩn sau ưu đãi</small></div>}
      <p>{s.text}</p><Link href={s.href} className="studio-campaign-cta">{s.cta}<span aria-hidden="true">→</span></Link>
     </div>
     <CampaignArt id={s.id}/>
    </article>)}
    </div>
   </div>
   <div className="studio-campaign-controls">
    <button type="button" aria-label="Banner trước" onClick={()=>go(active-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
    <div className="studio-campaign-dots">{slides.map((s,i)=><button key={s.id} type="button" aria-label={"Xem banner "+s.label} aria-pressed={active===i} onClick={()=>go(i)}><span/></button>)}</div>
    <button type="button" aria-label="Banner tiếp theo" onClick={()=>go(active+1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    {!reduced&&<button type="button" aria-label={paused?"Tiếp tục chuyển banner":"Tạm dừng chuyển banner"} onClick={()=>{lastManual.current=Date.now();setPaused(v=>!v)}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{paused?<path d="m8 5 12 7-12 7Z"/>:<><rect x="7" y="5" width="3" height="14" rx="1"/><rect x="14" y="5" width="3" height="14" rx="1"/></>}</svg></button>}
   </div>
  </div>
 </section>
}
