import test from "node:test";
import assert from "node:assert/strict";
import {websitePackages} from "../lib/website-packages.ts";
import {maintenancePackages,aiPackages} from "../lib/service-packages.ts";
import {getPackagePromotion,packageMerits,localizedPackageAmount,localizedPackagePromotion} from "../lib/package-merchandising.ts";
test("All ten pricing cards show distinct value and at least seven actual service benefits",()=>{
 for(const p of [...websitePackages,...maintenancePackages,...aiPackages]){
  assert.ok(packageMerits[p.id],p.id);
  assert.ok(p.features.length>=7,p.id);
  assert.equal(new Set(p.features).size,p.features.length,p.id);
  const promotion=getPackagePromotion(p.id,p.price);
  assert.ok(promotion,p.id);assert.ok(promotion.standardAmount>promotion.offerAmount);
  assert.equal(promotion.offerAmount,Number(p.price.replace(/[^0-9]/g,"")));
  if(p.id==="starter"){assert.equal(promotion.standardPrice,"1.400.000đ");assert.equal(promotion.percent,"29,3");assert.equal(promotion.savings,"410.000đ");}
  if(p.id==="signature"){assert.equal(promotion.standardPrice,"17.000.000đ");assert.equal(promotion.percent,"29,5");assert.equal(promotion.savings,"5.010.000đ");}
  if(p.id.startsWith("care-"))assert.equal(promotion.monthly,false);
  if(p.id.startsWith("ai-"))assert.equal(promotion.from,true);
 }
});

test("Matching benefits share identical wording and order across website packages",()=>{
 const common=["Thiết kế riêng theo thương hiệu","Tối ưu desktop và mobile","Điều hướng giữa các trang","Tích hợp điện thoại, Zalo hoặc email","Kiểm thử trước bàn giao","Bàn giao quyền quản trị theo thỏa thuận","Hướng dẫn vận hành website"];
 for(const p of websitePackages){
  assert.equal(p.features[0],common[0]);
  assert.deepEqual(p.features.slice(2,8),common.slice(1));
  assert.ok(p.features[1].includes("trang"));
 }
 assert.ok(websitePackages[2].features.includes("Bảo mật nâng cao theo phạm vi"));
 assert.ok(!websitePackages[0].features.includes("Tích hợp chatbot AI"));
 assert.ok(websitePackages[3].features.includes("Miễn phí vận hành AI 6 tháng đầu"));
 assert.ok(websitePackages[2].features.includes("Miễn phí vận hành AI 3 tháng đầu"));
 assert.ok(maintenancePackages[0].features.includes("Kiểm tra khả năng truy cập"));assert.ok(maintenancePackages[1].features.includes("Toàn bộ phạm vi Care Basic"));assert.ok(maintenancePackages[2].features.includes("Toàn bộ phạm vi Care Plus"));for(const p of maintenancePackages){assert.ok(!p.price.includes("/tháng"));assert.ok(!p.features.some(f=>f.includes("giờ công")));}
 for(const p of aiPackages){assert.ok(p.features.includes("Kiểm thử trước bàn giao"));assert.ok(p.features.includes("Hướng dẫn vận hành AI"));}
});

test("USD Starter offer is consistent; other unapproved USD rates stay explicitly VND",()=>{
 assert.equal(localizedPackageAmount("starter","990.000đ","en"),"$38.99");
 const en=localizedPackagePromotion("starter","990.000đ","en");
 assert.equal(en.standardPrice,"$54.99");assert.equal(en.savings,"$16.00");assert.equal(en.percent,"29.1");
 assert.equal(localizedPackageAmount("starter","990.000đ","vi"),"990.000đ");
 assert.equal(localizedPackageAmount("business","5.990.000đ","en"),"VND 5,990,000");
 assert.equal(localizedPackageAmount("ai-widget","Từ 1.490.000đ","en"),"From VND 1,490,000");
});
