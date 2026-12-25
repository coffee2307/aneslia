"use client";
import {useState} from "react";
import Link from "next/link";
import {websitePackages} from "@/lib/website-packages";

const rows=[
 {label:"Giá khai trương",values:websitePackages.map(p=>p.price),price:true},
 {label:"Số trang",values:["1–3 trang","1–5 trang","Theo phạm vi","Theo phạm vi"]},
 {label:"SEO cơ bản",values:["Báo giá riêng","Bao gồm","Theo phạm vi","Theo phạm vi"]},
 {label:"Bảo mật nâng cao",values:["Báo giá riêng","Báo giá riêng","Theo phạm vi gói","Theo phạm vi"]},
 {label:"Hiệu ứng nâng cao",values:["Báo giá riêng","Báo giá riêng","Theo phạm vi gói","Theo phạm vi gói"]},
 {label:"Mô hình 3D",values:["Báo giá riêng","Báo giá riêng","Tích hợp nếu chọn","Thiết kế và tích hợp nếu chọn"]},
 {label:"Chatbot AI",values:["Báo giá riêng","Báo giá riêng","AI Basic; miễn phí vận hành 3 tháng đầu","AI Knowledge; miễn phí vận hành 6 tháng đầu"]},
 {label:"Tiến độ dự kiến",values:["3–5 ngày","5–7 ngày","10–15 ngày","15–30 ngày"]}
] as const;
const questions=[
 ["990.000đ đã bao gồm những gì?","Thiết kế riêng theo thương hiệu, lập trình 1–3 trang, tối ưu máy tính và điện thoại, tích hợp liên hệ, kiểm thử và bàn giao theo thỏa thuận. Tên miền, hosting, thuế và phí bên thứ ba (nếu có) tính riêng."],
 ["Tôi có phải trả tiền trước không?","Không đặt cọc phí dịch vụ Aneslia. Hai bên chốt báo giá và tiêu chí nghiệm thu trước khi làm; thanh toán phí Aneslia sau nghiệm thu và bàn giao. Chi phí nhà cung cấp bên ngoài, nếu cần, được thống nhất riêng."],
 ["Nếu chưa biết chọn gói nào thì sao?","Bạn có thể gửi nhu cầu để trao đổi phạm vi, ngân sách và thời gian trước khi quyết định. Gửi yêu cầu tư vấn không phải đặt hàng."],
 ["Tôi nhận được gì khi bàn giao?","Website theo phạm vi đã chốt, quyền quản trị, mã nguồn hoặc thiết kế theo thỏa thuận sở hữu, và hướng dẫn vận hành. Điều kiện hỗ trợ được ghi trong báo giá."]
] as const;
export function WebsitePlanCompare(){
 const [left,setLeft]=useState(0),[right,setRight]=useState(1);
 const column=(i:number)=>i===left||i===right?"plan-mobile-selected":"plan-mobile-hidden";
 return <section className="page-section athena-plan-compare" id="so-sanh-goi" aria-labelledby="compare-heading"><div className="container">
  <div className="plan-compare-heading"><div><h2 id="compare-heading">So sánh các gói website</h2><p>Mọi gói đều thiết kế riêng theo thương hiệu. Dưới đây là những điểm khác biệt chính.</p></div><Link href="/start" className="plan-help-link">Chưa biết chọn gói nào? <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></div>
  <div className="plan-mobile-pickers">
   <label>So sánh gói<select value={left} onChange={e=>setLeft(Number(e.target.value))}>{websitePackages.map((p,i)=><option key={p.id} value={i} disabled={i===right}>{p.name}</option>)}</select></label>
   <label>Với gói<select value={right} onChange={e=>setRight(Number(e.target.value))}>{websitePackages.map((p,i)=><option key={p.id} value={i} disabled={i===left}>{p.name}</option>)}</select></label>
  </div>
  <div className="plan-table-wrap"><table className="plan-compare-table">
   <caption className="sr-only">So sánh giá, chức năng và tiến độ các gói website</caption>
   <thead><tr><th scope="col">Quyền lợi</th>{websitePackages.map((p,i)=><th key={p.id} scope="col" className={column(i)}>{p.name}</th>)}</tr></thead>
   <tbody>{rows.map(row=><tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value,i)=><td key={websitePackages[i].id} className={column(i)+(row.label==="Giá khai trương"?" plan-price-cell":"")}>{value}</td>)}</tr>)}</tbody>
   <tfoot><tr><th scope="row"><span className="sr-only">Chọn gói</span></th>{websitePackages.map((p,i)=><td key={p.id} className={column(i)}><Link href={"/pricing/"+p.id} aria-label={"Xem chi tiết "+p.name}>Xem gói <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></td>)}</tr></tfoot>
  </table></div>
  <p className="plan-comparison-note">Tiến độ tính theo ngày làm việc. Số trang, chức năng và chi phí ngoài gói được xác nhận trong báo giá.</p>
  <div className="plan-proof"><div><h3>Xem trước khi quyết định</h3><p>Trải nghiệm website mẫu hoặc xem các dự án do người sáng lập thực hiện.</p></div><nav aria-label="Xem năng lực thiết kế"><Link href="/services/web-development/templates">Website mẫu <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link><Link href="/projects">Dự án đã xây dựng <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></nav></div>
  <div className="plan-faq"><h3>Trước khi chọn gói</h3><div>{questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div>
 </div></section>
}
