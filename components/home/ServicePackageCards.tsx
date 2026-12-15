import Link from "next/link";
import {getPackageTier} from "@/lib/package-tiers";
import {openingOfferNote,careOpeningNote,aiOpeningNote} from "@/lib/package-merchandising";
import {PackageRail} from "./PackageRail";
import {WebsiteAddons} from "./WebsiteAddons";
import {PackageFeatures} from "./PackageFeatures";
import {PackagePrice,PackageMerit,PackageTime,OpeningOfferBanner} from "./PackageValue";
import {maintenancePackages,aiPackages,careNote,aiNote,aiMonthlyNote} from "@/lib/service-packages";
export function ServicePackageCards({service}:{service:"website-care"|"ai-integration"}){
 const care=service==="website-care";const packages=care?maintenancePackages:aiPackages;
 return <section className="page-section athena-service-pricing" id={service==="website-care"?"maintenance-pricing":"ai-pricing"}><div className="container">
 <h2 className="agency-faq-title">{care?"Bảo trì & nâng cấp website":"Bảng giá thiết kế & tích hợp AI"}</h2>
 <p className="pricing-section-caption">{care?"Một đợt trọn phạm vi · Không tính giờ, không thuê bao.":"Thanh toán một lần · Thiết kế, cài đặt, kiểm thử."}</p>
 <PackageRail service label={care?"Các gói bảo trì và nâng cấp":"Các gói tích hợp AI"}>{packages.map(p=><article key={p.id} className="athena-sales-package package-opening-card" data-package-tier={getPackageTier(p.id)}><OpeningOfferBanner id={p.id} price={p.price}/>
 <div className="package-name-row"><span className="athena-package-name">{p.name}</span></div><h3>{care?"Bảo trì & nâng cấp":"Tích hợp AI"}</h3><PackageMerit id={p.id}/><PackagePrice id={p.id} price={p.price} compact/><PackageTime time={care?"Theo phạm vi đã chốt":"Tiến độ sau khảo sát"}/><p className="package-card-pay">{care?"Trả sau bàn giao":"0đ đặt cọc · Trả sau bàn giao"}</p><Link className="dna-button dna-button-secondary package-card-cta" href={"/pricing/"+p.id}>Chọn gói {p.name}<span aria-hidden="true">→</span></Link><PackageFeatures id={p.id} features={p.features}/>
 </article>)}</PackageRail><details className="pricing-terms"><summary>Điều kiện dịch vụ và ưu đãi <span aria-hidden="true">+</span></summary><p className="athena-sales-note">{care?"Thanh toán sau nghiệm thu và bàn giao.":"Không đặt cọc phí triển khai. Thanh toán sau nghiệm thu và bàn giao."} {care?careNote:aiNote}</p><p className="athena-sales-note">{openingOfferNote} {care?careOpeningNote:aiOpeningNote}</p>
 <p className="athena-sales-note">{care?"Athena cần quyền cộng tác phù hợp, sao lưu và kiểm thử trước khi cập nhật website chính.":"Có thể tích hợp qua ứng dụng, plugin, mã nhúng hoặc API với quyền truy cập được khách hàng cấp."}</p></details>
 {care?<WebsiteAddons upgrade/>:<div id="ai-monthly-pricing" className="athena-price-details pricing-ai-monthly"><h2 className="agency-faq-title">Vận hành AI theo lượt gọi</h2><p className="athena-sales-note">Phương án vận hành được xác nhận và kiểm thử trước khi kích hoạt cho từng khách hàng.</p><div className="pricing-free-ai"><span><b>Business</b> Miễn phí 3 tháng</span><span><b>Signature</b> Miễn phí 6 tháng</span></div><div className="ai-hosting-options"><article><span className="ai-hosting-kicker">Máy chủ Athena</span><h3>Dùng bao nhiêu, trả bấy nhiêu.</h3><p>Không thuê bao cố định. Cuối tháng đối soát lượt gọi thành công.</p><div className="ai-billing-formula">Số lượt thực tế × Đơn giá / lượt</div><small>Đơn giá và hạn mức chốt trước theo mô hình AI.</small></article><article><span className="ai-hosting-kicker">AI riêng</span><h3>Hạ tầng theo yêu cầu.</h3><p>Máy chủ riêng, mô hình riêng hoặc API của khách hàng.</p><strong>Báo giá riêng</strong><small>Phí triển khai và hạ tầng theo cấu hình.</small></article></div><details className="pricing-terms"><summary>Đối soát, hạn mức và chi phí <span aria-hidden="true">+</span></summary><p className="athena-sales-note">{aiMonthlyNote}</p></details><Link className="dna-button dna-button-secondary" href="/start?service=ai-integration">Tư vấn phương án AI</Link></div>}
 </div></section>;
}
