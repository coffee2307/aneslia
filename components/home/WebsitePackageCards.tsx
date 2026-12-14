import Link from "next/link";
import {websitePackages,websitePricingNote} from "@/lib/website-packages";

export function WebsitePackageCards(){
 return <><div className="athena-sales-packages">{websitePackages.map(p=><article key={p.id} className="athena-sales-package">
  <span className="athena-package-name">{p.name}</span><h3>{p.label}</h3><strong>{p.price}</strong><p>{p.scope}</p><small>{p.time}</small>
  <Link href={"/start?package="+p.id} className="athena-package-link" aria-label={"Chọn gói "+p.name}>Chọn gói <span aria-hidden="true">→</span></Link>
 </article>)}</div><p className="athena-sales-note">{websitePricingNote}</p></>;
}
