import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
test("Decision support uses current package pricing and real project routes",()=>{
 const c=read("components/home/WebsitePlanCompare.tsx");
 assert.match(c,/websitePackages.map\(p=>p.price\)/);
 assert.match(c,/aria-label=\{"Xem chi tiết "\+p.id\}|aria-label=\{"Xem chi tiết "\+p.name\}/);
 assert.match(c,/href="\/projects"/);
 assert.match(c,/href="\/services\/web-development\/templates"/);
 assert.match(c,/disabled=\{i===right\}/);
 assert.match(c,/disabled=\{i===left\}/);
 assert.match(c,/miễn phí vận hành 3 tháng đầu/);
 assert.match(read("app/pricing/page.tsx"),/<WebsitePlanCompare\/>/);
 assert.match(read("app/page.tsx"),/\/pricing#so-sanh-goi/);
});
test("Preselected service skips the unnecessary first step without changing validation",()=>{
 const c=read("components/forms/LaunchIntake.tsx");
 assert.match(c,/useState\(initialPackage\?1:initialService\?1:0\)/);
 assert.match(c,/setStep\(step-1\)/);
 assert.match(c,/createInquiryEmailDraft/);
 assert.match(c,/chưa gửi/);
 assert.match(c,/details.trim\(\).length<20/);
});
