import test from "node:test";
import assert from "node:assert/strict";
import {websitePackages} from "../lib/website-packages.ts";
import {maintenancePackages,aiPackages} from "../lib/service-packages.ts";
import {getPackagePromotion,packageMerits} from "../lib/package-merchandising.ts";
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
  if(p.id.startsWith("care-"))assert.equal(promotion.monthly,true);
  if(p.id.startsWith("ai-"))assert.equal(promotion.from,true);
 }
});
