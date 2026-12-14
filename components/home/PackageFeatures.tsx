import {PackageCheck} from "./PackageValue";
const priority:Record<string,readonly string[]>={
 starter:["1–3 trang theo yêu cầu","Thiết kế riêng theo thương hiệu","Tối ưu desktop và mobile"],
 essential:["1–5 trang theo yêu cầu","Thiết lập SEO cơ bản","Hướng dẫn cập nhật nội dung"],
 business:["Bảo mật nâng cao theo phạm vi","Hiệu ứng tương tác nâng cao","Tùy chọn tích hợp mô hình 3D","Tích hợp chatbot AI cơ bản"],
 signature:["Thiết kế và tích hợp mô hình 3D theo nhu cầu","Tích hợp chatbot AI","Chatbot sử dụng dữ liệu được duyệt"],
 "care-basic":["Kiểm tra giao diện desktop và mobile","Sửa lỗi nhỏ và cập nhật nội dung đã chốt","Báo cáo và kiểm thử sau cập nhật"],
 "care-plus":["Toàn bộ phạm vi Care Basic","Nâng cấp giao diện hoặc chức năng đã chốt","Kiểm thử chức năng trên thiết bị mục tiêu"],
 "care-pro":["Toàn bộ phạm vi Care Plus","Rà soát bảo mật và quyền truy cập","Nâng cấp chức năng nâng cao đã chốt","Kiểm thử hồi quy các luồng quan trọng"],
 "ai-widget":["Tùy chỉnh giao diện theo thương hiệu","Thiết lập câu hỏi thường gặp","Tích hợp chatbot AI"],
 "ai-knowledge":["Kho kiến thức doanh nghiệp","Tra cứu tài liệu được duyệt","Chuyển tiếp nhân viên khi cần"],
 "ai-custom":["Thiết kế trợ lý AI theo yêu cầu","Kết nối API theo phạm vi","Tích hợp quy trình được cấp quyền"]
};
export function PackageFeatures({id,features}:{id:string;features:readonly string[]}){
 const selected=(priority[id]||[]).filter(f=>features.includes(f));const highlights=(selected.length>=3?selected:features.slice(0,3)).slice(0,4);const rest=features.filter(f=>!highlights.includes(f));
 return <div className="package-feature-summary"><span className="package-included-heading">Quyền lợi nổi bật</span><ul className="athena-package-features">{highlights.map(f=><li key={f}><PackageCheck/><span>{f}</span></li>)}</ul>{rest.length>0&&<details className="package-more-features"><summary><span>Xem thêm {rest.length} quyền lợi</span><span aria-hidden="true" className="disclosure-plus">+</span></summary><ul className="athena-package-features">{rest.map(f=><li key={f}><PackageCheck/><span>{f}</span></li>)}</ul></details>}</div>
}
