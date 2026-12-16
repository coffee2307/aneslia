import Link from "next/link";
import {getPackageTier} from "@/lib/package-tiers";
import {openingOfferNote} from "@/lib/package-merchandising";
import {PackageRail} from "./PackageRail";
import {PackageFeatures} from "./PackageFeatures";
import {PackagePrice,PackageMerit,PackageTime,OpeningOfferBanner,PackagePremiumMark} from "./PackageValue";
import {websitePackages,websitePricingNote,businessAiNote,signatureAiNote} from "@/lib/website-packages";

export function WebsitePackageCards(){
 return <><PackageRail label="Các gói thiết kế website">{websitePackages.map(p=><article key={p.id} className="athena-sales-package package-opening-card" data-package-tier={getPackageTier(p.id)}><OpeningOfferBanner id={p.id} price={p.price}/>
  <div className="package-name-row"><span className="athena-package-name">{p.name}</span>{p.id==="signature"&&<PackagePremiumMark/>}</div><h3>{p.label}</h3><p className="athena-package-fit">{p.fit}</p><PackageMerit id={p.id}/><PackagePrice id={p.id} price={p.price} compact/><PackageTime time={p.time}/><p className="package-card-pay">0đ đặt cọc · Trả sau bàn giao</p><Link href={"/pricing/"+p.id} className="dna-button dna-button-secondary package-card-cta">Chọn gói {p.name}<span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link><PackageFeatures id={p.id} features={p.features}/>{(p.id==="business"||p.id==="signature")&&<details className="package-ai-disclosure"><summary>Phí AI sau ưu đãi <span>Theo lượt gọi</span></summary><p className="athena-ai-terms">{p.id==="business"?businessAiNote:signatureAiNote}</p></details>}
 </article>)}</PackageRail><details className="pricing-terms"><summary>Điều kiện giá và ưu đãi <span aria-hidden="true">+</span></summary><p className="athena-sales-note">{websitePricingNote}</p><p className="athena-sales-note">{openingOfferNote}</p></details></>;
}
