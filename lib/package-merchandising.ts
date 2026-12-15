export const packageMerits:Record<string,string>={"starter":"Khởi đầu với 1–3 trang","essential":"Mở rộng đến 5 trang","business":"Tặng 3 tháng vận hành AI","signature":"Tặng 6 tháng vận hành AI","care-basic":"Kiểm tra & sửa lỗi cơ bản","care-plus":"Kiểm thử & nâng cấp mở rộng","care-pro":"Bảo mật & nâng cấp chuyên sâu","ai-widget":"Chatbot hỏi đáp cơ bản","ai-knowledge":"Chatbot có kho kiến thức","ai-custom":"Trợ lý AI theo quy trình"};
/** Owner-authorized opening rates, compared with the future standard rates
 * for identical scope. These are not historical selling prices. */
type Promotion={standardPrice:number;offerPrice:number};
const approvedPromotions:Record<string,Promotion>={
 starter:{standardPrice:1400000,offerPrice:990000},
 essential:{standardPrice:4200000,offerPrice:2990000},
 business:{standardPrice:8500000,offerPrice:5990000},
 signature:{standardPrice:17000000,offerPrice:11990000},
 "care-basic":{standardPrice:390000,offerPrice:290000},
 "care-plus":{standardPrice:790000,offerPrice:590000},
 "care-pro":{standardPrice:1390000,offerPrice:990000},
 "ai-widget":{standardPrice:2100000,offerPrice:1490000},
 "ai-knowledge":{standardPrice:4900000,offerPrice:3490000},
 "ai-custom":{standardPrice:9900000,offerPrice:6990000}
};
export function getPackagePromotion(id:string,price:string){
 const offer=approvedPromotions[id];
 if(!offer)return null;
 const current=Number(price.replace(/[^0-9]/g,""));
 if(!Number.isFinite(current)||current!==offer.offerPrice||current<=0||offer.standardPrice<=current)return null;
 const savings=offer.standardPrice-current;
 const monthly=price.endsWith("/tháng"),from=price.startsWith("Từ ");
 const money=(n:number)=>n.toLocaleString("vi-VN")+"đ";
 return {standardPrice:(from?"Từ ":"")+money(offer.standardPrice)+(monthly?"/tháng":""),percent:(savings/offer.standardPrice*100).toLocaleString("vi-VN",{minimumFractionDigits:1,maximumFractionDigits:1}),savings:money(savings),monthly,from,standardAmount:offer.standardPrice,offerAmount:current};
}
export const openingOfferNote="Giá gạch ngang là giá tiêu chuẩn sau khai trương, không phải giá đã bán trước đây. Ưu đãi theo phạm vi từng gói; chốt báo giá trước khi làm. Không tự động thu tiền.";
export const careOpeningNote="Ưu đãi khai trương áp dụng cho một đợt bảo trì và nâng cấp theo phạm vi đã chốt.";
export const aiOpeningNote="Giá AI là mức khởi điểm; giá cuối cùng và ưu đãi theo báo giá.";

/** USD Starter offer is an explicitly selected commercial price, not a spot FX conversion.
 * Other services remain quoted in VND until their international rates are approved. */
export const starterUsdOffer={price:"$38.99",standardPrice:"$54.99",percent:"29.1",savings:"$16.00"} as const;
export function localizedPackageAmount(id:string,price:string,language:"vi"|"en"){
 if(language==="vi")return price;
 if(id==="starter"&&price==="990.000đ")return starterUsdOffer.price;
 return price.replace(/([0-9.]+)đ/g,(_,n:string)=>"VND "+n.replace(/\./g,",")).replace(/^Từ /,"From ").replace(/\/tháng$/,"/month");
}
export function localizedPackagePromotion(id:string,price:string,language:"vi"|"en"){
 const raw=getPackagePromotion(id,price);
 if(!raw||language==="vi")return raw;
 if(id==="starter")return {...raw,standardPrice:starterUsdOffer.standardPrice,percent:starterUsdOffer.percent,savings:starterUsdOffer.savings};
 return {...raw,standardPrice:localizedPackageAmount(id,raw.standardPrice,language),percent:raw.percent.replace(",","."),savings:localizedPackageAmount(id,raw.savings,language)};
}
