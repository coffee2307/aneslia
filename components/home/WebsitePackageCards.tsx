import Link from "next/link";
import {websitePackages,websitePricingNote} from "@/lib/website-packages";

export function WebsitePackageCards(){
 return <><div className="athena-sales-packages">{websitePackages.map(p=><article key={p.id} className="athena-sales-package">
  <p className="athena-package-fit">{p.fit}</p><h3>{p.label}</h3><span className="athena-package-name">{p.name}</span><strong>{p.price}</strong><p>{p.scope}</p><small>{p.time}</small>
  <Link href={"/start?package="+p.id} className="dna-button dna-button-secondary">Chọn gói {p.name}</Link>
 </article>)}</div><p className="athena-sales-note">{websitePricingNote}</p></>;
}
