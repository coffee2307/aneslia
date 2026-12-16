export const properties=[
{name:"Villa Sera",location:"Mediterranean · Côte d’Azur",region:"Europe",type:"Villa",price:12500000,area:850,land:4200,beds:6,baths:7,status:"Available",image:"villa",description:"A private residence shaped around the horizon, with terraces, generous living spaces and an infinity pool."},
{name:"The Meridian Penthouse",location:"London · Mayfair",region:"Europe",type:"Penthouse",price:8900000,area:420,land:0,beds:4,baths:5,status:"Available",image:"penthouse",description:"An elevated metropolitan address with expansive reception rooms and a private sky terrace."},
{name:"Maison Aurelia",location:"France · Provence",region:"Europe",type:"Estate",price:6750000,area:610,land:3200,beds:5,baths:6,status:"Available",image:"estate",description:"A contemporary estate organized around gardens, limestone and the changing afternoon light."},
{name:"The Aerie",location:"Switzerland · Alpine region",region:"Europe",type:"Retreat",price:4950000,area:360,land:1800,beds:4,baths:4,status:"Private negotiation",image:"mountain",description:"A secluded mountain retreat with sheltered outdoor spaces and a close relationship to its landscape."},
{name:"Palazzo Nocturne",location:"Italy · Milan",region:"Europe",type:"Residence",price:7800000,area:510,land:0,beds:5,baths:5,status:"Private negotiation",image:"heritage",description:"An urban residence celebrating classical proportions, considered materials and contemporary living."},
{name:"The Glass Pavilion",location:"Singapore · Waterfront",region:"Asia",type:"Villa",price:9800000,area:720,land:2500,beds:5,baths:6,status:"Available",image:"pavilion",description:"A light-filled waterfront concept built around open living rooms and a continuous garden edge."}
] as const;
export const rooms=[
{title:"Entrance gallery",vi:"Sảnh đón",area:80,level:0,image:"entrance",material:"Limestone · brushed brass",description:"A calm arrival sequence with a long stone axis and concealed lighting."},
{title:"Grand living room",vi:"Phòng khách lớn",area:150,level:0,image:"living",material:"Travertine · oak",description:"An expansive room designed for conversation, open views and natural light."},
{title:"Ocean-facing dining",vi:"Phòng ăn",area:80,level:0,image:"living",material:"Walnut · glass",description:"A generous dining setting connecting the residence to its terrace."},
{title:"Private kitchen",vi:"Bếp riêng",area:70,level:0,image:"pavilion",material:"Natural stone · timber",description:"A purposeful culinary space with integrated storage and a sculptural worktop."},
{title:"Primary suite",vi:"Phòng ngủ chính",area:120,level:1,image:"terrace",material:"Linen · oak",description:"A quiet private retreat with dressing space and soft daylight."},
{title:"Spa & wellness",vi:"Spa và chăm sóc sức khỏe",area:90,level:1,image:"spa",material:"Limestone · warm timber",description:"A restorative space for bathing, rest and a slower daily rhythm."},
{title:"Infinity pool & terrace",vi:"Hồ bơi và sân hiên",area:240,level:2,image:"pool",material:"Stone · architectural glass",description:"An outdoor living room with a long waterline and generous sun terrace."},
{title:"Sunset pavilion",vi:"Sảnh ngắm hoàng hôn",area:100,level:2,image:"pool",material:"Timber · brass",description:"An intimate sheltered terrace for the final light of the day."}
] as const;
export const floors=[
[{name:"Entrance gallery",area:80,room:0,x:0,y:0,w:26,h:40},{name:"Living room",area:150,room:1,x:26,y:0,w:74,h:40},{name:"Dining",area:80,room:2,x:0,y:40,w:44,h:38},{name:"Kitchen",area:70,room:3,x:44,y:40,w:38,h:38},{name:"Circulation",area:70,room:0,x:0,y:78,w:100,h:22},{name:"Stairs",area:0,room:0,x:82,y:40,w:18,h:38}],
[{name:"Primary suite",area:120,room:4,x:0,y:0,w:50,h:60},{name:"Spa",area:90,room:5,x:50,y:0,w:50,h:36},{name:"Guest suites",area:150,room:4,x:50,y:36,w:50,h:64},{name:"Circulation",area:40,room:4,x:0,y:60,w:50,h:40}],
[{name:"Infinity pool",area:240,room:6,x:0,y:0,w:64,h:70},{name:"Sunset pavilion",area:100,room:7,x:64,y:0,w:36,h:70},{name:"Gardens / deck",area:160,room:6,x:0,y:70,w:100,h:30}]
] as const;
export const euros=(n:number)=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);
export function amortize(price:number,deposit:number,rate:number,years:number){const down=price*deposit/100,loan=price-down,n=Math.max(1,Math.round(years*12)),r=rate/1200,monthly=r===0?loan/n:loan*r/(-Math.expm1(-n*Math.log1p(r)));return {down,loan,monthly,interest:Math.max(0,monthly*n-loan),total:monthly*n}}
