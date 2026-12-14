"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
import {CampaignChatPreview} from "./CampaignChatPreview";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {PreviewImage} from "@/components/templates/PreviewImage";
import {websitePackages} from "@/lib/website-packages";
import {getPackagePromotion} from "@/lib/package-merchandising";

const slides=[
 {id:"opening",label:"Ưu đãi khai trương",title:"Website riêng. Giá dễ bắt đầu.",text:"1–3 trang theo yêu cầu. Thanh toán sau bàn giao.",cta:"Chọn gói Starter",href:"/pricing/starter"},
 {id:"commerce",label:"Website bán hàng",title:"Mở cửa hàng. Mở rộng cơ hội.",text:"Website bán hàng riêng, tối ưu điện thoại.",cta:"Xem website mẫu",href:"/services/web-development/templates"},
 {id:"experience",label:"Dự án PHAM",title:"PHAM. Bản sắc riêng.",text:"Website thời trang và trải nghiệm sản phẩm 3D.",cta:"Xem dự án PHAM",href:"/projects/pham"},
 {id:"ai",label:"Gói Signature",title:"Tư vấn ngay trên website.",text:"Chatbot theo dữ liệu được duyệt. Phí AI từ tháng thứ tư theo báo giá.",cta:"Xem gói Signature",href:"/pricing/signature"}
] as const;
const starter=websitePackages[0];
const offer=getPackagePromotion(starter.id,starter.price);
function CampaignArt({id}:{id:typeof slides[number]["id"]}){
 if(id==="opening")return <div className="campaign-art campaign-opening-art">
  <div className="campaign-launch-screen"><LocalizedTemplateImage slug="modern-corporate" altVi="Giao diện website doanh nghiệp mẫu" altEn="Business website preview" fill loading="eager" sizes="(max-width:760px) 48vw, 55vw" style={{objectFit:"contain"}}/></div>
  <div className="campaign-launch-phone"><PreviewImage src="/template-previews/creative-studio-service-mobile.webp" fallbackSrc="/template-previews/creative-studio.jpg" alt="Mẫu giao diện trên điện thoại" fill loading="lazy" sizes="(max-width:760px) 26vw, 13vw" style={{objectFit:"contain"}}/></div>
  <span className="campaign-art-caption">Giao diện mẫu · Thiết kế riêng theo yêu cầu</span>
 </div>;
 if(id==="commerce")return <div className="campaign-art campaign-commerce-art campaign-store-new">
  <div className="campaign-retail-photo"><PreviewImage src="/template-demos/commerce-standard/image-2.jpg" fallbackSrc="/template-previews/commerce-standard.jpg" alt="Ảnh sản phẩm trong website mẫu" fill loading="lazy" sizes="(max-width:760px) 55vw, 60vw" style={{objectFit:"cover"}}/></div>
  <div className="campaign-store-photo"><LocalizedTemplateImage slug="commerce-standard" altVi="Giao diện cửa hàng mẫu" altEn="Storefront preview" fill loading="lazy" sizes="(max-width:760px) 45vw, 42vw" style={{objectFit:"contain"}}/></div>
  <span className="campaign-art-caption">Website bán hàng mẫu</span>
 </div>;
 if(id==="experience")return <div className="campaign-art campaign-pham-art">
  <div className="campaign-pham-object"><PreviewImage src="/portfolio/pham-campaign-object.webp" fallbackSrc="/portfolio/pham-product-hires.webp" alt="Hình ảnh mô hình áo PHAM-001 từ dự án website PHAM" fill loading="lazy" sizes="(max-width:760px) 55vw, 60vw" style={{objectFit:"contain"}}/></div>
  <span className="campaign-art-caption">PHAM-001 · Hình ảnh từ giao diện dự án</span>
 </div>;
 return <div className="campaign-art campaign-ai-art campaign-ai-new">
  <CampaignChatPreview/>
 </div>;
}
export function StudioCampaigns({inLibrary=false}:{inLibrary?:boolean}){
 const {language}=useAthenaLanguage();
 const track=useRef<HTMLDivElement>(null);
 const [height,setHeight]=useState(0),[failedPosters,setFailedPosters]=useState<string[]>([]);
 const posterAllowed=(id:string)=>language==="vi"&&id!=="ai"&&!failedPosters.includes(id)&&(id!=="opening"||(offer?.offerAmount===990000&&offer.standardAmount===1400000));
 const section=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[documentVisible,setDocumentVisible]=useState(true);
 useEffect(()=>{
  const el=track.current?.children[active] as HTMLElement|undefined;if(!el)return;
  const update=()=>setHeight(Math.ceil(el.getBoundingClientRect().height));update();
  if(typeof ResizeObserver === "undefined"){window.addEventListener("resize",update);return()=>window.removeEventListener("resize",update)}
  const observer=new ResizeObserver(update);observer.observe(el);return()=>observer.disconnect();
 },[active,language,failedPosters]);
 useEffect(()=>{
  const imgs=track.current?.querySelectorAll<HTMLImageElement>(".campaign-picture-link img");
  const failed=Array.from(imgs||[]).filter(im=>im.complete&&!!im.currentSrc&&im.naturalWidth===0).map(im=>im.closest("article")?.getAttribute("data-campaign-id")).filter((id):id is string=>!!id);
  if(failed.length)setFailedPosters(prev=>{const next=[...new Set([...prev,...failed])];return next.length===prev.length?prev:next;});
 },[active,language]);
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
 return <section ref={section} className={"studio-campaigns campaign-editorial campaign-poster campaign-image-edition"+(inLibrary?" campaign-billboard":"")} aria-label="Ưu đãi và trải nghiệm nổi bật" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false);}}>
  <div className={inLibrary?"campaign-billboard-inner":"container"}>
   <div className="studio-campaign-viewport" tabIndex={0} aria-label="Các banner có thể vuốt ngang" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(active+(e.key==="ArrowRight"?1:-1));}}} onTouchStart={e=>{if((e.target as HTMLElement).closest(".campaign-chat-preview")){touch.current=null;lastManual.current=Date.now();return;}const t=e.touches[0];touch.current=t?{x:t.clientX,y:t.clientY}:null;lastManual.current=Date.now();}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{const start=touch.current,t=e.changedTouches[0];touch.current=null;if(!start||!t)return;const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2)go(active+(dx<0?1:-1));}}>
    <div ref={track} className="studio-campaign-track" data-active={active} style={{transform:"translate3d(-"+active*100+"%,0,0)",height:height||undefined}}>
    {slides.map((s,i)=><article key={s.id} data-campaign-id={s.id} className={"studio-campaign-card campaign-"+s.id+(posterAllowed(s.id)?" campaign-has-poster":"")} aria-label={s.label} aria-hidden={i!==active} inert={i!==active}>
     <div className="studio-campaign-copy"><p className="studio-campaign-label">{s.label}</p><h2>{s.title}</h2>
      {s.id==="ai"&&<div className="campaign-ai-offer"><strong>3</strong><div><b>tháng</b><span>miễn phí vận hành AI</span></div></div>}
      {s.id==="opening"&&<div className="campaign-price"><div><del>{offer?.standardPrice}</del><span>−{offer?.percent}%</span></div><strong>{starter.price}</strong><small>Tiết kiệm {offer?.savings} · giá tiêu chuẩn sau ưu đãi</small></div>}
      <p>{s.text}</p><Link href={inLibrary&&s.id==="commerce"?"#template-collection":s.href} className="studio-campaign-cta">{s.cta}<span aria-hidden="true">→</span></Link>
     </div>
     {posterAllowed(s.id)?<div className="campaign-picture-art"><Link className="campaign-picture-link" href={inLibrary&&s.id==="commerce"?"#template-collection":s.href} aria-label={s.id==="opening"?"Chọn gói Starter, 990.000đ, 1–3 trang, thanh toán sau bàn giao":s.cta}><picture><source media="(max-width:760px)" srcSet={"/campaigns/"+s.id+"-poster.webp"}/><img src={"/campaigns/"+s.id+"-art.webp"} alt={s.id==="opening"?"Ưu đãi khai trương: 990.000đ, giá tiêu chuẩn 1.400.000đ, giảm 29,3%, tiết kiệm 410.000đ. Thiết kế 1–3 trang, thanh toán sau bàn giao.":s.title+" "+s.text} width={960} height={1200} loading={i===0?"eager":"lazy"} decoding="async" onError={()=>setFailedPosters(prev=>prev.includes(s.id)?prev:[...prev,s.id])}/></picture></Link><span className="campaign-picture-caption">Hình minh họa quảng cáo</span></div>:<CampaignArt id={s.id}/> }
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
