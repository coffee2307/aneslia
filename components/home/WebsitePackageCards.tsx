import Link from "next/link";
import {getPackageTier} from "@/lib/package-tiers";
import {openingOfferNote} from "@/lib/package-merchandising";
import {PackageRail} from "./PackageRail";
import {PackagePrice,PackageMerit,PackageTime,PackageCheck,OpeningOfferBanner,PackagePremiumMark} from "./PackageValue";
import {websitePackages,websitePricingNote,businessAiNote,signatureAiNote} from "@/lib/website-packages";

export function WebsitePackageCards(){
 return <><PackageRail label="Các gói thiết kế website">{websitePackages.map(p=><article key={p.id} className="athena-sales-package package-opening-card" data-package-tier={getPackageTier(p.id)}><OpeningOfferBanner id={p.id} price={p.price}/>
  <div className="package-name-row"><span className="athena-package-name">{p.name}</span>{p.id==="signature"&&<PackagePremiumMark/>}</div><h3>{p.label}</h3><p className="athena-package-fit">{p.fit}</p><PackageMerit id={p.id}/><PackagePrice id={p.id} price={p.price}/><PackageTime time={p.time}/><p className="package-card-pay">0đ đặt cọc phí dịch vụ · Thanh toán sau bàn giao</p><Link href={"/pricing/"+p.id} className="dna-button dna-button-secondary package-card-cta">Chọn gói {p.name}<span aria-hidden="true">→</span></Link><span className="package-included-heading">Quyền lợi bao gồm</span><ul className="athena-package-features">{p.features.map(f=><li key={f}><PackageCheck/><span>{f}</span></li>)}</ul>{(p.id==="business"||p.id==="signature")&&<p className="athena-ai-terms">{p.id==="business"?businessAiNote:signatureAiNote}</p>}
 </article>)}</PackageRail><p className="athena-sales-note">{websitePricingNote}</p><p className="athena-sales-note">{openingOfferNote}</p></>;
}
