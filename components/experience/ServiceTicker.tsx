const messages=["THIẾT KẾ WEBSITE","WEBSITE CARE","TÍCH HỢP AI","TỰ ĐỘNG HÓA","SHOPIFY","SẢN PHẨM SỐ","TRẢI NGHIỆM KHÁCH HÀNG"];
export function ServiceTicker(){
 return <section className="aneslia-ticker" aria-label="Các lĩnh vực Aneslia hỗ trợ">
  <div className="aneslia-ticker-track" aria-hidden="true">
   {Array.from({length:4},(_,group)=><div className="aneslia-ticker-group" key={group}>
    {messages.map((item,i)=><span key={item}><span className="aneslia-ticker-symbol">{i%2===0?"·":""}</span>{item}</span>)}
   </div>)}
  </div>
 </section>;
}
