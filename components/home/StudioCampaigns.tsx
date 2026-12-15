"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useAthenaLanguage} from "@/components/i18n/AthenaLanguageProvider";
const slides=[
 {id:"opening",label:"Ưu đãi khai trương",title:"Website riêng. Giá dễ bắt đầu.",text:"1–3 trang theo yêu cầu. Thanh toán sau bàn giao.",cta:"Chọn gói Starter",href:"/pricing/starter"},
 {id:"commerce",label:"Website bán hàng",title:"Mở cửa hàng. Mở rộng cơ hội.",text:"Website bán hàng riêng, tối ưu điện thoại.",cta:"Xem website mẫu",href:"/services/web-development/templates"},
 {id:"experience",label:"Dự án PHAM",title:"Bản sắc riêng.",text:"Website thời trang và trải nghiệm sản phẩm 3D.",cta:"Xem dự án PHAM",href:"/projects/pham"},
 {id:"ai",label:"Gói Signature",title:"Tư vấn ngay trên website.",text:"Business miễn phí AI 3 tháng; Signature miễn phí 6 tháng. Vận hành theo lượt gọi AI.",cta:"Xem gói Signature",href:"/pricing/signature"}
] as const;
const loopSlides=[slides[slides.length-1],...slides,slides[0]];
const logicalIndex=(position:number)=>(position+slides.length-1)%slides.length;
export function StudioCampaigns({inLibrary=false}:{inLibrary?:boolean}){
 const {language}=useAthenaLanguage();
 const section=useRef<HTMLElement>(null);
 const [motion,setMotion]=useState({position:1,animate:false});
 const active=logicalIndex(motion.position);
 const [visible,setVisible]=useState(false),[reduced,setReduced]=useState(false),[dragOffset,setDragOffset]=useState(0),[dragging,setDragging]=useState(false),[paused,setPaused]=useState(false),[focused,setFocused]=useState(false),[documentVisible,setDocumentVisible]=useState(true);
 const [failedImages,setFailedImages]=useState<string[]>([]);
 useEffect(()=>{
  const failed=Array.from(section.current?.querySelectorAll<HTMLImageElement>(".campaign-full-link img")||[]).filter(img=>img.complete&&img.currentSrc.endsWith(".webp")&&!img.naturalWidth).map(img=>img.closest("article")?.getAttribute("data-campaign-id")).filter((id):id is string=>!!id).map(id=>language+":"+id);
  if(failed.length)setFailedImages(prev=>{const next=[...new Set([...prev,...failed])];return next.length===prev.length?prev:next;});
 },[active,language]);
 const mouse=useRef<{id:number;x:number;started:boolean}|null>(null);
 const lastManual=useRef(0),lastSwipe=useRef(0),touch=useRef<{x:number;y:number}|null>(null);
 const move=(delta:number)=>setMotion(m=>{
  if(m.position===0||m.position===slides.length+1)return m;
  const position=m.position+delta;
  return reduced?{position:logicalIndex(position)+1,animate:false}:{position,animate:true};
 });
 const go=(index:number)=>{lastManual.current=Date.now();setMotion(m=>{
  if(m.position===0||m.position===slides.length+1)return m;
  const current=logicalIndex(m.position);
  const target=index<0?0:index>=slides.length?slides.length+1:current===slides.length-1&&index===0?slides.length+1:current===0&&index===slides.length-1?0:index+1;
  if(target===m.position)return m;
  return reduced?{position:logicalIndex(target)+1,animate:false}:{position:target,animate:true};
 })};
 const settle=()=>setMotion(m=>m.position===0||m.position===slides.length+1?{position:logicalIndex(m.position)+1,animate:false}:m);
 useEffect(()=>{
  if(motion.position!==0&&motion.position!==slides.length+1)return;
  const timer=window.setTimeout(()=>setMotion(m=>m.position===0||m.position===slides.length+1?{position:logicalIndex(m.position)+1,animate:false}:m),reduced?0:650);
  return()=>window.clearTimeout(timer);
 },[motion.position,reduced]);
 useEffect(()=>{
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)"),update=()=>setReduced(mq.matches);
  update();mq.addEventListener("change",update);
  const visibility=()=>setDocumentVisible(!document.hidden);visibility();document.addEventListener("visibilitychange",visibility);
  const observer=section.current&&"IntersectionObserver" in window?new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:.25}):null;
  if(observer&&section.current)observer.observe(section.current);else setVisible(true);
  return()=>{observer?.disconnect();mq.removeEventListener("change",update);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 useEffect(()=>{
  if(!visible||reduced||dragging||paused||focused||!documentVisible)return;
  const timer=window.setInterval(()=>{if(!mouse.current&&!touch.current)move(1);},5000);
  return()=>window.clearInterval(timer);
 },[visible,reduced,dragging,paused,focused,documentVisible,active]);
 return <section ref={section} data-campaign-language={language} className={"studio-campaigns campaign-full-image-edition"+(inLibrary?" campaign-billboard":"")} aria-label="Ưu đãi và trải nghiệm nổi bật" onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setFocused(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false);}}>
  <div className={inLibrary?"campaign-billboard-inner":"container"}>
   <div className="studio-campaign-viewport" data-dragging={dragging}
    onPointerDown={e=>{if(e.pointerType!=="mouse"||e.button!==0||motion.position===0||motion.position===slides.length+1)return;mouse.current={id:e.pointerId,x:e.clientX,started:false};}}
    onPointerMove={e=>{const m=mouse.current;if(!m||m.id!==e.pointerId)return;if(!(e.buttons&1)){mouse.current=null;setDragging(false);setDragOffset(0);return;}const dx=e.clientX-m.x;if(!m.started&&Math.abs(dx)<7)return;if(!m.started){m.started=true;e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);}setDragOffset(Math.max(-e.currentTarget.clientWidth,Math.min(e.currentTarget.clientWidth,dx)));}}
    onPointerUp={e=>{const m=mouse.current;if(!m||m.id!==e.pointerId)return;mouse.current=null;setDragging(false);setDragOffset(0);if(m.started){lastSwipe.current=Date.now();const dx=e.clientX-m.x;if(Math.abs(dx)>Math.min(45,e.currentTarget.clientWidth*.10))go(active+(dx<0?1:-1));else setMotion(v=>({...v,animate:true}));if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}}
    onPointerCancel={()=>{mouse.current=null;setDragging(false);setDragOffset(0);}}
    onPointerLeave={()=>{if(mouse.current&&!mouse.current.started)mouse.current=null;}}
    onLostPointerCapture={()=>{mouse.current=null;setDragging(false);setDragOffset(0);}}
    onClickCapture={e=>{if(Date.now()-lastSwipe.current<450){e.preventDefault();e.stopPropagation();}}}
    tabIndex={0} aria-label={language==="en"?"Drag or swipe to browse banners":"Kéo chuột hoặc vuốt để chuyển banner"} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();go(active+(e.key==="ArrowRight"?1:-1));}}} onTouchStart={e=>{const t=e.touches[0];touch.current=t?{x:t.clientX,y:t.clientY}:null;lastManual.current=Date.now();}} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={e=>{const start=touch.current,t=e.changedTouches[0];touch.current=null;if(!start||!t)return;const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2){lastSwipe.current=Date.now();go(active+(dx<0?1:-1));}}}>
    <div className="studio-campaign-track" data-active={active} data-loop-position={motion.position} style={{transform:"translate3d(calc(-"+motion.position*100+"% + "+dragOffset+"px),0,0)",transition:motion.animate&&!dragging?undefined:"none"}} onTransitionEnd={e=>{if(e.target===e.currentTarget&&e.propertyName==="transform")settle()}}>
    {loopSlides.map((s,i)=><article key={s.id+"-"+i} data-campaign-id={s.id} data-loop-clone={i===0||i===loopSlides.length-1?true:undefined} className={"studio-campaign-card campaign-"+s.id} aria-label={s.label} aria-hidden={i!==motion.position} inert={i!==motion.position}>
     <Link className="campaign-full-link" onClick={e=>{if(Date.now()-lastSwipe.current<450)e.preventDefault();}} href={inLibrary&&s.id==="commerce"?"#template-collection":s.href} aria-label={s.cta} draggable={false}>
      <picture key={language}>
       <source media="(min-width:761px)" srcSet={"/campaigns/"+s.id+"-wide-"+(language==="en"?(s.id==="opening"?"en-v17":"en-v16"):s.id==="experience"?"v6":s.id==="ai"?"v10":"v7")+"."+(failedImages.includes(language+":"+s.id)?"jpg":"webp")}/>
       <img src={"/campaigns/"+s.id+"-full-"+(language==="en"?(s.id==="opening"?"en-v17":"en-v16"):s.id==="experience"?"v6":s.id==="ai"?"v16":"v3")+"."+(failedImages.includes(language+":"+s.id)?"jpg":"webp")} alt={language==="en"?(s.id==="opening"?"Launch offer: $38.99 for 1–3 custom pages. Pay after handover.":s.id==="commerce"?"E-commerce website. Open your store. Expand your reach.":s.id==="experience"?"PHAM Project. Fashion website and 3D product experience.": "Signature: 6 months free AI operation. Business: 3 months free. AI billed per request afterwards."):s.id==="opening"?"Ưu đãi khai trương: 990.000đ, giá tiêu chuẩn 1.400.000đ, giảm 29,3%, tiết kiệm 410.000đ. 1–3 trang, thanh toán sau bàn giao.":s.id==="ai"?"Business: 3 tháng miễn phí vận hành AI. Signature: 6 tháng miễn phí vận hành AI. Sau ưu đãi tính theo lượt gọi AI. Hình minh họa chatbot.":s.id==="experience"?"Dự án PHAM. PHAM-001. Bản sắc riêng. Giới hạn 50. Cropped bomber jacket.":s.label+". "+s.title+" "+s.text} width={1120} height={1400} loading={i<=1||i===loopSlides.length-1?"eager":"lazy"} decoding="async" draggable={false} onError={()=>setFailedImages(prev=>prev.includes(language+":"+s.id)?prev:[...prev,language+":"+s.id])}/>
      </picture>
     </Link>
    </article>)}
    </div>
   </div>
   <div className="studio-campaign-controls">
    <button type="button" aria-label="Banner trước" onClick={()=>go(active-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
    <div className="studio-campaign-dots">{slides.map((s,i)=><button key={s.id} type="button" aria-label={"Xem banner "+s.label} aria-pressed={active===i} onClick={()=>go(i)}><span/></button>)}</div>
    <button type="button" aria-label="Banner tiếp theo" onClick={()=>go(active+1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    <button type="button" className="campaign-autoplay-toggle" aria-label={paused?(language==="en"?"Resume autoplay":"Tiếp tục tự chuyển banner"):(language==="en"?"Pause autoplay":"Tạm dừng tự chuyển banner")} onClick={()=>setPaused(p=>!p)}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{paused?<path d="m8 5 12 7-12 7z"/>:<path d="M7 5h4v14H7zm6 0h4v14h-4z"/>}</svg></button>
   </div>
  </div>
 </section>
}
