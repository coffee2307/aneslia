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
  assert.equal(getPackagePromotion(p.id,p.price),null,"No unverified discounts");
 }
});
