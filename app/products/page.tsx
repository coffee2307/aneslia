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
 return <div className="athena-products-page">
  <section className="athena-products-intro" aria-labelledby="products-heading">
   <div className="container">
    <div className="athena-product-breadcrumb"><Link href="/">Trang chủ</Link><span aria-hidden="true">/</span><span>Sản phẩm</span></div>
    <div className="athena-products-heading">
     <div><h1 id="products-heading">Product Lab.<br/><span>Phòng nghiên cứu sản phẩm.</span></h1></div>
     <div className="athena-products-intro-aside"><p>Nơi Aneslia biến vấn đề thực tế của doanh nghiệp thành ý tưởng, nguyên mẫu và thử nghiệm công cụ số. Đây không phải danh mục dịch vụ đã mở bán.</p></div>
    </div>
   </div>
  </section>

  <section className="athena-lab-explain"><div className="container"><h2>Product Lab hoạt động như thế nào?</h2><p>Khác với dịch vụ thiết kế website theo yêu cầu, Product Lab nghiên cứu sản phẩm có thể phục vụ nhiều doanh nghiệp. Chúng tôi xác định vấn đề, tạo nguyên mẫu, kiểm chứng khả năng và chỉ cân nhắc phát hành khi đủ điều kiện.</p><div className="athena-lab-stages"><article><small>01 · NGHIÊN CỨU</small><h3>Hiểu vấn đề</h3><p>Xác định nhu cầu, đối tượng sử dụng và phạm vi giải pháp.</p></article><article><small>02 · NGUYÊN MẪU</small><h3>Thử nghiệm ý tưởng</h3><p>Minh họa giao diện, luồng sử dụng và khả năng kỹ thuật.</p></article><article><small>03 · KIỂM CHỨNG</small><h3>Đánh giá trước phát hành</h3><p>Kiểm tra độ ổn định, bảo mật và giá trị sử dụng. Chưa cam kết ngày mở bán.</p></article></div><p className="athena-lab-status"><strong>Hiện tại:</strong> SitePulse là nguyên mẫu nội bộ. Bản demo bên dưới sử dụng dữ liệu giả lập, không thực sự giám sát website. Không thu phí hoặc nhận đăng ký công khai.</p></div></section>
  <section className="athena-products-showcase" aria-labelledby="sitepulse-heading">
   <div className="container">
    <div className="athena-products-section-top"><div><p>Không phải sản phẩm thương mại đang mở bán.</p></div></div>
    <article className="athena-product-card">
     <div className="athena-product-copy">
      <div className="athena-product-topline"><span className="athena-product-status"><i aria-hidden="true"/> NGUYÊN MẪU NỘI BỘ</span></div>
      <h2 id="sitepulse-heading">SitePulse<span>.</span></h2>
      <p className="athena-product-purpose">Biết website phản hồi ra sao. Có bằng chứng trước khi xử lý.</p>
      <p className="athena-product-desc">Một công cụ nghiên cứu dành cho Website Care: kiểm tra phản hồi HTTP của website được phê duyệt, ghi nhận kết quả và hỗ trợ nhân sự đối chiếu sự cố.</p>
      <div className="athena-product-facts">
       <div><span>ĐẦU VÀO</span><strong>Địa chỉ HTTPS được phép kiểm tra</strong></div>
       <div><span>ĐẦU RA</span><strong>Trạng thái, nhật ký và tóm tắt</strong></div>
       <div><span>TÌNH TRẠNG</span><strong>Thử nghiệm nội bộ, chưa phát hành</strong></div>
      </div>
      <div className="athena-product-actions"><Link href="/products/sitepulse" className="athena-product-primary">Khám phá SitePulse <Icon name="arrow-right" size={18}/></Link><Link href="/contact" className="athena-product-secondary">Trao đổi về nhu cầu <Icon name="arrow-right" size={17}/></Link></div>
     </div>
     <div className="athena-product-visual"><SitePulseDemo/></div>
    </article>
   </div>
  </section>

  <section className="athena-products-capabilities" aria-labelledby="products-capabilities-heading">
   <div className="container">
    <div className="athena-products-cap-head"><h2 id="products-capabilities-heading">Rõ đầu vào.<br/><span>Rõ điều cần kiểm chứng.</span></h2></div>
    <div className="athena-product-cap-list">{capabilities.map(item=><article key={item.number}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
   </div>
  </section>

  <section className="athena-products-next"><div className="container athena-products-next-inner"><div><h2>Một vấn đề thực tế<br/>đáng để giải quyết?</h2><p>SitePulse chưa mở đăng ký công khai hoặc thu phí. Nếu website của bạn cần được theo dõi và kiểm tra có hệ thống, hãy chia sẻ vấn đề để Aneslia cân nhắc hướng phát triển phù hợp.</p></div><Link href="/contact" className="athena-product-primary">Trao đổi ý tưởng sản phẩm <Icon name="arrow-right" size={18}/></Link></div></section>
 </div>;
}
