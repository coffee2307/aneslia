export const websiteAddons=[
 {id:"languages",name:"Đa ngôn ngữ",description:"Chuyển đổi ngôn ngữ và bố trí nội dung dịch.",min:100000,max:300000},
 {id:"theme",name:"Giao diện sáng / tối",description:"Chuyển chế độ màu và lưu lựa chọn.",min:100000,max:300000},
 {id:"social-login",name:"Đăng ký / đăng nhập Google hoặc Facebook",description:"Kết nối đăng nhập xã hội, cấu hình và kiểm thử.",min:300000,max:500000},
 {id:"email",name:"Gửi email tự động",description:"Email xác nhận, thông báo hoặc biểu mẫu liên hệ.",min:100000,max:200000},
 {id:"forms",name:"Biểu mẫu & thu thập thông tin",description:"Biểu mẫu theo nhu cầu, kiểm tra và lưu dữ liệu theo phạm vi.",min:150000,max:350000},
 {id:"analytics",name:"Thống kê truy cập",description:"Kết nối công cụ phân tích và sự kiện cơ bản.",min:100000,max:250000}
] as const;
export const formatAddonPrice=(n:number)=>n.toLocaleString("vi-VN")+"đ";
export const addonRange=(min:number,max:number)=>formatAddonPrice(min)+" – "+formatAddonPrice(max);
export const addonNote="Giá tham khảo cho hạng mục cơ bản, thanh toán một lần. Phạm vi, số ngôn ngữ, tài khoản nhà cung cấp, dịch nội dung, hạ tầng, phí email và dịch vụ bên thứ ba được xác nhận riêng. Hạng mục phức tạp hoặc đã bao gồm trong gói sẽ được điều chỉnh khi báo giá.";
