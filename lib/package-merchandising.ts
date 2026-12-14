export const packageMerits:Record<string,string>={"starter":"Khởi đầu với 1–3 trang","essential":"Mở rộng đến 5 trang","business":"Bảo mật & trải nghiệm 3D","signature":"Tặng 3 tháng vận hành AI","care-basic":"1 giờ hỗ trợ mỗi tháng","care-plus":"2 giờ hỗ trợ mỗi tháng","care-pro":"4 giờ hỗ trợ mỗi tháng","ai-widget":"Chatbot hỏi đáp cơ bản","ai-knowledge":"Chatbot có kho kiến thức","ai-custom":"Trợ lý AI theo quy trình"};
/** Launch offer: the owner sets the future standard price for the same scope.
 * Do not describe this as a historical selling price. No artificial deadline. */
type Promotion={standardPrice:number;offerPrice:number};
const approvedPromotions:Record<string,Promotion>={starter:{standardPrice:1300000,offerPrice:990000}};
export function getPackagePromotion(id:string,price:string){
 const offer=approvedPromotions[id];
 if(!offer||price.startsWith("Từ")||price.includes("/tháng"))return null;
 const current=Number(price.replace(/[^0-9]/g,""));
 if(!Number.isFinite(current)||current!==offer.offerPrice||current<=0||offer.standardPrice<=current)return null;
 const savings=offer.standardPrice-current;
 return {standardPrice:offer.standardPrice.toLocaleString("vi-VN")+"đ",percent:(savings/offer.standardPrice*100).toLocaleString("vi-VN",{minimumFractionDigits:2,maximumFractionDigits:2}),savings:savings.toLocaleString("vi-VN")+"đ"};
}
