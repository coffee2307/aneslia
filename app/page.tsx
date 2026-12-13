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
 {number:"01",title:"Gửi vấn đề",detail:"Mô tả website hiện tại (nếu có), khó khăn đang gặp và điều bạn muốn cải thiện. Không cần viết tài liệu kỹ thuật."},
 {number:"02",title:"Xác định phạm vi",detail:"Athena trao đổi hướng xử lý, hạng mục có thể làm, những gì cần kiểm tra thêm và báo giá theo yêu cầu cụ thể."},
 {number:"03",title:"Triển khai và bàn giao",detail:"Thống nhất công việc trước khi bắt đầu; kiểm thử trên thiết bị phù hợp và bàn giao những hạng mục đã thỏa thuận."}
];

export default function HomePage(){
 return <>
  <section className="dna-home-hero" aria-labelledby="hero-title">
   <div className="container dna-home-hero-grid">
    <div className="dna-home-hero-copy">
     <p className="dna-eyebrow"><span className="dna-dot"/> THIẾT KẾ WEBSITE CHO DOANH NGHIỆP</p>
     <h1 id="hero-title">Website chuyên nghiệp.<br/><em>Chi phí hợp lý.</em></h1>
     <p>Dù là cửa hàng nhỏ hay doanh nghiệp, Athena giúp bạn có website giới thiệu sản phẩm, dịch vụ và nhận liên hệ từ khách hàng. Bạn không cần biết lập trình.</p>
     <div className="athena-hero-price"><span>Chi phí thiết kế từ</span><strong>{websitePackages[0].price}</strong><small>Gói một trang · xem điều kiện tại bảng giá</small></div><div className="dna-hero-actions"><Link className="dna-button dna-button-primary" href="/pricing">Xem bảng giá</Link><Link className="dna-button dna-button-quiet" href="/services/web-development/templates">Xem mẫu website</Link></div><a className="athena-hero-contact" href={contactChannels.zalo} target="_blank" rel="noopener noreferrer">Nhắn Zalo để được tư vấn</a>
     <span className="dna-hero-footnote">Không cần tài khoản. Chi phí được xác nhận trước khi làm.</span>
    </div>
    <AthenaHeroStage/>
   </div>
  </section>

  <div className="athena-editorial-seam" aria-label="Nguyên tắc thực hiện"><div className="container athena-editorial-seam-inner"><span>Hiển thị tốt trên điện thoại</span><span>Kiểm thử trước bàn giao</span><span>Hỗ trợ theo thỏa thuận</span></div></div>


  <HomeTemplateShowcase/>
  <section className="athena-home-pricing" aria-labelledby="home-price-title"><div className="container"><p className="dna-eyebrow">BẢNG GIÁ WEBSITE</p><h2 id="home-price-title">Chọn gói phù hợp với bạn.</h2><p className="athena-sales-intro">Từ trang giới thiệu nhỏ đến website riêng cho doanh nghiệp. Xem giá và phạm vi trước khi liên hệ.</p><WebsitePackageCards/><Link href="/pricing" className="athena-hero-contact">Xem chi tiết chi phí và bàn giao</Link></div></section>
  <section id="giai-phap" className="dna-home-services" aria-labelledby="solutions-title">
   <div className="container">
    <div className="dna-section-intro"><div><p className="dna-eyebrow">DỊCH VỤ KHÁC</p><h2 id="solutions-title">Không chỉ làm website.<br/><em>Hỗ trợ khi bạn cần.</em></h2></div><p>Chọn mẫu để tiết kiệm chi phí, hoặc thiết kế riêng nếu cần. Athena cũng hỗ trợ sửa website hiện có và tự động hóa công việc.</p></div>
    <AthenaServiceShowcase/>
    <div className="dna-after-services"><p>Không chắc mình cần gì? Chỉ cần mô tả vấn đề hiện tại.</p><Link className="dna-button dna-button-secondary" href="/contact">Trao đổi với Athena</Link></div>
   </div>
  </section>
  <section className="section-space method-block dna-method-section" aria-labelledby="method-title"><div className="container">
   <div className="client-section-heading reveal">
    <div><p className="section-index"><span className="index-circle">02</span> CÁCH HỢP TÁC</p>
     <h2 id="method-title">Bạn biết trước<br/><span>mình sẽ nhận gì.</span></h2></div>
    <p>Không yêu cầu bạn phải biết lập trình. Chúng tôi làm rõ bài toán, phạm vi, bước tiếp theo và giới hạn của giải pháp trước khi triển khai.</p>
   </div>
   <div className="method-grid">{steps.map(step=><div className="method-item reveal" key={step.number}><span>{step.number} / 03</span><div className="method-line"/><h3>{step.title}</h3><p>{step.detail}</p></div>)}</div>
   <div className="client-process-cta">
    <p><strong>Để trao đổi nhanh hơn:</strong> hãy gửi địa chỉ website (nếu có), vấn đề cần xử lý và mục tiêu ưu tiên. Có thể gửi trực tiếp qua email nếu biểu mẫu đang bảo trì.</p>
    <Link href="/contact" className="dna-button dna-button-secondary">Liên hệ Athena</Link>
   </div>
  </div></section>

  <section className="dna-product-lab" aria-label="Product Lab đang nghiên cứu">
   <div className="container athena-lab-inline">

    <div><p className="dna-eyebrow">PRODUCT LAB / RESEARCH</p><h2>Góc nghiên cứu Athena</h2>
     <p>Product Lab và SitePulse hiện ở giai đoạn nghiên cứu, chưa mở bán. Khám phá định hướng và trạng thái của từng dự án.</p>
    </div>
    <Link href="/products" className="dna-button dna-button-quiet">Tìm hiểu Product Lab</Link>
   </div>
  </section>
  <section className="closing-block"><div className="container closing-inner">
   <p className="eyebrow"><span className="eyebrow-dot"/> TRAO ĐỔI NHU CẦU THỰC TẾ</p>
   <h2>Bạn cần một website<br/><span>cho doanh nghiệp?</span></h2>
   <p className="client-closing-copy">Hãy mô tả ngắn gọn điều đang gây khó khăn. Athena sẽ xem xét để trao đổi phạm vi và hướng xử lý phù hợp, không yêu cầu bạn phải chuẩn bị tài liệu kỹ thuật.</p>
   <Link href="/start" className="pill-link pill-light">Gửi yêu cầu làm website</Link>
   <span className="closing-watermark" aria-hidden="true">ATHENA</span>
  </div></section>
 </>;
}
