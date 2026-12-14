"use client";
import {useState} from "react";

const messages=["Hiển thị tốt trên điện thoại","Kiểm thử trước bàn giao","Hỗ trợ theo thỏa thuận"];
export function ServiceTicker(){
 const [paused,setPaused]=useState(false);
 return <section className="athena-ticker athena-editorial-seam" aria-label="Nguyên tắc thực hiện">
  <div className="athena-ticker-window">
   <div className="athena-ticker-track" data-paused={paused}>
    {[0,1].map(group=><div className="athena-ticker-group" key={group} aria-hidden={group===1?true:undefined}>
     {Array.from({length:4},(_,repeat)=>messages.map(item=><span className={repeat?"athena-ticker-repeat":undefined} key={repeat+"-"+item} aria-hidden={repeat>0?true:undefined}><span className="athena-ticker-symbol" aria-hidden="true">◆</span>{item}</span>))}
    </div>)}
   </div>
  </div>
  <button className="athena-ticker-toggle" type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Tiếp tục chạy banner":"Tạm dừng banner"}>
   <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{paused?<path d="M5 3l9 5-9 5z"/>:<><rect x="4" y="3" width="3" height="10" rx=".5"/><rect x="9" y="3" width="3" height="10" rx=".5"/></>}</svg>
  </button>
 </section>;
}
