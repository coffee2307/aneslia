import Link from "next/link";
import {websiteAddons,addonRange} from "@/lib/website-addons";
import {LaunchIntake} from "@/components/forms/LaunchIntake";
import {maintenancePackages,aiPackages,aiNote} from "@/lib/service-packages";
import {websitePackages,businessAiNote,signatureAiNote} from "@/lib/website-packages";
import {Icon} from "@/components/ui/Icon";
import {createMetadata} from "@/lib/metadata";
export const metadata=createMetadata("Bắt đầu dự án","Chọn hướng dịch vụ, mô tả nhu cầu và chuẩn bị email tư vấn với Aneslia Studio. Không cần tạo tài khoản hoặc gửi dữ liệu lên máy chủ.","/start");
export default async function StartProjectPage({searchParams}:{searchParams:Promise<{package?:string;service?:string;addons?:string}>}){
 const params=await searchParams;
 const website=websitePackages.find(p=>p.id===params.package);
 const care=maintenancePackages.find(p=>p.id===params.package);
 const ai=aiPackages.find(p=>p.id===params.package);
 const selected=website||care||ai;
 const addonIds=typeof params.addons==="string"?params.addons.split(","):[];
 const addons=websiteAddons.filter(a=>addonIds.includes(a.id));
 const addonSummary=addons.map(a=>a.name+" ("+addonRange(a.min,a.max)+")").join("; ");
 const initialService=params.service==="website-care"||params.service==="ai-integration"||params.service==="web-development"?params.service:undefined;
 return <div className="page-shell launch-page">
  <section className="launch-hero"><div className="container launch-hero-grid">
   <div><h1>Cho chúng tôi biết<br/><em>điều bạn cần.</em></h1><p>Không cần bản mô tả kỹ thuật. Chỉ cần ba bước để xác định lĩnh vực, phạm vi và chuẩn bị một email tư vấn rõ ràng.</p></div>
   <div className="launch-hero-side"><strong>3 bước</strong><p>Trước khi báo giá, Aneslia sẽ khảo sát công việc và làm rõ những điều có thể bàn giao. Đây không phải đơn đặt hàng.</p></div>
  </div></section>
  <section className="launch-workspace"><div className="container launch-workspace-grid">
   <LaunchIntake key={(selected?.id||initialService||"default")+addonIds.join(",")} initialService={initialService} addonSummary={addonSummary} initialPackage={selected?{id:selected.id,name:selected.name,price:selected.price,scope:selected.scope,service:care?"website-care":ai?"ai-integration":"web-development",aiNote:selected.id==="business"?businessAiNote:selected.id==="signature"?signatureAiNote:ai?aiNote:undefined}:undefined}/>
   <aside className="launch-aside">
    <div className="launch-aside-sticky"><span className="launch-aside-kicker">TRƯỚC KHI BẮT ĐẦU</span><h2>Minh bạch từ đầu.</h2>
     <div className="launch-assurance"><span>01</span><div><h3>Khảo sát trước khi báo giá</h3><p>Không cam kết thời hạn hoặc kết quả khi chưa thống nhất phạm vi.</p></div></div>
     <div className="launch-assurance"><span>02</span><div><h3>Không bắt buộc tạo tài khoản</h3><p>Gửi yêu cầu qua ứng dụng email của bạn, không cần mở hệ thống thành viên.</p></div></div>
     <div className="launch-assurance"><span>03</span><div><h3>Không thu tiền tự động</h3><p>Không đặt cọc phí dịch vụ Aneslia. Thanh toán sau nghiệm thu và bàn giao hoặc sau kỳ dịch vụ định kỳ.</p></div></div>
     <p className="launch-aside-help">Bạn muốn liên hệ trực tiếp? <Link href="/contact">Xem thông tin liên hệ <Icon name="arrow-right" size={15}/></Link></p>
    </div>
   </aside>
  </div></section>
 </div>;
}
