import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import ts from "typescript";
import vm from "node:vm";
const require=createRequire(import.meta.url);
const cache=new Map();
function load(path){
 if(cache.has(path))return cache.get(path);
 const source=readFileSync(path,"utf8");
 const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 const m={exports:{}};
 vm.runInNewContext(code,{exports:m.exports,module:m,require:(id)=>id.startsWith("@/")?load(id.slice(2)+".ts"):require(id)},{filename:path});
 cache.set(path,m.exports);return m.exports;
}
const {getPackageDetail,packageIds,completionPayment,recurringPayment}=load("lib/package-details.ts");
test("Every catalog package has a complete separate detail record",()=>{
 assert.equal(packageIds.length,10);
 assert.equal(new Set(packageIds).size,10);
 for(const id of packageIds){
  const p=getPackageDetail(id);assert.ok(p,id);
  assert.equal(p.id,id);
  assert.ok(p.price&&p.scope&&p.limit,id);
  for(const field of ["work","accept","access","steps","handover"])assert.ok(p[field].length>0,id+" "+field);
  assert.equal(p.payment,p.service==="website-care"?recurringPayment:completionPayment);
 }
 assert.equal(getPackageDetail("nonexistent"),null);
});
test("One-time services disclose payment only after delivery",()=>{
 assert.match(completionPayment,/Không đặt cọc/);
 assert.match(completionPayment,/nghiệm thu và bàn giao/);
 assert.match(recurringPayment,/sau khi kết thúc kỳ dịch vụ/);
 assert.match(getPackageDetail("signature").limit,/6 tháng đầu/);
 assert.match(getPackageDetail("signature").limit,/tháng thứ 7/);
 assert.match(getPackageDetail("business").limit,/3 tháng đầu/);
});
test("All package cards route to detail pages before inquiry",()=>{
 for(const path of ["components/home/WebsitePackageCards.tsx","components/home/ServicePackageCards.tsx"]){
  const s=readFileSync(path,"utf8");assert.ok(s.includes('"/pricing/"+p.id'));assert.ok(!s.includes('"/start?package="+p.id'));
 }
 const page=readFileSync("app/pricing/[id]/page.tsx","utf8");
 assert.ok(page.includes('"/start?package="+p.id'));
 for(const id of ["overview","scope","access","workflow","acceptance","payment","limits"])assert.ok(page.includes('id="'+id+'"'));
});
