import Link from "next/link";
import {AnesliaServiceShowcase} from "@/components/home/AnesliaServiceShowcase";
import {createMetadata} from "@/lib/metadata";
export const metadata=createMetadata("Dịch vụ","Aneslia Studio thiết kế website, chăm sóc hệ thống và ứng dụng AI cho quy trình thực tế.","/services");

export default function ServicesPage(){
 return <div className="dna-services-page">
  <section className="dna-services-hero"><div className="container dna-services-heading">
   <div><h1>Dịch vụ Aneslia</h1></div>
   <div><p>Thiết kế website, bảo trì và ứng dụng AI theo nhu cầu.</p><Link className="dna-button dna-button-primary" href="/start">Gửi yêu cầu</Link></div>
  </div></section>
  <section className="dna-services-catalog"><div className="container"><div className="dna-section-intro dna-services-catalog-heading"><div><h2>Chọn dịch vụ</h2></div><p>Xem công việc và hạng mục bàn giao.</p></div><AnesliaServiceShowcase mode="catalog"/></div></section>
  <section className="dna-services-closing"><div className="container dna-services-closing-inner">
   <div><h2>Bạn cần tư vấn?</h2><p>Trao đổi nhu cầu trước khi chọn phương án.</p></div>
   <Link href="/contact" className="dna-button dna-button-secondary">Liên hệ Aneslia</Link>
  </div></section>
  <section className="dna-lab-notice"><div className="container"><p><strong>Phòng nghiên cứu sản phẩm (Product Lab)</strong> — Nơi Aneslia thử nghiệm công cụ số độc lập, chưa mở bán.</p><Link href="/products">Tìm hiểu thêm <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link></div></section>
 </div>;
}