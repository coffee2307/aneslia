import Link from "next/link";
import {createMetadata} from "@/lib/metadata";
export const metadata=createMetadata("Về Athena","Athena Studio thiết kế website, nâng cấp hệ thống và tích hợp AI theo nhu cầu thực tế.","/about");
const services=[
 {n:"01",title:"Thiết kế & lập trình website",text:"Website giới thiệu, bán hàng và landing page theo nhận diện thương hiệu, tối ưu trên máy tính và điện thoại.",href:"/services/web-development"},
 {n:"02",title:"Bảo trì & phát triển",text:"Kiểm tra, sửa lỗi, cải thiện hiệu năng và bổ sung tính năng theo phạm vi thống nhất.",href:"/services/website-care"},
 {n:"03",title:"Ứng dụng AI",text:"Tích hợp trợ lý tư vấn, tự động hóa công việc và kết nối dữ liệu với chi phí vận hành minh bạch.",href:"/services/ai-integration"}
];
const values=[["Thiết kế có mục đích","Nội dung rõ ràng, trải nghiệm dễ sử dụng và bản sắc riêng."],["Phạm vi minh bạch","Thống nhất tính năng, chi phí, tiến độ và quyền bàn giao."],["Vận hành bền vững","Chú trọng hiệu năng, bảo mật và khả năng phát triển sau bàn giao."]];
export default function StudioPage(){return <div className="about-v22">
 <section className="about-v22-hero"><div className="container about-v22-hero-grid"><div><span className="about-v22-kicker">ATHENA STUDIO / ABOUT</span><h1>Thiết kế có bản sắc.<br/><em>Công nghệ có mục đích.</em></h1><p>Athena Studio là studio thiết kế và công nghệ độc lập, tập trung vào sản phẩm số dễ sử dụng và có thể phát triển lâu dài.</p><Link className="dna-button dna-button-primary" href="/contact">Trao đổi với Athena →</Link></div><div className="about-v22-mark"><img src="/branding/logo-symbol-black.svg" alt="Athena Studio"/><span>DESIGN · ENGINEERING · AI</span></div></div></section>
 <section className="about-v22-section container"><div className="about-v22-heading"><h2>Chúng tôi làm gì?</h2><p>Ba nhóm giải pháp, một mục tiêu: tạo ra giá trị thực tế cho doanh nghiệp.</p></div><div className="about-v22-services">{services.map(s=><article className="about-v22-service" key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><Link href={s.href}>Tìm hiểu dịch vụ →</Link></article>)}</div></section>
 <section className="about-v22-vision"><div className="container about-v22-vision-grid"><div><span className="about-v22-kicker">OUR DIRECTION</span><h2>Chúng tôi hướng tới điều gì?</h2></div><div><p>Athena hướng tới việc giúp doanh nghiệp tiếp cận công nghệ dễ dàng hơn, với giải pháp vừa đủ cho hiện tại và linh hoạt để mở rộng trong tương lai.</p><p>Chúng tôi nghiên cứu cách kết hợp thiết kế, lập trình và AI để giảm công việc lặp lại, cải thiện trải nghiệm khách hàng và khả năng vận hành.</p></div></div></section>
 <section className="about-v22-section container"><div className="about-v22-heading"><h2>Giá trị chúng tôi theo đuổi</h2></div><div className="about-v22-values">{values.map(([title,description])=><article key={title} className="about-v22-value"><h3>{title}</h3><p>{description}</p></article>)}</div></section>
 <section className="about-v22-end"><div className="container"><h2>Bắt đầu từ nhu cầu của bạn.</h2><Link className="dna-button" href="/contact">Liên hệ Athena →</Link></div></section>
 </div>}
