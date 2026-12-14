import {getPackagePromotion,packageMerits} from "@/lib/package-merchandising";
export function PackageCheck(){return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m3 8 3 3 7-7"/></svg>}
export function PackageMerit({id}:{id:string}){return <div className="package-merit"><PackageCheck/>{packageMerits[id]}</div>}
export function PackageTime({time}:{time:string}){return <div className="package-time-line"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="9" cy="9" r="7"/><path d="M9 4.5V9l3 2"/></svg>{time}</div>}
export function PackagePrice({id,price}:{id:string;price:string}){
 const from=price.startsWith("Từ "),monthly=price.endsWith("/tháng"),promotion=getPackagePromotion(id,price);
 const amount=price.replace(/^Từ /,"").replace(/\/tháng$/,"");
 return <div className="package-price-block">
  <span className="package-price-caption">{from?"Phí triển khai từ":monthly?"Phí bảo trì":"Phí triển khai"}</span>
  {promotion&&<div><del className="package-price-original">{promotion.previousPrice}</del> <span className="package-discount">Giảm {promotion.percent}%</span></div>}
  <strong className="package-price-amount">{amount}{monthly&&<span className="package-price-unit">/tháng</span>}</strong>
  {promotion&&<small>Tiết kiệm {promotion.savings}</small>}
 </div>;
}
