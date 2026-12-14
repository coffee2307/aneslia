export const packageMerits:Record<string,string>={"starter":"Khởi đầu với 1–3 trang","essential":"Mở rộng đến 5 trang","business":"Bảo mật & trải nghiệm 3D","signature":"Tặng 3 tháng vận hành AI","care-basic":"1 giờ hỗ trợ mỗi tháng","care-plus":"2 giờ hỗ trợ mỗi tháng","care-pro":"4 giờ hỗ trợ mỗi tháng","ai-widget":"Chatbot hỏi đáp cơ bản","ai-knowledge":"Chatbot có kho kiến thức","ai-custom":"Trợ lý AI theo quy trình"};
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
export const openingOfferNote="Ưu đãi khai trương áp dụng theo phạm vi tương ứng với giá công bố; giá tiêu chuẩn là mức áp dụng sau ưu đãi, không phải giá bán trước đây. Gói bảo trì ưu đãi kỳ đầu, các kỳ tiếp theo theo giá tiêu chuẩn đã thống nhất. Gói AI có giá từ; mức cuối cùng và ưu đãi được xác nhận trong báo giá. Không tự động thu tiền.";
