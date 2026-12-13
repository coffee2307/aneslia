import Link from "next/link";
import {createMetadata} from "@/lib/metadata";
import {Icon} from "@/components/ui/Icon";
import {WebsitePackageCards} from "@/components/home/WebsitePackageCards";

export const metadata=createMetadata("Báo giá dịch vụ","Cách Athena Studio xác định phạm vi và báo giá website, bảo trì và AI; các yếu tố ảnh hưởng chi phí, hạng mục bàn giao và cách gửi yêu cầu.","/pricing");
const groups=[
 {name:"Thiết kế website",need:"Mục đích website, số trang/mẫu trang, nội dung, mức tùy biến, đa ngôn ngữ và các tích hợp bán hàng hoặc liên hệ.",scope:"Thiết kế/triển khai giao diện, responsive, quản trị nội dung và những chức năng được ghi trong báo giá."},
 {name:"Chăm sóc website",need:"Nền tảng hiện tại, số trang, mức lỗi, quyền truy cập, tần suất cập nhật và lịch theo dõi.",scope:"Kiểm tra, phân loại lỗi, sửa và bảo trì theo các hạng mục và định kỳ được thống nhất."},
 {name:"Tích hợp AI",need:"Quy trình muốn tự động hóa, dữ liệu được phép dùng, người kiểm duyệt, số lượng thao tác và kết nối phần mềm.",scope:"Bản phân tích quy trình, nguyên mẫu, tiêu chí đánh giá chất lượng và hướng vận hành có giám sát."}
];
export default function Pricing(){
 return <div className="page-shell agency-pricing-page">
  <section className="page-hero"><div className="container">
   <p className="page-kicker"><span className="eyebrow-dot"/> BÁO GIÁ THEO PHẠM VI THỰC TẾ</p>
   <h1>Bảng giá làm website.<br/><em>Rõ ràng từ đầu.</em></h1>
   <div className="page-hero-lede"><p>Chọn theo số trang, nhu cầu và ngân sách. Athena xác nhận tổng chi phí, thời gian và nội dung bàn giao trước khi bắt đầu.</p><Link href="/start" className="pill-link pill-dark">Nhận tư vấn báo giá <Icon name="arrow-right" size={18}/></Link></div>
  </div></section>
  <section className="page-section" aria-labelledby="website-packages"><div className="container">
   <p className="page-kicker">GÓI WEBSITE / GIÁ THAM KHẢO</p>
   <h2 id="website-packages" className="agency-faq-title">Chọn phạm vi phù hợp.</h2>
   <WebsitePackageCards/>
  </div></section>
  <section className="page-section athena-price-details"><div className="container"><h2 className="agency-faq-title">Chi phí ngoài thiết kế</h2><div className="athena-cost-list"><div><strong>Tên miền</strong><p>Phí mua và gia hạn theo đuôi tên miền bạn chọn.</p></div><div><strong>Hosting</strong><p>Phí máy chủ tùy dung lượng và lượt truy cập; có thể dùng gói miễn phí nếu phù hợp.</p></div><div><strong>Chỉnh sửa và bảo trì</strong><p>Số vòng chỉnh sửa, quyền sở hữu, thông tin bàn giao và thời hạn hỗ trợ được ghi trong báo giá.</p></div></div><p className="athena-sales-note">Không có khoản phí ngoài báo giá được tự động thu. Tổng chi phí năm đầu và chi phí gia hạn sẽ được xác nhận riêng.</p></div></section>
  <section className="page-section"><div className="container">
   <p className="section-index"><span className="index-circle">01</span> NHỮNG YẾU TỐ CẦN BIẾT</p>
   <h2 className="agency-faq-title">Mỗi bài toán cần<br/><span>một phạm vi riêng.</span></h2>
   <div className="agency-price-grid">{groups.map((g,i)=><article key={g.name} className="agency-price-card">
    <span>{String(i+1).padStart(2,"0")} / DỊCH VỤ</span><h3>{g.name}</h3>
    <strong>Thông tin cần khảo sát</strong><p>{g.need}</p>
    <strong>Đầu ra cần được làm rõ</strong><p>{g.scope}</p>
   </article>)}</div>
  </div></section>
  <section className="page-section agency-section-muted"><div className="container">
   <p className="section-index"><span className="index-circle">02</span> MỘT BẢN ĐỀ XUẤT NÊN GỒM</p>
   <div className="agency-pricing-inclusions">{["Mục tiêu và phạm vi công việc","Danh sách màn hình/tính năng/hạng mục","Mốc thời gian và đầu mối xác nhận","Cách kiểm thử, nghiệm thu, bàn giao","Số vòng chỉnh sửa và điều kiện thay đổi phạm vi","Chi phí dịch vụ, chi phí bên thứ ba và điều khoản hỗ trợ"].map((item,i)=><div key={item}><span>{String(i+1).padStart(2,"0")}</span><p>{item}</p><Icon name="check" size={19}/></div>)}</div>
   <p className="agency-pricing-caveat">Tên miền, hosting, dịch vụ email, API và các phần mềm thứ ba không mặc nhiên được bao gồm trong báo giá. Mỗi khoản phát sinh phải được thể hiện rõ trước khi bạn đồng ý.</p>
  </div></section>
  <section className="agency-final-cta"><div className="container"><p>KHÔNG CẦN TÀI LIỆU PHỨC TẠP</p><h2>Chỉ cần nói rõ<br/>điều bạn muốn giải quyết.</h2><Link href="/contact">Gửi tình trạng và mục tiêu <Icon name="arrow-right" size={18}/></Link></div></section>
 </div>;
}
