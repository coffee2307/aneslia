export const packageMerits:Record<string,string>={"starter":"Khởi đầu với 1–3 trang","essential":"Mở rộng đến 5 trang","business":"Bảo mật & trải nghiệm 3D","signature":"Tặng 3 tháng vận hành AI","care-basic":"1 giờ hỗ trợ mỗi tháng","care-plus":"2 giờ hỗ trợ mỗi tháng","care-pro":"4 giờ hỗ trợ mỗi tháng","ai-widget":"Chatbot hỏi đáp cơ bản","ai-knowledge":"Chatbot có kho kiến thức","ai-custom":"Trợ lý AI theo quy trình"};
/** No live promotion is configured. Reference prices must be genuine prior
 * prices for the same scope, not numbers back-calculated from a desired discount. */
type Promotion={previousPrice:number;startsAt:string;endsAt:string;verified:boolean};
const approvedPromotions:Record<string,Promotion>={};
export function getPackagePromotion(id:string,price:string,now=Date.now()){
 const offer=approvedPromotions[id];
 if(!offer?.verified||price.startsWith("Từ")||price.includes("/tháng"))return null;
 const current=Number(price.replace(/[^0-9]/g,""));
 if(!Number.isFinite(current)||current<=0||offer.previousPrice<=current||now<Date.parse(offer.startsAt)||now>=Date.parse(offer.endsAt))return null;
 const savings=offer.previousPrice-current;
 return {previousPrice:offer.previousPrice.toLocaleString("vi-VN")+"đ",percent:Math.floor(savings/offer.previousPrice*100),savings:savings.toLocaleString("vi-VN")+"đ",endsAt:offer.endsAt};
}
