import fs from "node:fs";
const path="lib/aneslia-language-en.json",d=JSON.parse(fs.readFileSync(path,"utf8"));
const additions={
"THƯ VIỆN MẪU":"TEMPLATE LIBRARY",
"Mở demo để thử bộ lọc, điều hướng và các tương tác mô phỏng; nội dung, ảnh và chức năng có thể được thay theo dự án.":"Open the demo to try filters, navigation and simulated interactions. Content, images and features can be tailored to your project.",
"Mở demo toàn trang":"Open Full Demo",
"Đây là website demo hoạt động độc lập. Biểu mẫu, đặt lịch và thanh toán chỉ mô phỏng, không gửi dữ liệu hoặc tạo giao dịch thật.":"This is an independent demo website. Forms, bookings and payments are simulated; no real data is sent or transactions created.",
"PHẠM VI MẪU /":"TEMPLATE SCOPE /",
"làm riêng cho bạn.":"tailored to your brand.",
"Mẫu giúp bạn trải nghiệm một hướng triển khai trước khi chốt nội dung, chức năng, tích hợp và tiêu chuẩn bàn giao.":"The demo lets you explore a design approach before finalizing content, features, integrations and delivery standards.",
"NGÂN SÁCH DỰ KIẾN":"ESTIMATED BUDGET",
"HƯỚNG CHẤT LƯỢNG":"QUALITY DIRECTION",
"Phạm vi tham khảo":"Example Scope",
"Điểm nổi bật":"Highlights",
"Hướng thiết kế được phát triển lại bởi Aneslia, có tham khảo mẫu mã nguồn mở ":"The design was rebuilt by Aneslia, drawing on the open-source reference ",
" theo giấy phép MIT.":" under the MIT license.",
"Yêu cầu tùy biến mẫu này":"Request Template Customization",
"Quay lại thư viện":"Back to Library",
"Kích thước bản xem trước":"Preview Viewport Size",
"DEMO WEBSITE TƯƠNG TÁC":"INTERACTIVE DEMO WEBSITE",
"Máy tính":"Desktop","Điện thoại":"Mobile","Mở toàn trang":"Open Full Page",
"Mẫu website":"Website Templates",
"Chọn Gmail hoặc Outlook để mở thư đã điền sẵn nội dung. Bạn có thể chỉnh sửa trước khi gửi.":"Choose Gmail or Outlook to open a prefilled email draft. You can edit it before sending.",
"Đóng lời mời":"Close Invitation",
"ANESLIA STUDIO / CÙNG BẠN LÀM RIÊNG":"ANESLIA STUDIO / CUSTOMIZE YOUR WEBSITE",
"Bạn có thích mẫu này?":"Like This Design?",
"Hãy cho Aneslia biết điều bạn muốn giữ lại. Chúng tôi sẽ tùy biến giao diện theo thương hiệu, nội dung và cách bạn vận hành.":"Tell Aneslia which elements you want to keep. We'll tailor the design to your brand, content and workflow.",
"Tiếp tục xem demo":"Continue Exploring Demo",
"Đăng nhập tài khoản":"Sign In to Your Account",
"Đăng ký tài khoản":"Create an Account",
"Khôi phục mật khẩu":"Password Recovery",
"Yêu cầu tư vấn — Aneslia Studio":"Consultation Request — Aneslia Studio",
"Đăng nhập tài khoản — Aneslia Studio":"Sign In — Aneslia Studio",
"Đăng ký tài khoản — Aneslia Studio":"Sign Up — Aneslia Studio",
"Khôi phục mật khẩu — Aneslia Studio":"Password Recovery — Aneslia Studio"
};
Object.assign(d,additions);
fs.writeFileSync(path,JSON.stringify(d,null,2)+"\n");
const demoPath="data/template-locales.json",locales=JSON.parse(fs.readFileSync(demoPath,"utf8"));
for(const k of ["Đóng lời mời","ANESLIA STUDIO / CÙNG BẠN LÀM RIÊNG","Bạn có thích mẫu này?","Hãy cho Aneslia biết điều bạn muốn giữ lại. Chúng tôi sẽ tùy biến giao diện theo thương hiệu, nội dung và cách bạn vận hành.","Tiếp tục xem demo"])locales.en[k]=additions[k];
fs.writeFileSync(demoPath,JSON.stringify(locales,null,2)+"\n");
console.log("ADDITIONAL_TEMPLATE_DETAIL_I18N",Object.keys(additions).length);