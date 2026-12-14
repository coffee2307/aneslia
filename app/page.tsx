import {HomeTemplateShowcase} from "@/components/home/HomeTemplateShowcase";
import {AthenaHeroStage} from "@/components/home/AthenaHeroStage";
import {AthenaServiceShowcase} from "@/components/home/AthenaServiceShowcase";
import {WebsitePackageCards} from "@/components/home/WebsitePackageCards";
import {contactChannels} from "@/lib/contact-channels";
import {websitePackages} from "@/lib/website-packages";
import Link from "next/link";
import {createMetadata} from "@/lib/metadata";

export const metadata=createMetadata(
 undefined,
 "Athena Studio giúp doanh nghiệp thiết kế website, cải thiện website hiện có và tích hợp AI vào công việc. Xem vấn đề chúng tôi hỗ trợ, phạm vi bàn giao và cách gửi yêu cầu.",
 "/"
);

const steps=[
 {number:"01",title:"Gửi vấn đề",detail:"Cho Athena biết ngành nghề, mục tiêu và ngân sách."},
 {number:"02",title:"Xác định phạm vi",detail:"Chọn giao diện, chức năng, thời gian và nhận báo giá."},
 {number:"03",title:"Triển khai và bàn giao",detail:"Xem bản thử, góp ý, kiểm tra và nhận website."}
];

export default function HomePage(){
 return <>
  <section className="dna-home-hero" aria-labelledby="hero-title">
   <div className="container dna-home-hero-grid">
    <div className="dna-home-hero-copy">
     <p className="dna-eyebrow">THIẾT KẾ WEBSITE</p>
     <h1 id="hero-title">Website cho<br/>doanh nghiệp.</h1>
     <p>Thiết kế, lập trình và bàn giao website. Không cần biết công nghệ.</p>
     <div className="athena-hero-price"><span>Chi phí thiết kế từ</span><strong>{websitePackages[0].price}</strong><small>Gói một trang · giá thiết kế tham khảo</small></div><div className="dna-hero-actions"><Link className="dna-button dna-button-primary" href="/pricing">Xem bảng giá</Link><Link className="dna-button dna-button-quiet" href="/services/web-development/templates">Xem mẫu website</Link></div><a className="athena-hero-contact" href={contactChannels.zalo} target="_blank" rel="noopener noreferrer">Tư vấn qua Zalo</a>

    </div>
    <AthenaHeroStage/>
   </div>
  </section>

  <div className="athena-editorial-seam" aria-label="Nguyên tắc thực hiện"><div className="container athena-editorial-seam-inner"><span>Hiển thị tốt trên điện thoại</span><span>Kiểm thử trước bàn giao</span><span>Hỗ trợ theo thỏa thuận</span></div></div>


  <HomeTemplateShowcase/>
  <section className="athena-home-pricing" aria-labelledby="home-price-title"><div className="container"><h2 id="home-price-title">Bảng giá website</h2><WebsitePackageCards/><Link href="/pricing" className="athena-hero-contact">Xem chi tiết chi phí và bàn giao</Link></div></section>
  <section id="giai-phap" className="dna-home-services" aria-labelledby="solutions-title">
   <div className="container">
    <div className="dna-section-intro"><div><h2 id="solutions-title">Dịch vụ</h2></div><p>Từ website mới đến hỗ trợ vận hành.</p></div>
    <AthenaServiceShowcase/>
    <div className="dna-after-services"><p>Không chắc mình cần gì? Chỉ cần mô tả vấn đề hiện tại.</p><Link className="dna-button dna-button-secondary" href="/contact">Trao đổi với Athena</Link></div>
   </div>
  </section>
  <section className="section-space method-block dna-method-section" aria-labelledby="method-title"><div className="container">
   <div className="client-section-heading reveal">
    <div>
     <h2 id="method-title">Quy trình hợp tác</h2></div>
    <p>Ba bước, với chi phí và nội dung bàn giao được thống nhất trước.</p>
   </div>
   <div className="method-grid">{steps.map(step=><div className="method-item reveal" key={step.number}><span>{step.number} / 03</span><div className="method-line"/><h3>{step.title}</h3><p>{step.detail}</p></div>)}</div>
   <div className="client-process-cta">
    <p>Không cần đăng ký tài khoản để tư vấn.</p>
    <Link href="/contact" className="dna-button dna-button-secondary">Liên hệ Athena</Link>
   </div>
  </div></section>

  <section className="dna-product-lab" aria-label="Product Lab đang nghiên cứu">
   <div className="container athena-lab-inline">

    <div><h2>Góc nghiên cứu Athena</h2>
     <p>Product Lab và SitePulse hiện ở giai đoạn nghiên cứu, chưa mở bán. Khám phá định hướng và trạng thái của từng dự án.</p>
    </div>
    <Link href="/products" className="dna-button dna-button-quiet">Tìm hiểu Product Lab</Link>
   </div>
  </section>
  <section className="closing-block athena-home-closing"><div className="container closing-inner">

   <h2>Bạn cần một website<br/><span>cho doanh nghiệp?</span></h2>
   <p className="client-closing-copy">Cho chúng tôi biết bạn cần gì.</p>
   <Link href="/start" className="pill-link pill-light">Gửi yêu cầu làm website</Link>

  </div></section>
 </>;
}
