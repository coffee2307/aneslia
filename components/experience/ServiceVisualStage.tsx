import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import Link from "next/link";
const examples=[
 ["Tra cứu tài liệu","Tìm đoạn liên quan trong tài liệu nội bộ để nhân viên đối chiếu."],
 ["Hỗ trợ khách hàng","Soạn câu trả lời dựa trên thông tin đã duyệt; nhân viên xác nhận trước khi gửi."],
 ["Xử lý công việc","Tổng hợp báo cáo hoặc phân loại nội dung theo quy tắc đã thống nhất."]
];
export function ServiceVisualStage({slug}:{slug:string}){
 if(slug==="web-development")return <figure className="dna03-service-stage athena-service-evidence">
  <div className="athena-service-preview"><LocalizedTemplateImage slug="modern-corporate" altVi="Giao diện website doanh nghiệp mẫu" altEn="Business website example" fill sizes="(max-width:760px) 90vw, 45vw" style={{objectFit:"contain"}}/></div>
  <figcaption>Website doanh nghiệp mẫu <Link href="/services/web-development/templates">Xem thư viện <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link></figcaption>
 </figure>;
 const isAi=slug==="ai-integration";
 const items=isAi?examples:[["Kiểm tra","Tìm lỗi hiển thị, liên kết hỏng và vấn đề tốc độ."],["Khắc phục","Sửa lỗi và cập nhật theo báo giá."],["Duy trì","Sao lưu, theo dõi và hỗ trợ theo gói đã thống nhất."]];
 return <div className="dna03-service-stage athena-service-evidence athena-service-notes">
  <p className="athena-notes-title">{isAi?"Những việc AI có thể hỗ trợ":"Hạng mục chăm sóc website"}</p>
  <dl>{items.map(([title,desc])=><div key={title}><dt>{title}</dt><dd>{desc}</dd></div>)}</dl>
  <p className="athena-notes-disclaimer">{isAi?"Ví dụ ứng dụng, chưa kết nối dữ liệu thật.":"Công việc cụ thể phụ thuộc tình trạng website."}</p>
 </div>;
}
