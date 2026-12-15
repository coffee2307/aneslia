"use client";

export const products=[
{name:"Dây dắt Everyday",en:"Everyday walk set",kind:"Chó",category:"dog",price:189000,description:"Dây dắt mềm mại cho những buổi đi dạo cùng bé, thiết kế nhẹ và dễ cầm.",enDesc:"A soft everyday leash for little adventures together.",variants:["S","M","L"],material:"Dây dệt, khóa kim loại",care:"Lau sạch bằng khăn ẩm, phơi khô tự nhiên.",color:"#e8a0b7",bg:"#f9e7ee"},
{name:"Nhà mèo Cozy",en:"Cozy cat house",kind:"Mèo",category:"cat",price:249000,description:"Một góc nghỉ riêng tư, ấm áp với đệm mềm có thể tháo rời.",enDesc:"A soft, quiet retreat with a removable cushion.",variants:["Kem","Hồng","Nâu"],material:"Vải mềm và đệm bông",care:"Tháo đệm để giặt nhẹ; để khô hoàn toàn.",color:"#e4b2a6",bg:"#f8e9df"},
{name:"Bóng chơi Bouncy",en:"Bouncy play ball",kind:"Vui chơi",category:"play",price:99000,description:"Món đồ chơi nhỏ cho những giờ tương tác vui vẻ cùng thú cưng.",enDesc:"A little play ball for happy interactive moments.",variants:["Nhỏ","Vừa"],material:"Cao su mềm (mẫu concept)",care:"Rửa sạch sau khi chơi; giám sát thú cưng khi sử dụng.",color:"#e194ac",bg:"#f6e8f2"},
{name:"Bát ăn Daily",en:"Daily bowl",kind:"Chó",category:"dog",price:159000,description:"Bát ăn dáng thấp, dễ vệ sinh, phối màu dịu nhẹ cho góc ăn uống.",enDesc:"A low-profile, easy-clean bowl in a gentle pastel shade.",variants:["S","M","L"],material:"Bát ăn (ảnh tham khảo)",care:"Rửa sạch hằng ngày, tránh va đập mạnh.",color:"#d89bb1",bg:"#f7e3e8"},
{name:"Đệm nằm Cloud",en:"Cloud cushion",kind:"Mèo",category:"cat",price:199000,description:"Đệm nằm bo tròn êm ái cho những giấc ngủ trưa của bạn nhỏ.",enDesc:"A rounded soft cushion for afternoon naps.",variants:["Kem","Hồng","Nâu"],material:"Vải dệt và bông đệm",care:"Giặt nhẹ theo hướng dẫn của nhà sản xuất.",color:"#e5a9bb",bg:"#fae7ec"},
{name:"Gấu bông Little Bear",en:"Little Bear toy",kind:"Vui chơi",category:"play",price:129000,description:"Bạn gấu nhỏ mềm mại để cùng bé vui chơi và khám phá.",enDesc:"A soft little bear for supervised play.",variants:["Hồng","Kem"],material:"Vải nhung mềm (mẫu concept)",care:"Giặt nhẹ, kiểm tra đường may trước mỗi lần chơi.",color:"#d6ad98",bg:"#f8eee4"}
] as const;
export const money=(n:number)=>new Intl.NumberFormat("vi-VN").format(n)+" ₫";
export function ProductPhoto({index,assetBase="",variant=""}:{index:number;assetBase?:string;variant?:string}){
 const i=Math.max(0,Math.min(products.length-1,index));
 return <img src={assetBase+"/images/products/product-"+(i+1)+".webp"} alt={products[i].name+" — ảnh tham khảo"} decoding="async" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>;
}
