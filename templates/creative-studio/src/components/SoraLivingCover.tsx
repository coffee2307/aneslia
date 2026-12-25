"use client";
import Link from "next/link";
import {useRef,useState} from "react";
import s from "./Sora.module.css";

const pages=[
 {eyebrow:"NHẬN DIỆN",title:"Bộ nhận diện thương hiệu",note:"Logo, bảng màu và kiểu chữ.",accent:"LOGO",index:0},
 {eyebrow:"WEBSITE",title:"Thiết kế website",note:"Trang nội dung và giao diện tương tác.",accent:"WEB",index:1},
 {eyebrow:"HÌNH ẢNH",title:"Chiến dịch hình ảnh",note:"Ảnh quảng cáo và bài đăng mạng xã hội.",accent:"ẢNH",index:2}
] as const;
export function SoraLivingCover({images,workHref}:{images:string[];workHref:string}){
 const [page,setPage]=useState(0);
 const stage=useRef<HTMLDivElement>(null);
 const gesture=useRef<{id:number;x:number;y:number;enabled:boolean}|null>(null);
 const next=(delta:number)=>setPage(p=>(p+delta+pages.length)%pages.length);
 const down=(e:React.PointerEvent<HTMLDivElement>)=>{
  if(e.pointerType!=="mouse"||e.button!==0||!window.matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,enabled:true};
  e.currentTarget.setPointerCapture(e.pointerId);
  e.currentTarget.dataset.dragging="true";
 };
 const move=(e:React.PointerEvent<HTMLDivElement>)=>{
  if(!gesture.current||gesture.current.id!==e.pointerId||!gesture.current.enabled)return;
  const dx=Math.max(-58,Math.min(58,e.clientX-gesture.current.x));
  const dy=Math.max(-24,Math.min(24,e.clientY-gesture.current.y));
  stage.current?.style.setProperty("--sora-drag-x",dx+"px");
  stage.current?.style.setProperty("--sora-drag-y",dy+"px");
 };
 const up=(e:React.PointerEvent<HTMLDivElement>)=>{
  if(!gesture.current||gesture.current.id!==e.pointerId)return;
  const dx=e.clientX-gesture.current.x;
  gesture.current=null;
  e.currentTarget.dataset.dragging="false";
  stage.current?.style.setProperty("--sora-drag-x","0px");
  stage.current?.style.setProperty("--sora-drag-y","0px");
  if(Math.abs(dx)>45)next(dx<0?1:-1);
 };
 return <section className={s.livingHero} data-sora-ambient aria-label="Trang bìa tạp chí sáng tạo SORA">
  <div className={s.livingWords}>
   <div className={s.issueTop}><span>STUDIO THIẾT KẾ ĐỘC LẬP</span><span>ẤN BẢN 01 — 2026</span></div>
   <h1><span>Logo.</span><br/><em>Website.</em><br/>Hình ảnh.</h1>
   <p>SORA xây dựng nhận diện, website và hình ảnh chiến dịch từ một câu hỏi: thương hiệu cần nói điều gì, với ai và bằng cách nào?</p>
   <div className={s.livingActions}><Link href={workHref} className={s.livingPrimary}>Khám phá dự án </Link><a href="#sora-manifesto" className={s.livingSecondary}>Cách chúng tôi làm việc <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M12 5v14m-6-6 6 6 6-6"/></svg></span></a></div>
   <div className={s.livingPagePicker} role="group" aria-label="Thay đổi trang bìa">
    {pages.map((p,i)=><button key={p.eyebrow} type="button" aria-label={"Xem "+p.eyebrow} aria-pressed={page===i} onClick={()=>setPage(i)}><span>0{i+1}</span><i/></button>)}
    <span className={s.livingHint}>Chọn loại thiết kế</span>
   </div>
  </div>
  <div className={s.livingVisual} data-sora-parallax data-cover={page}>
   <div className={s.livingArtboard} ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-dragging="false">
    <div className={s.livingGridTexture} aria-hidden="true"/>
    <figure className={s.livingPhoto} key={"living-"+page}>
     <img src={images[pages[page].index]||images[0]} alt={"Bìa số "+(page+1)+": "+pages[page].title}/>
     <figcaption>{pages[page].eyebrow} <span>— {pages[page].title}</span></figcaption>
    </figure>
   </div>

  </div>
  <div className={s.livingFolio} aria-hidden="true"><span>SORA / 01</span><span>HÌNH ẢNH • CÂU CHUYỆN • CHUYỂN ĐỘNG</span></div>
 </section>;
}
