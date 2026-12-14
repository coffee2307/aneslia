import Link from "next/link";
import {PackageRail} from "./PackageRail";
import {maintenancePackages,aiPackages,careNote,aiNote} from "@/lib/service-packages";
export function ServicePackageCards({service}:{service:"website-care"|"ai-integration"}){
 const care=service==="website-care";const packages=care?maintenancePackages:aiPackages;
 return <section className="page-section athena-service-pricing" id={service==="website-care"?"maintenance-pricing":"ai-pricing"}><div className="container">
 <h2 className="agency-faq-title">{care?"Bảng giá bảo trì website":"Bảng giá tích hợp AI"}</h2>
 <PackageRail service label={care?"Các gói bảo trì website":"Các gói tích hợp AI"}>{packages.map(p=><article key={p.id} className="athena-sales-package">
 <h3>{p.name}</h3><strong>{p.price}</strong><ul className="athena-package-features">{p.features.map(f=><li key={f}>{f}</li>)}</ul>
 <Link className="dna-button dna-button-secondary" href={"/pricing/"+p.id}>Chọn gói {p.name}</Link>
 </article>)}</PackageRail><p className="athena-sales-note">{care?"Thanh toán sau khi hoàn thành kỳ dịch vụ.":"Không đặt cọc phí triển khai. Thanh toán sau nghiệm thu và bàn giao."} {care?careNote:aiNote}</p>
 <p className="athena-sales-note">{care?"Athena cần quyền cộng tác phù hợp, sao lưu và kiểm thử trước khi cập nhật website chính.":"Có thể tích hợp qua ứng dụng, plugin, mã nhúng hoặc API với quyền truy cập được khách hàng cấp."}</p>
 </div></section>;
}
