import Link from "next/link";
import {getPackageTier} from "@/lib/package-tiers";
import {openingOfferNote,careOpeningNote,aiOpeningNote} from "@/lib/package-merchandising";
import {PackageRail} from "./PackageRail";
import {PackageFeatures} from "./PackageFeatures";
import {PackagePrice,PackageMerit,PackageTime,OpeningOfferBanner} from "./PackageValue";
import {maintenancePackages,aiPackages,careNote,aiNote,aiMonthlyPlans,aiMonthlyNote} from "@/lib/service-packages";
export function ServicePackageCards({service}:{service:"website-care"|"ai-integration"}){
 const care=service==="website-care";const packages=care?maintenancePackages:aiPackages;
 return <section className="page-section athena-service-pricing" id={service==="website-care"?"maintenance-pricing":"ai-pricing"}><div className="container">
 <h2 className="agency-faq-title">{care?"Bảng giá bảo trì website":"Bảng giá thiết kế & tích hợp AI (một lần)"}</h2>
 {!care&&<p className="pricing-section-caption">Thanh toán một lần · Thiết kế, cài đặt, kiểm thử.</p>}
 <PackageRail service label={care?"Các gói bảo trì website":"Các gói tích hợp AI"}>{packages.map(p=><article key={p.id} className="athena-sales-package package-opening-card" data-package-tier={getPackageTier(p.id)}><OpeningOfferBanner id={p.id} price={p.price}/>
 <div className="package-name-row"><span className="athena-package-name">{p.name}</span></div><h3>{care?"Bảo trì website":"Tích hợp AI"}</h3><PackageMerit id={p.id}/><PackagePrice id={p.id} price={p.price} compact/><PackageTime time={care?"Theo chu kỳ tháng":"Tiến độ sau khảo sát"}/><p className="package-card-pay">{care?"Thanh toán sau kỳ dịch vụ":"0đ đặt cọc · Trả sau bàn giao"}</p><Link className="dna-button dna-button-secondary package-card-cta" href={"/pricing/"+p.id}>Chọn gói {p.name}<span aria-hidden="true">→</span></Link><PackageFeatures id={p.id} features={p.features}/>
 </article>)}</PackageRail><details className="pricing-terms"><summary>Điều kiện dịch vụ và ưu đãi <span aria-hidden="true">+</span></summary><p className="athena-sales-note">{care?"Thanh toán sau khi hoàn thành kỳ dịch vụ.":"Không đặt cọc phí triển khai. Thanh toán sau nghiệm thu và bàn giao."} {care?careNote:aiNote}</p><p className="athena-sales-note">{openingOfferNote} {care?careOpeningNote:aiOpeningNote}</p>
 <p className="athena-sales-note">{care?"Athena cần quyền cộng tác phù hợp, sao lưu và kiểm thử trước khi cập nhật website chính.":"Có thể tích hợp qua ứng dụng, plugin, mã nhúng hoặc API với quyền truy cập được khách hàng cấp."}</p></details>
 {!care&&<div id="ai-monthly-pricing" className="athena-price-details pricing-ai-monthly"><h2 className="agency-faq-title">Bảng giá vận hành AI hằng tháng</h2><div className="pricing-free-ai"><span><b>Business</b> Miễn phí 3 tháng</span><span><b>Signature</b> Miễn phí 6 tháng</span></div><div className="pricing-monthly-grid">{aiMonthlyPlans.map(plan=><div key={plan.name}><div className="monthly-plan-top"><strong>{plan.name}</strong><h3>{plan.price.replace("/tháng","")}<small>/tháng</small></h3></div><p>{plan.description}</p><span className="monthly-api-budget">API bao gồm {plan.budget}/tháng</span></div>)}</div><details className="pricing-terms"><summary>Hạn mức và chi phí phát sinh <span aria-hidden="true">+</span></summary><p className="athena-sales-note">{aiMonthlyNote}</p></details><Link className="dna-button dna-button-secondary" href="/start">Tư vấn gói vận hành AI</Link></div>}
 </div></section>;
}
