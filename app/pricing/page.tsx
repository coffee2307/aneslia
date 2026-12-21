import Link from "next/link";
import {createMetadata} from "@/lib/metadata";
import {Icon} from "@/components/ui/Icon";
import {WebsitePlanCompare} from "@/components/home/WebsitePlanCompare";
import {WebsitePackageCards} from "@/components/home/WebsitePackageCards";
import {ServicePackageCards} from "@/components/home/ServicePackageCards";
import {aiOperationNote} from "@/lib/website-packages";
import {WebsiteAddons} from "@/components/home/WebsiteAddons";
import {PricingSections} from "@/components/home/PricingSections";

export const metadata=createMetadata("Báo giá dịch vụ","Cách Aneslia Studio xác định phạm vi và báo giá website, bảo trì và AI; các yếu tố ảnh hưởng chi phí, hạng mục bàn giao và cách gửi yêu cầu.","/pricing");
const groups=[
 {name:"Thiết kế website",need:"Mục đích website, số trang/mẫu trang, nội dung, mức tùy biến, đa ngôn ngữ và các tích hợp bán hàng hoặc liên hệ.",scope:"Thiết kế/triển khai giao diện, responsive, quản trị nội dung và những chức năng được ghi trong báo giá."},
 {name:"Chăm sóc website",need:"Nền tảng hiện tại, số trang, mức lỗi, quyền truy cập, mục tiêu kiểm tra và nâng cấp.",scope:"Bảo trì, sửa lỗi hoặc phát triển tính năng mới theo phạm vi từng đợt."},
 {name:"Tích hợp AI",need:"Quy trình muốn tự động hóa, dữ liệu được phép dùng, người kiểm duyệt, số lượng thao tác và kết nối phần mềm.",scope:"Bản phân tích quy trình, nguyên mẫu, tiêu chí đánh giá chất lượng và hướng vận hành có giám sát."}
];
export default function Pricing(){
 return <div className="page-shell agency-pricing-page">
  <section className="page-hero"><div className="container">

   <h1>Bảng giá dịch vụ</h1>
   <div className="page-hero-lede"><p>0đ đặt cọc. Thanh toán sau bàn giao.</p><Link href="/start" className="pill-link pill-dark">Nhận tư vấn báo giá <Icon name="arrow-right" size={18}/></Link></div>
   <div className="pricing-hero-badges"><span><Icon name="check" size={16}/> Thiết kế riêng</span><span><Icon name="check" size={16}/> Chi phí rõ ràng</span></div><p className="pricing-visible-cost-note">Giá dịch vụ chưa gồm tên miền, hosting và phí bên thứ ba. <a href="#pricing-other-costs">Xem chi phí khác</a></p>
  </div></section>
  <PricingSections website={<><section className="page-section" id="website-packages" aria-labelledby="website-packages-title"><div className="container">

   <div className="pricing-section-head"><div><h2 id="website-packages-title">Thiết kế website</h2><p>4 gói · Phí triển khai một lần</p></div><a href="#so-sanh-goi">So sánh gói <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a></div>
   <WebsitePackageCards/>
  </div></section>
  <WebsitePlanCompare/><div className="container"><WebsiteAddons/></div></>} care={<ServicePackageCards service="website-care"/>} ai={<ServicePackageCards service="ai-integration"/>}/>
  <section id="pricing-other-costs" className="page-section athena-price-details pricing-secondary"><div className="container"><details className="pricing-terms pricing-major"><summary>Chi phí khác <span aria-hidden="true">+</span></summary><div className="athena-cost-list"><div><strong>Tên miền</strong><p>Phí mua và gia hạn theo đuôi tên miền bạn chọn.</p></div><div><strong>Hosting</strong><p>Phí máy chủ tùy dung lượng và lượt truy cập; có thể dùng gói miễn phí nếu phù hợp.</p></div><div><strong>Chỉnh sửa và bảo trì</strong><p>Số vòng chỉnh sửa, quyền sở hữu, thông tin bàn giao và thời hạn hỗ trợ được ghi trong báo giá.</p></div><div><strong>Vận hành chatbot AI</strong><p>{aiOperationNote} Mức phí cụ thể được thông báo và thống nhất trước khi bắt đầu tính phí.</p></div></div><p className="athena-sales-note">Không có khoản phí ngoài báo giá được tự động thu. Tổng chi phí năm đầu và chi phí gia hạn sẽ được xác nhận riêng.</p></details></div></section>
  <section className="page-section pricing-secondary"><div className="container"><details className="pricing-terms pricing-major"><summary>Cách tính giá theo dịch vụ <span aria-hidden="true">+</span></summary>
   <div className="agency-price-grid">{groups.map(g=><article key={g.name} className="agency-price-card">
    <h3>{g.name}</h3>
    <strong>Thông tin cần khảo sát</strong><p>{g.need}</p>
    <strong>Đầu ra cần được làm rõ</strong><p>{g.scope}</p>
   </article>)}</div></details>
  </div></section>
  <section className="page-section agency-section-muted pricing-secondary"><div className="container"><details className="pricing-terms pricing-major"><summary>Nội dung báo giá <span aria-hidden="true">+</span></summary>
   <div className="agency-pricing-inclusions">{["Mục tiêu và phạm vi công việc","Danh sách màn hình/tính năng/hạng mục","Mốc thời gian và đầu mối xác nhận","Cách kiểm thử, nghiệm thu, bàn giao","Số vòng chỉnh sửa và điều kiện thay đổi phạm vi","Chi phí dịch vụ, chi phí bên thứ ba và điều khoản hỗ trợ"].map(item=><div key={item}><p>{item}</p><Icon name="check" size={19}/></div>)}</div>
   <p className="agency-pricing-caveat">Tên miền, hosting, email và dịch vụ bên thứ ba được báo giá riêng. Business miễn phí vận hành AI 3 tháng, Signature miễn phí 6 tháng trong hạn mức. Phí vận hành sau ưu đãi tính theo lượt gọi AI thực tế, tách riêng với phí triển khai một lần.</p></details>
  </div></section>
  <section className="agency-final-cta"><div className="container"><h2>Nhận báo giá</h2><Link href="/contact">Gửi tình trạng và mục tiêu <Icon name="arrow-right" size={18}/></Link></div></section>
 </div>;
}
