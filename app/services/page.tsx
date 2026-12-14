import Link from "next/link";
import {AthenaServiceShowcase} from "@/components/home/AthenaServiceShowcase";
import {createMetadata} from "@/lib/metadata";
export const metadata=createMetadata("Dịch vụ","Athena Studio thiết kế website, chăm sóc hệ thống và ứng dụng AI cho quy trình thực tế.","/services");

export default function ServicesPage(){
 return <div className="dna-services-page">
  <section className="dna-services-hero"><div className="container dna-services-heading">
   <div><h1>Dịch vụ Athena</h1></div>
   <div><p>Thiết kế website, bảo trì và ứng dụng AI theo nhu cầu.</p><Link className="dna-button dna-button-primary" href="/start">Gửi yêu cầu</Link></div>
  </div></section>
  <section className="dna-services-catalog"><div className="container"><div className="dna-section-intro dna-services-catalog-heading"><div><h2>Chọn dịch vụ</h2></div><p>Xem công việc và hạng mục bàn giao.</p></div><AthenaServiceShowcase mode="catalog"/></div></section>
  <section className="dna-services-closing"><div className="container dna-services-closing-inner">
   <div><h2>Bạn cần tư vấn?</h2><p>Trao đổi nhu cầu trước khi chọn phương án.</p></div>
   <Link href="/contact" className="dna-button dna-button-secondary">Liên hệ Athena</Link>
  </div></section>
  <section className="dna-lab-notice"><div className="container"><p><strong>Product Lab</strong> — Các sản phẩm Micro-SaaS đang được nghiên cứu, chưa mở bán.</p><Link href="/products">Tìm hiểu thêm <span aria-hidden="true">→</span></Link></div></section>
 </div>;
}