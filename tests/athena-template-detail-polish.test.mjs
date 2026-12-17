import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=f=>readFileSync(f,"utf8");
test("All hosted static demos and Next demos preserve a reachable minimizable Athena panel",()=>{
 const chrome=read("components/layout/SiteChrome.tsx"),popup=read("components/templates/TemplateExperienceInfo.tsx"),shared=read("public/athena-demo-info.js");
 for(const [dir,slug] of Object.entries({"qrio":"saas-product","digital-creators":"digital-creators","an-nhien":"wellness-clinic","my-kayyy":"modern-corporate","sora":"creative-studio","velar":"auto-showroom","mellow":"mellow-cafe","meridian":"property-showcase","bep-chuyen":"hospitality-booking"})){
  const html=read("public/immersive/"+dir+"/index.html");
  assert.doesNotMatch(html,/athena-demo-info-data\.js/);
  const scripts=(html.match(/<script\b[^>]*>/gi)||[]).filter(tag=>/\bsrc=["']\/athena-demo-info\.js(?:\?v=\d+)?["']/i.test(tag));
  assert.equal(scripts.length,1,dir+" must mount the shared script once");
  assert.match(scripts[0],new RegExp('data-slug=["\x27]'+slug+'["\x27]'),dir+" must use the matching catalog entry");
  assert.doesNotMatch(html,/athena-(qrio|digital)-demo-info\.js/);
 }
 assert.match(read("public/immersive/qrio/home.html"),/athena-demo-info\.js/);
 assert.match(chrome,/TemplateExperienceInfo slug=/);
 assert.match(popup,/AthenaDemoInfo\?\.mount/);
 assert.match(popup,/AthenaDemoInfo\?\.unmount/);
 assert.match(shared,/window\.self!==window\.top/);
 assert.match(shared,/q\.get\("embed"\)==="1"/);
 assert.match(shared,/update\(false,true\)/);assert.match(shared,/update\(true,true\)/);
 assert.match(shared,/sessionStorage\.getItem\(key\)/);
 assert.match(shared,/sessionStorage\.setItem\(key,v\)/);
 assert.match(shared,/readPreference\(key\)/);
 assert.match(shared,/savePreference\(key,next\)/);
 assert.match(shared,/entry\.price/);assert.match(shared,/attachShadow/);assert.match(shared,/\/api\/template-info/);assert.match(read("app/api/template-info/route.ts"),/t\.estimatedPrice/);
});
test("Close X is borderless and MỘC/Poppy add strokes are centered",()=>{
 const modal=read("app/template-revamp.css");
 const moc=read("templates/commerce-standard/src/components/Moc.module.css");
 const m=read("templates/commerce-standard/src/components/Site.tsx");
 const poppy=read("templates/pet-store/src/components/PoppyMarket.module.css");
 const p=read("templates/pet-store/src/components/PoppyMarket.tsx");
 assert.match(modal,/template-demo-close\s*\{[\s\S]*?border:0!important/);
 assert.match(moc,/\.plusMark::before,\.plusMark::after/);
 assert.match(moc,/transform:translate\(-50%,-50%\)/);
 assert.match(m,/className=\{s\.plusMark\}/);
 assert.match(poppy,/\.addGlyph::before,\.addGlyph::after/);
 assert.match(poppy,/\.drawerHead button\{border:0!important/);
 assert.match(p,/className=\{s\.addGlyph\}/);
});
test("Editorial copy no longer uses serial-number headings and generic CTA arrows",()=>{
 const sola=read("templates/creative-studio/src/components/Site.tsx");
 const fashion=read("templates/fashion-archive/src/components/Site.tsx");
 const food=read("templates/hospitality-booking/src/components/Site.tsx");
 const arch=read("templates/architecture-studio/src/components/ArchitectureExperience.tsx");
 const digital=read("vendor/digital-creators/src/App.tsx");
 assert.doesNotMatch(sola,/0\{i\+1\}\s*\/\s*\{project\.type\}/);
 assert.doesNotMatch(fashion,/\{look\.id\}\s*\/\s*\{look\.kind\}/);
 assert.doesNotMatch(food,/0\{i\+1\}\s*\/\s*\{d\.english\}/);
 assert.doesNotMatch(arch,/0\{i\+1\}\s*\/\s*\{p\.type\}/);
 assert.doesNotMatch(digital,/\{activity\.number\}\s*\/\s*DỰ KIẾN/);
});
