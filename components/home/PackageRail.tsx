import type {ReactNode} from "react";
export function PackageRail({children,label,service=false}:{children:ReactNode;label:string;service?:boolean}){
 return <div className="athena-package-rail">
  <div className="athena-package-swipe-hint"><span>Vuốt để xem gói</span></div>
  <div className={"athena-sales-packages"+(service?" athena-service-price-grid":"")} role="region" aria-label={label} tabIndex={0}>{children}</div>
 </div>;
}
