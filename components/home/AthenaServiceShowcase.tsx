import Link from "next/link";
import {offerings} from "@/lib/offerings";
type Mode="home"|"catalog";
const services=offerings.filter(item=>item.slug!=="micro-saas");
const descriptions:Record<string,string>={
 "web-development":"Website giới thiệu doanh nghiệp, cửa hàng và bán hàng.",
 "website-care":"Sửa lỗi, cập nhật nội dung, kiểm tra tốc độ và duy trì website.",
 "ai-integration":"Hỗ trợ tra cứu tài liệu, soạn câu trả lời và giảm việc lặp lại."
};
export function AthenaServiceShowcase({mode="home"}:{mode?:Mode}){
 return <div className={"dna-services-grid athena-service-list dna-services-grid-"+mode}>
  {services.map((service,i)=><article className={"dna-service-card athena-service-row dna-service-"+service.slug} key={service.slug}>
   <span className="athena-service-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>
   <h3>{service.shortTitle}</h3><p>{descriptions[service.slug]}</p>
   <Link className="dna-service-cta" href={"/services/"+service.slug} aria-label={"Chi tiết "+service.shortTitle}>Chi tiết <span aria-hidden="true">→</span></Link>
  </article>)}
 </div>;
}
