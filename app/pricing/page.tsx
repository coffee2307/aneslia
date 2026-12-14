import Link from "next/link";
import {createMetadata} from "@/lib/metadata";
import {Icon} from "@/components/ui/Icon";
import {WebsitePlanCompare} from "@/components/home/WebsitePlanCompare";
import {WebsitePackageCards} from "@/components/home/WebsitePackageCards";
import {ServicePackageCards} from "@/components/home/ServicePackageCards";
import {aiOperationNote} from "@/lib/website-packages";

export const metadata=createMetadata("Báo giá dịch vụ","Cách Athena Studio xác định phạm vi và báo giá website, bảo trì và AI; các yếu tố ảnh hưởng chi phí, hạng mục bàn giao và cách gửi yêu cầu.","/pricing");
const groups=[
 {name:"Thiết kế website",need:"Mục đích website, số trang/mẫu trang, nội dung, mức tùy biến, đa ngôn ngữ và các tích hợp bán hàng hoặc liên hệ.",scope:"Thiết kế/triển khai giao diện, responsive, quản trị nội dung và những chức năng được ghi trong báo giá."},
 {name:"Chăm sóc website",need:"Nền tảng hiện tại, số trang, mức lỗi, quyền truy cập, tần suất cập nhật và lịch theo dõi.",scope:"Kiểm tra, phân loại lỗi, sửa và bảo trì theo các hạng mục và định kỳ được thống nhất."},
 {name:"Tích hợp AI",need:"Quy trình muốn tự động hóa, dữ liệu được phép dùng, người kiểm duyệt, số lượng thao tác và kết nối phần mềm.",scope:"Bản phân tích quy trình, nguyên mẫu, tiêu chí đánh giá chất lượng và hướng vận hành có giám sát."}
];
export default function Pricing(){
 return <div className="page-shell agency-pricing-page">
  <section className="page-hero"><div className="container">

   <h1>Bảng giá dịch vụ</h1>
   <div className="page-hero-lede"><p>Không đặt cọc phí dịch vụ. Thanh toán sau nghiệm thu và bàn giao; phí định kỳ thanh toán sau kỳ dịch vụ.</p><Link href="/start" className="pill-link pill-dark">Nhận tư vấn báo giá <Icon name="arrow-right" size={18}/></Link></div>
   <nav className="athena-price-navigation" aria-label="Nhóm dịch vụ"><a href="#website-packages">Thiết kế website</a><a href="#so-sanh-goi">So sánh gói</a><a href="#maintenance-pricing">Bảo trì website</a><a href="#ai-pricing">Thiết kế & tích hợp AI</a><a href="#ai-monthly-pricing">Vận hành AI hằng tháng</a></nav>
  </div></section>
  <section className="page-section" id="website-packages" aria-labelledby="website-packages-title"><div className="container">

   <h2 id="website-packages-title" className="sr-only">Các gói thiết kế</h2>
   <WebsitePackageCards/>
  </div></section>
  <WebsitePlanCompare/>
  <ServicePackageCards service="website-care"/>
  <ServicePackageCards service="ai-integration"/>
  <section className="page-section athena-price-details"><div className="container"><h2 className="agency-faq-title">Chi phí khác</h2><div className="athena-cost-list"><div><strong>Tên miền</strong><p>Phí mua và gia hạn theo đuôi tên miền bạn chọn.</p></div><div><strong>Hosting</strong><p>Phí máy chủ tùy dung lượng và lượt truy cập; có thể dùng gói miễn phí nếu phù hợp.</p></div><div><strong>Chỉnh sửa và bảo trì</strong><p>Số vòng chỉnh sửa, quyền sở hữu, thông tin bàn giao và thời hạn hỗ trợ được ghi trong báo giá.</p></div><div><strong>Vận hành chatbot AI</strong><p>{aiOperationNote} Mức phí cụ thể được thông báo và thống nhất trước khi bắt đầu tính phí.</p></div></div><p className="athena-sales-note">Không có khoản phí ngoài báo giá được tự động thu. Tổng chi phí năm đầu và chi phí gia hạn sẽ được xác nhận riêng.</p></div></section>
  <section className="page-section"><div className="container">

   <h2 className="agency-faq-title">Cách tính giá theo dịch vụ</h2>
   <div className="agency-price-grid">{groups.map(g=><article key={g.name} className="agency-price-card">
    <h3>{g.name}</h3>
    <strong>Thông tin cần khảo sát</strong><p>{g.need}</p>
    <strong>Đầu ra cần được làm rõ</strong><p>{g.scope}</p>
   </article>)}</div>
  </div></section>
  <section className="page-section agency-section-muted"><div className="container">
   <h2 className="agency-faq-title">Nội dung báo giá</h2>
   <div className="agency-pricing-inclusions">{["Mục tiêu và phạm vi công việc","Danh sách màn hình/tính năng/hạng mục","Mốc thời gian và đầu mối xác nhận","Cách kiểm thử, nghiệm thu, bàn giao","Số vòng chỉnh sửa và điều kiện thay đổi phạm vi","Chi phí dịch vụ, chi phí bên thứ ba và điều khoản hỗ trợ"].map(item=><div key={item}><p>{item}</p><Icon name="check" size={19}/></div>)}</div>
   <p className="agency-pricing-caveat">Tên miền, hosting, email và dịch vụ bên thứ ba được báo giá riêng. Business miễn phí vận hành AI 3 tháng, Signature miễn phí 6 tháng trong hạn mức. Phí vận hành sau ưu đãi từ 99.000đ/tháng, tách riêng với phí triển khai một lần.</p>
  </div></section>
  <section className="agency-final-cta"><div className="container"><h2>Nhận báo giá</h2><Link href="/contact">Gửi tình trạng và mục tiêu <Icon name="arrow-right" size={18}/></Link></div></section>
 </div>;
}
