import {StudioCampaigns} from "@/components/home/StudioCampaigns";
import {ServiceTicker} from "@/components/experience/ServiceTicker";
import {HomeTemplateShowcase} from "@/components/home/HomeTemplateShowcase";
import {CinematicTitle} from "@/components/experience/CinematicTitle";
import {AthenaHeroStage} from "@/components/home/AthenaHeroStage";
import {AthenaServiceShowcase} from "@/components/home/AthenaServiceShowcase";
import {WebsitePackageCards} from "@/components/home/WebsitePackageCards";
import {websitePackages} from "@/lib/website-packages";
import {PackageOffer} from "@/components/home/PackageValue";
import {HomeHeroAmount} from "@/components/home/HomeHeroAmount";
import Link from "next/link";
import {createMetadata} from "@/lib/metadata";
import {BrandSchema} from "@/components/seo/BrandSchema";

export const metadata=createMetadata(
 undefined,
 "Aneslia Studio giúp doanh nghiệp thiết kế website, cải thiện website hiện có và tích hợp AI vào công việc. Xem vấn đề chúng tôi hỗ trợ, phạm vi bàn giao và cách gửi yêu cầu.",
 "/"
);

const steps=[
 {number:"01",title:"Tư vấn và báo giá",detail:"Chọn gói, thống nhất chức năng, tổng chi phí và tiến độ."},
 {number:"02",title:"Thiết kế và chỉnh sửa",detail:"Gửi nội dung, xem bản thử trên điện thoại và máy tính, góp ý theo thỏa thuận."},
 {number:"03",title:"Nghiệm thu và bàn giao",detail:"Kiểm tra website, nhận quyền truy cập và hướng dẫn; hỗ trợ theo thỏa thuận."}
];

export default function HomePage(){
 return <>
  <BrandSchema/>
  <section className="dna-home-hero" aria-labelledby="hero-title">
   <div className="container dna-home-hero-grid">
    <div className="dna-home-hero-copy">

     <CinematicTitle/>
     <p>Thiết kế, lập trình và bàn giao website. Không cần biết công nghệ.</p>
     <div className="athena-hero-price"><span>Website theo thương hiệu · Ưu đãi mở bán</span><PackageOffer id={websitePackages[0].id} price={websitePackages[0].price}/><HomeHeroAmount price={websitePackages[0].price}/><small>1–3 trang · chưa gồm tên miền và hosting</small><p className="athena-pay-after">Không đặt cọc. Thanh toán sau bàn giao.</p></div><div className="dna-hero-actions"><Link className="dna-button dna-button-primary" href="/pricing/starter">Chọn gói 990.000đ</Link><Link className="dna-button dna-button-quiet" href="/services/web-development/templates">Xem mẫu website</Link></div>

    </div>
    <AthenaHeroStage/>
   </div>
  </section>

  <ServiceTicker/>


  <section className="athena-home-pricing" aria-labelledby="home-price-title"><div className="container"><div className="home-pricing-heading"><h2 id="home-price-title">Bảng giá website</h2><p>Chọn theo nhu cầu. Thanh toán sau bàn giao.</p></div><WebsitePackageCards/><Link href="/pricing#so-sanh-goi" className="athena-hero-contact">So sánh các gói và chi phí <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link></div></section>
  <StudioCampaigns/>
  <HomeTemplateShowcase/>
  <section id="giai-phap" className="dna-home-services" aria-labelledby="solutions-title">
   <div className="container">
    <div className="dna-section-intro"><h2 id="solutions-title">Dịch vụ Aneslia</h2></div>
    <AthenaServiceShowcase/>

   </div>
  </section>
  <section className="section-space method-block dna-method-section" aria-labelledby="method-title"><div className="container">
   <div className="client-section-heading reveal">
    <div>
     <h2 id="method-title">Quy trình hợp tác</h2></div>

   </div>
   <div className="method-grid">{steps.map(step=><div className="method-item reveal" key={step.number}><div className="method-line"/><h3>{step.title}</h3><p>{step.detail}</p></div>)}</div>
   <div className="client-process-cta">
    <Link href="/process" className="athena-hero-contact">Xem chi tiết quy trình bàn giao <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link>
   </div>
  </div></section>

  <section className="dna-product-lab" aria-label="Phòng nghiên cứu sản phẩm Aneslia">
   <div className="container athena-lab-inline">

    <div><h2>Phòng nghiên cứu sản phẩm</h2>
     <p>Product Lab là nơi Aneslia thử nghiệm công cụ số của riêng mình. SitePulse là nguyên mẫu hỗ trợ theo dõi website; chưa mở bán hoặc cung cấp dịch vụ giám sát tự động.</p>
    </div>
    <Link href="/products" className="dna-button dna-button-quiet">Khám phá phòng nghiên cứu</Link>
   </div>
  </section>
  <section className="closing-block athena-home-closing"><div className="container closing-inner">

   <h2>Bạn cần một website<br/><span>cho doanh nghiệp?</span></h2>
   <p className="client-closing-copy">Cho chúng tôi biết bạn cần gì.</p>
   <Link href="/start" className="pill-link pill-light">Gửi yêu cầu làm website</Link>

  </div></section>
 <section className="container" style={{paddingBlock:"2rem"}}><h2>Công cụ website</h2><Link href="/tools/seo">Kiểm tra HTML và tạo metadata SEO</Link></section></>;
}
