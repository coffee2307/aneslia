import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import Link from "next/link";
import {offerings} from "@/lib/offerings";

type Mode="home"|"catalog";
const services=offerings.filter(item=>item.slug!=="micro-saas");

function ServiceScene({slug}:{slug:string}){
 if(slug==="web-development")return <div className="dna-scene dna-scene-web" aria-label="Ảnh giao diện website mẫu do Aneslia thiết kế">
  <div className="dna-browser-bar"><i/><i/><i/><span>Website mẫu</span></div>
  <div className="dna-browser-preview"><LocalizedTemplateImage slug="creative-studio" altVi="Bản xem trước SORA (Creative Studio) trong thư viện giao diện Aneslia" altEn="SORA (Creative Studio) website preview" fill sizes="(max-width:760px) 92vw, (max-width:1020px) 45vw, 30vw" style={{objectFit:"contain",objectPosition:"center"}}/></div>

 </div>;
 if(slug==="website-care")return <div className="dna-scene dna-scene-care" aria-label="Quy trình chăm sóc website: kiểm tra, xác định ưu tiên, khắc phục">
  <div className="dna-care-board"><div className="dna-care-top"><span>Bảo trì & nâng cấp</span></div>
   <div className="dna-care-lines"><div><span className="dna-care-index">01</span><strong>Kiểm tra</strong><span className="dna-care-mark">✓</span></div><div><span className="dna-care-index">02</span><strong>Ưu tiên</strong><span className="dna-care-mark">✓</span></div><div><span className="dna-care-index">03</span><strong>Khắc phục</strong><span className="dna-care-mark dna-care-pending">→</span></div></div>

  </div>

 </div>;
 return <div className="dna-scene dna-scene-ai" aria-label="Luồng tự động hóa AI có bước kiểm tra của con người">
  <div className="athena-ai-paper"><h4>AI hỗ trợ công việc</h4><div><strong>Tra cứu</strong><p>Tìm thông tin trong tài liệu.</p></div><div><strong>Soạn thảo</strong><p>Chuẩn bị câu trả lời cho khách.</p></div><div><strong>Kiểm duyệt</strong><p>Nhân viên xác nhận trước khi gửi.</p></div></div>
 </div>;
}

export function AnesliaServiceShowcase({mode="home"}:{mode?:Mode}){
 return <div className={"dna-services-grid dna-services-grid-"+mode}>
  {services.map(service=><article className={"dna-service-card dna-service-"+service.slug} key={service.slug}>
   <div className="dna-service-scene"><ServiceScene slug={service.slug}/></div>
   <div className="dna-service-body">

    <h3>{service.shortTitle}</h3>
    <p>{service.description}</p>
    <div className="dna-service-tags">{service.features.slice(0,2).map(label=><span key={label}>{label}</span>)}</div>
    <Link className="dna-service-cta" href={"/services/"+service.slug}>Khám phá dịch vụ <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link>
   </div>
  </article>)}
 </div>;
}
