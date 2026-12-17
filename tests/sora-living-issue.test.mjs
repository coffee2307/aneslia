import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {createHash} from "node:crypto";
const path=p=>new URL("../"+p,import.meta.url);
const read=p=>readFileSync(path(p),"utf8");
const source=read("public/immersive/sora/index.html");
const route=read("templates/creative-studio/src/components/Site.tsx");
const content=JSON.parse(read("templates/creative-studio/src/data/sora-content.json"));
test("SORA freight owns bilingual routes, independent brand data and complete landing",()=>{
 assert.match(route,/site\.brand/);
 assert.match(route,/\/immersive\/sora\/index\.html/);
 assert.match(source,/current=params.get\("view"\)\|\|"home"/);
 for(const page of ["home","work","services","detail","pricing","contact","faq","booking","privacy","terms"])assert.ok(source.includes('current==="'+page+'"'),page);
 for(const name of ["servicesSection","railStory","projectSection","pricing","process","faq","cta"])assert.ok(source.includes(name+"()"),name);
 assert.match(source,/const L=\(en,v\)=>t\(en,v\)/);
 // The standalone wrapper intentionally omits Athena's pricing popup and uses relative motion helpers.
 const standalone=source.replace("<html ","<html data-athena-standalone=\"true\" ").replace('<script defer src="/athena-demo-info.js?v=5" data-slug="creative-studio"></script>','').replace('href="/athena-template-motion.css"','href="../athena-template-motion.css"').replace('src="/athena-template-motion.js"','src="../athena-template-motion.js"');
 assert.equal(standalone,read("templates/creative-studio/public/freight/index.html"),"only approved integration differences");
});
test("SORA active freight photos have paired local bytes and source register; preserve former photo library",()=>{
 const refs=read("public/immersive/sora/PHOTO-SOURCES.txt");
 const mirrorRefs=read("templates/creative-studio/public/freight/PHOTO-SOURCES.txt");
 assert.equal(refs,mirrorRefs);
 for(const name of ["project-heavy.jpg","project-container.jpg","project-truck.jpg","story-logistics.jpg"]){
  assert.ok(source.includes(name),name);
  assert.match(refs,new RegExp(name.replace(".","\\.")+" https://www\\.pexels\\.com/photo/\\d+/"));
  const a=readFileSync(path("public/immersive/sora/"+name)),b=readFileSync(path("templates/creative-studio/public/freight/"+name));
  assert.equal(createHash("sha256").update(a).digest("hex"),createHash("sha256").update(b).digest("hex"));
 }
 assert.match(refs,/not actual SORA projects/);
 assert.equal(content.photos.length,30);
 const oldRefs=read("templates/creative-studio/public/ASSET-SOURCES.md");
 for(const name of content.photos){
  const file="sora-"+name+".webp";
  assert.ok(existsSync(path("templates/creative-studio/public/images/"+file)),file);
  assert.ok(existsSync(path("public/sovereign/creative-studio/images/"+file)),file);
  assert.ok(oldRefs.includes(file+": https://www.pexels.com/photo/"),file);
 }
 assert.equal(content.projects.length,6);assert.equal(content.articles.length,6);assert.equal(content.plans.length,3);
 assert.match(source,/Illustrative packages; no actual commercial rates/);
});
test("SORA freight request creates local draft and preserves selected package",()=>{
 assert.match(source,/params.get\("plan"\)/);
 assert.match(source,/select.selectedIndex=plan-1/);
 assert.match(source,/f.onsubmit=e=>\{e.preventDefault\(\)/);
 assert.match(source,/Draft created\. No data sent/);
 assert.match(source,/name="email" type="email" required/);
 assert.match(source,/role="status"/);
 assert.doesNotMatch(source,/fetch\s*\(["']\/api\//);
});
test("SORA freight menu uses native controls, local Vietnamese fonts and reduced motion",()=>{
 assert.match(source,/<dialog[^>]+id="dialog"/);
 assert.match(source,/id="menuBtn" aria-expanded="false" aria-controls="dialog"/);
 assert.match(source,/menuState\(true\)/);
 assert.match(source,/menuState\(false\)/);
 assert.match(source,/dialog.addEventListener\("cancel"/);
 assert.match(source,/prefers-reduced-motion:reduce/);
 for(const f of ["anton-vietnamese.woff2","archivo-vietnamese.woff2","mono-vietnamese.woff2"]){
  assert.ok(source.includes(f));
  assert.ok(existsSync(path("public/immersive/sora/"+f)));
  assert.ok(existsSync(path("templates/creative-studio/public/freight/"+f)));
 }
 assert.doesNotMatch(source,/Georgia|Times New Roman/);
});
