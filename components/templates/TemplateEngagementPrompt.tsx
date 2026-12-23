"use client";
import {useEffect,useState} from "react";
import {readMigratedStorage} from "@/lib/storage-compat";
import Link from "next/link";

export function TemplateEngagementPrompt({slug,embedded=false}:{slug:string;embedded?:boolean}){
 const [open,setOpen]=useState(false);
 const [dismissed,setDismissed]=useState(false);
 useEffect(()=>{
  const dismissedKey="aneslia-demo-interest-"+slug,legacyDismissedKey="athena-demo-interest-"+slug;
  const startedKey="aneslia-demo-interest-start-"+slug,legacyStartedKey="athena-demo-interest-start-"+slug;
  let remaining=5*60*1000;
  try{
   if(readMigratedStorage(window.sessionStorage,dismissedKey,legacyDismissedKey)==="dismissed")return;
   const saved=Number(readMigratedStorage(window.sessionStorage,startedKey,legacyStartedKey));
   const start=Number.isFinite(saved)&&saved>0?saved:Date.now();
   if(!saved)window.sessionStorage.setItem(startedKey,String(start));
   remaining=Math.max(0,5*60*1000-(Date.now()-start));
  }catch{/* Session storage may be unavailable in private browsing. */}
  const timer=window.setTimeout(()=>setOpen(true),remaining);
  return()=>window.clearTimeout(timer);
 },[slug]);
 function close(){
  window.sessionStorage.setItem("aneslia-demo-interest-"+slug,"dismissed");
  setOpen(false);setDismissed(true);
 }
 if(!open||dismissed)return null;
 return <div className="template-interest-backdrop" role="presentation">
  <section className="template-interest-card" role="dialog" aria-modal="true" aria-labelledby="template-interest-title">
   <button type="button" className="template-interest-close" onClick={close} aria-label="Đóng lời mời">×</button>
   <p className="template-demo-eyebrow">ANESLIA STUDIO / CÙNG BẠN LÀM RIÊNG</p>
   <h2 id="template-interest-title">Bạn có thích mẫu này?</h2>
   <p>Hãy cho Aneslia biết điều bạn muốn giữ lại. Chúng tôi sẽ tùy biến giao diện theo thương hiệu, nội dung và cách bạn vận hành.</p>
   <div className="template-interest-actions">
    <Link href={"/contact?service=web-development&template="+encodeURIComponent(slug)} target={embedded?"_top":undefined} onClick={close}>Trao đổi với Aneslia </Link>
    <button type="button" onClick={close}>Tiếp tục xem demo</button>
   </div>
  </section>
 </div>;
}
