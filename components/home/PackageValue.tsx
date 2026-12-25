"use client";
import {MotionNumber} from "@/components/experience/MotionNumber";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
import {localizedPackagePromotion,localizedPackageAmount,packageMerits} from "@/lib/package-merchandising";
export function PackageCheck(){return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m3 8 3 3 7-7"/></svg>}
export function PackageMerit({id}:{id:string}){return <div className="package-merit"><PackageCheck/>{packageMerits[id]}</div>}
export function PackageTime({time}:{time:string}){return <div className="package-time-line"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="9" cy="9" r="7"/><path d="M9 4.5V9l3 2"/></svg>{time}</div>}
export function OpeningOfferBanner({id,price}:{id:string;price:string}){
 const {language}=useAnesliaLanguage();
 const promotion=localizedPackagePromotion(id,price,language);
 if(!promotion)return null;
 return <div className="package-opening-banner"><span>Ưu đãi khai trương</span><span aria-label={"Giảm "+promotion.percent+" phần trăm"}>−{promotion.percent}%</span></div>;
}
export function PackageOffer({id,price}:{id:string;price:string}){
 const {language}=useAnesliaLanguage();
 const promotion=localizedPackagePromotion(id,price,language);
 if(!promotion)return null;
 return <div className="package-offer-reference"><span className="package-reference-label">{promotion.monthly?"Giá tiêu chuẩn từ kỳ tiếp theo":"Giá tiêu chuẩn sau ưu đãi"}</span><div className="package-reference-row"><del className="package-price-original">{promotion.standardPrice}</del><span className="package-discount">−{promotion.percent}%</span></div></div>;
}
export function PackagePrice({id,price,compact=false}:{id:string;price:string;compact?:boolean}){
 const {language}=useAnesliaLanguage();
 const from=price.startsWith("Từ "),monthly=price.endsWith("/tháng"),promotion=localizedPackagePromotion(id,price,language);
 const amount=localizedPackageAmount(id,price.replace(/^Từ /,"").replace(/\/tháng$/,""),language);
 if(compact)return <div className="package-price-block package-price-compact"><strong className="package-price-amount">{from&&<span className="package-price-prefix">Từ </span>}<MotionNumber value={amount}/>{monthly&&<span className="package-price-unit">/tháng</span>}</strong>{promotion&&<><div className="package-compact-reference"><span>{promotion.monthly?"Từ kỳ sau":"Giá sau ưu đãi"}</span><del>{promotion.standardPrice}</del></div><span className="package-savings">Tiết kiệm {promotion.savings}{monthly?" kỳ đầu":from?" ở mức khởi điểm":""}</span></>}</div>;
 return <div className="package-price-block">
  <span className="package-price-caption">{promotion?(monthly?"Ưu đãi kỳ đầu":from?"Giá ưu đãi từ":"Giá ưu đãi khai trương"):from?"Phí triển khai từ":monthly?"Phí bảo trì":"Phí triển khai"}</span>
  {promotion&&<PackageOffer id={id} price={price}/>}
  <strong className="package-price-amount"><MotionNumber value={amount}/>{monthly&&<span className="package-price-unit">/tháng</span>}</strong>
  {promotion&&<span className="package-savings">Tiết kiệm {promotion.savings}{monthly?" kỳ đầu":from?" ở mức giá khởi điểm":""}</span>}
 </div>;
}

export function PackagePremiumMark(){return <span className="package-premium-mark"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7 5 4 4-7 4 7 5-4-2 12H5L3 7Z"/><path d="M6 16h12"/></svg>Premium</span>}
