import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
test("Homepage campaigns use actual screenshots and link to real routes",()=>{
 const source=read("components/home/StudioCampaigns.tsx");
 assert.match(read("app/page.tsx"),/<StudioCampaigns\/>/);
 for(const slug of ["modern-corporate","pet-store","auto-showroom","creative-studio","commerce-standard"])assert.ok(existsSync("public/template-previews/"+slug+".jpg"));
 for(const path of ["/pricing/starter","/pricing/signature","/template-demos/auto-showroom","/services/web-development/templates"])assert.ok(source.includes(path));
 assert.match(source,/prefers-reduced-motion/);assert.match(source,/IntersectionObserver/);assert.match(source,/clearInterval/);
 assert.doesNotMatch(source,/Tạm dừng chuyển banner|setPaused/);assert.match(read("app/services/web-development/templates/page.tsx"),/<StudioCampaigns inLibrary\/>/);assert.match(source,/mclaren-poster.webp/);assert.match(source,/setActive\(\(index\+slides.length\)%slides.length\)/);assert.match(source,/onTouchEnd=/);assert.match(source,/getPackagePromotion/);assert.ok(existsSync("public/models/mclaren-poster.webp"));
});
test("Public service pages no longer use numbered decorative labels",()=>{
 assert.doesNotMatch(read("app/services/[slug]/page.tsx"),/DỊCH VỤ ATHENA \/|index-circle|\/ ATHENA/);
 assert.doesNotMatch(read("components/home/HomeTemplateShowcase.tsx"),/padStart\(2,"0"\)/);
 assert.doesNotMatch(read("app/about/page.tsx"),/PROJECT \/ 00|01 \/ THE WAY/);
 assert.match(read("app/layout.tsx"),/athena-shared-ui.css/);
});
