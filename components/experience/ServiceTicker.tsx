const messages=["Hiển thị tốt trên điện thoại","Kiểm thử trước bàn giao","Hỗ trợ theo thỏa thuận"];
export function ServiceTicker(){
 return <section className="athena-ticker athena-editorial-seam" aria-label="Nguyên tắc thực hiện" tabIndex={0}>
  <div className="athena-ticker-window">
   <div className="athena-ticker-track">
    {[0,1].map(group=><div className="athena-ticker-group" key={group} aria-hidden={group===1?true:undefined}>
     {Array.from({length:4},(_,repeat)=>messages.map(item=><span className={repeat?"athena-ticker-repeat":undefined} key={repeat+"-"+item} aria-hidden={repeat>0?true:undefined}><span className="athena-ticker-symbol" aria-hidden="true">◆</span>{item}</span>))}
    </div>)}
   </div>
  </div>
 </section>;
}
