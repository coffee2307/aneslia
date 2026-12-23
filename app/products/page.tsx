import {SitePulseDemo} from "@/components/experience/SitePulseDemo";
import Link from "next/link";
import {Icon} from "@/components/ui/Icon";
import {createMetadata} from "@/lib/metadata";

export const metadata=createMetadata(
 "Sản phẩm số đang nghiên cứu",
 "Khám phá SitePulse và các sản phẩm số Aneslia đang nghiên cứu. Thông tin rõ ràng về tiến độ, phạm vi và điều chưa được triển khai.",
 "/products"
);
const capabilities=[
 {number:"01",title:"Kiểm tra phản hồi HTTP",description:"Ghi nhận trạng thái phản hồi của tên miền được phê duyệt."},
 {number:"02",title:"Nhật ký có thể đối chiếu",description:"Lưu kết quả kiểm tra để người vận hành có bằng chứng xác minh."},
 {number:"03",title:"Báo cáo dễ đọc",description:"Tóm tắt kết quả và những điểm cần kiểm tra tiếp theo."}
];
export default function ProductsPage(){
 return <div className="aneslia-products-page">
  <section className="aneslia-products-intro" aria-labelledby="products-heading">
   <div className="container">
    <div className="aneslia-product-breadcrumb"><Link href="/">Trang chủ</Link><span aria-hidden="true">/</span><span>Sản phẩm</span></div>
    <div className="aneslia-products-heading">
     <div><p className="section-index"><span className="index-circle">01</span> ANESLIA PRODUCT LAB</p><h1 id="products-heading">Những công cụ nhỏ.<br/><span>Cho vấn đề thật.</span></h1></div>
     <div className="aneslia-products-intro-aside"><p>Chúng tôi nghiên cứu những công cụ số giúp doanh nghiệp theo dõi, hiểu và xử lý công việc rõ ràng hơn. Chỉ giới thiệu những khả năng đã có cơ sở kiểm chứng.</p><span>RESEARCH / WORK IN PROGRESS</span></div>
    </div>
   </div>
  </section>

  <section className="aneslia-products-showcase" aria-labelledby="sitepulse-heading">
   <div className="container">
    <div className="aneslia-products-section-top"><div><span>01 — DỰ ÁN ĐANG THỬ NGHIỆM</span><p>Không phải sản phẩm thương mại đang mở bán.</p></div><span>PRODUCT / 001</span></div>
    <article className="aneslia-product-card">
     <div className="aneslia-product-copy">
      <div className="aneslia-product-topline"><span className="aneslia-product-status"><i aria-hidden="true"/> NGUYÊN MẪU NỘI BỘ</span><span>ANESLIA / SITEPULSE</span></div>
      <h2 id="sitepulse-heading">SitePulse<span>.</span></h2>
      <p className="aneslia-product-purpose">Biết website phản hồi ra sao. Có bằng chứng trước khi xử lý.</p>
      <p className="aneslia-product-desc">Một công cụ nghiên cứu dành cho Website Care: kiểm tra phản hồi HTTP của website được phê duyệt, ghi nhận kết quả và hỗ trợ nhân sự đối chiếu sự cố.</p>
      <div className="aneslia-product-facts">
       <div><span>ĐẦU VÀO</span><strong>Địa chỉ HTTPS được phép kiểm tra</strong></div>
       <div><span>ĐẦU RA</span><strong>Trạng thái, nhật ký và tóm tắt</strong></div>
       <div><span>TÌNH TRẠNG</span><strong>Thử nghiệm nội bộ, chưa phát hành</strong></div>
      </div>
      <div className="aneslia-product-actions"><Link href="/products/sitepulse" className="aneslia-product-primary">Khám phá SitePulse <Icon name="arrow-right" size={18}/></Link><Link href="/contact" className="aneslia-product-secondary">Trao đổi về nhu cầu <Icon name="arrow-right" size={17}/></Link></div>
     </div>
     <div className="aneslia-product-visual"><SitePulseDemo/></div>
    </article>
   </div>
  </section>

  <section className="aneslia-products-capabilities" aria-labelledby="products-capabilities-heading">
   <div className="container">
    <div className="aneslia-products-cap-head"><p className="section-index"><span className="index-circle">02</span> ĐỊNH HƯỚNG NGHIÊN CỨU</p><h2 id="products-capabilities-heading">Rõ đầu vào.<br/><span>Rõ điều cần kiểm chứng.</span></h2></div>
    <div className="aneslia-product-cap-list">{capabilities.map(item=><article key={item.number}><span>{item.number} / 03</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
   </div>
  </section>

  <section className="aneslia-products-next"><div className="container aneslia-products-next-inner"><div><p className="section-index"><span className="index-circle">03</span> CÙNG XÁC ĐỊNH NHU CẦU</p><h2>Một vấn đề thực tế<br/>đáng để giải quyết?</h2><p>SitePulse chưa mở đăng ký công khai hoặc thu phí. Nếu website của bạn cần được theo dõi và kiểm tra có hệ thống, hãy chia sẻ vấn đề để Aneslia cân nhắc hướng phát triển phù hợp.</p></div><Link href="/contact" className="aneslia-product-primary">Trao đổi ý tưởng sản phẩm <Icon name="arrow-right" size={18}/></Link></div></section>
 </div>;
}
