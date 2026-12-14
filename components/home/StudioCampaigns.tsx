"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {PreviewImage} from "@/components/templates/PreviewImage";
import {websitePackages} from "@/lib/website-packages";
import {getPackagePromotion} from "@/lib/package-merchandising";

const slides=[
 {id:"opening",label:"Ưu đãi khai trương",title:"Website riêng cho thương hiệu",text:"1–3 trang theo yêu cầu. Thanh toán sau bàn giao.",cta:"Chọn gói Starter",href:"/pricing/starter"},
 {id:"commerce",label:"Website bán hàng",title:"Đưa cửa hàng lên online.",text:"Giao diện sản phẩm rõ ràng, mua sắm thuận tiện trên mọi thiết bị.",cta:"Xem website mẫu",href:"/services/web-development/templates"},
 {id:"experience",label:"Dự án PHAM",title:"Một thương hiệu. Một bản sắc riêng.",text:"Khám phá thiết kế website thời trang với trải nghiệm sản phẩm và nhận diện đồng nhất.",cta:"Xem dự án PHAM",href:"/projects/pham"},
 {id:"ai",label:"Gói Signature",title:"Tư vấn khách hàng ngay trên website.",text:"Chatbot theo nhu cầu, trả lời từ nội dung được duyệt. Phí từ tháng thứ tư theo báo giá.",cta:"Xem gói Signature",href:"/pricing/signature"}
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
 if(id==="commerce")return <div className="campaign-art campaign-commerce-art campaign-store-new">
  <div className="campaign-store-photo"><LocalizedTemplateImage slug="commerce-standard" altVi="Giao diện cửa hàng Mộc" altEn="Moc storefront preview" fill loading="eager" sizes="(max-width:760px) 90vw, 50vw" style={{objectFit:"contain"}}/></div>
  <span className="campaign-art-caption">Mộc · Website mẫu</span>
 </div>;
 if(id==="experience")return <div className="campaign-art campaign-pham-art">
  <div className="campaign-pham-desktop"><PreviewImage src="/portfolio/pham-product-hires.webp" fallbackSrc="/portfolio/pham-product.webp" alt="Trang sản phẩm PHAM trên máy tính" fill loading="eager" sizes="(max-width:760px) 80vw, 50vw" style={{objectFit:"contain"}}/></div>
  <div className="campaign-pham-phone"><PreviewImage src="/portfolio/pham-product-mobile-hires.webp" fallbackSrc="/portfolio/pham-product-mobile.webp" alt="Trang sản phẩm PHAM trên điện thoại" fill loading="eager" sizes="(max-width:760px) 28vw, 13vw" style={{objectFit:"contain"}}/></div>
  <span className="campaign-art-caption">PHAM · Giao diện dự án</span>
 </div>;
 return <div className="campaign-art campaign-ai-art campaign-ai-new">
  <div className="campaign-ai-offer"><strong>3</strong><div><b>tháng</b><span>miễn phí vận hành AI</span></div></div>
  <div className="campaign-ai-dialog" aria-label="Minh họa cuộc hội thoại chatbot">
   <small>Minh họa chatbot</small>
   <p className="campaign-ai-question">Tôi cần website cho cửa hàng.</p>
   <p className="campaign-ai-answer">Bạn có thể xem các mẫu cửa hàng và chọn gói phù hợp với nhu cầu.</p>
   <span className="campaign-ai-human">Hỗ trợ chuyển tiếp nhân viên</span>
  </div>
 </div>;
}
export function StudioCampaigns({inLibrary=false}:{inLibrary?:boolean}){
 const section=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[documentVisible,setDocumentVisible]=useState(true);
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
  if(!visible||reduced||hovered||focused||!documentVisible)return;
  const timer=window.setInterval(()=>{if(Date.now()-lastManual.current>=6500)setActive(i=>(i+1)%slides.length);},7000);
  return()=>window.clearInterval(timer);
 },[visible,reduced,hovered,focused,documentVisible]);
 return <section ref={section} className={"studio-campaigns campaign-editorial"+(inLibrary?" campaign-billboard":"")} aria-label="Ưu đãi và trải nghiệm nổi bật" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false);}}>
  <div className={inLibrary?"campaign-billboard-inner":"container"}>
   <div className="studio-campaign-viewport" tabIndex={0} aria-label="Các banner có thể vuốt ngang" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(active+(e.key==="ArrowRight"?1:-1));}}} onTouchStart={e=>{const t=e.touches[0];touch.current=t?{x:t.clientX,y:t.clientY}:null;lastManual.current=Date.now();}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{const start=touch.current,t=e.changedTouches[0];touch.current=null;if(!start||!t)return;const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2)go(active+(dx<0?1:-1));}}>
    <div className="studio-campaign-track" data-active={active} style={{transform:"translate3d(-"+active*100+"%,0,0)"}}>
    {slides.map((s,i)=><article key={s.id} className={"studio-campaign-card campaign-"+s.id} aria-label={s.label} aria-hidden={i!==active} inert={i!==active}>
     <div className="studio-campaign-copy"><p className="studio-campaign-label">{s.label}</p><h2>{s.title}</h2>
      {s.id==="opening"&&<div className="campaign-price"><div><del>{offer?.standardPrice}</del><span>−{offer?.percent}%</span></div><strong>{starter.price}</strong><small>Tiết kiệm {offer?.savings} · giá tiêu chuẩn sau ưu đãi</small></div>}
      <p>{s.text}</p><Link href={inLibrary&&s.id==="commerce"?"#template-collection":s.href} className="studio-campaign-cta">{s.cta}<span aria-hidden="true">→</span></Link>
     </div>
     <CampaignArt id={s.id}/>
    </article>)}
    </div>
   </div>
   <div className="studio-campaign-controls">
    {!inLibrary&&<button type="button" aria-label="Banner trước" onClick={()=>go(active-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>}
    <div className="studio-campaign-dots">{slides.map((s,i)=><button key={s.id} type="button" aria-label={"Xem banner "+s.label} aria-pressed={active===i} onClick={()=>go(i)}><span/></button>)}</div>
    {!inLibrary&&<button type="button" aria-label="Banner tiếp theo" onClick={()=>go(active+1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>}
   </div>
  </div>
 </section>
}
