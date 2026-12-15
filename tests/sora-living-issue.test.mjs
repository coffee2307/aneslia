import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const source=read("templates/creative-studio/src/components/Site.tsx");
const css=read("templates/creative-studio/src/components/SoraStudio.module.css");
const content=JSON.parse(read("templates/creative-studio/src/data/sora-content.json"));
test("SORA v2 owns bilingual routes, independent brand data, and a complete landing",()=>{
 assert.match(source,/site\.brand/);
 for(const route of ["home","work","services","about","contact","detail","pricing","process","journal","faq","booking","privacy","terms"])assert.ok(source.includes('section==="'+route+'"'),route);
 for(const element of ["hero","ticker","projectGrid","serviceGrid","campaignBody","processGrid","pricing","comparison","journal","faq","closing"])assert.ok(source.includes(element),element);
 assert.match(source,/data-template-no-translate/);
 assert.match(source,/data-sora-v2/);
});
test("SORA photo library contains verified local paired assets and source register",()=>{
 assert.equal(content.photos.length,30);
 const refs=read("templates/creative-studio/public/ASSET-SOURCES.md");
 for(const name of content.photos){
  const file="sora-"+name+".webp";
  assert.ok(existsSync(new URL("../templates/creative-studio/public/images/"+file,import.meta.url)),file);
  assert.ok(existsSync(new URL("../public/sovereign/creative-studio/images/"+file,import.meta.url)),file);
  assert.ok(refs.includes(file+": https://www.pexels.com/photo/"),file);
 }
 assert.equal(content.projects.length,6);assert.equal(content.articles.length,6);assert.equal(content.plans.length,3);
 assert.match(source,/Reference photograph/);assert.match(source,/Illustrative pricing/);
});
test("SORA project and consultation forms only create drafts and preserve selected package",()=>{
 for(const needle of ["setStep","new Blob","navigator.clipboard.writeText","type=\"email\"","type=\"date\"","type=\"time\"","get(\"plan\")","No data is submitted automatically"])assert.ok(source.includes(needle),needle);
 assert.doesNotMatch(source,/fetch\s*\(|https?:\/\/.*api\//);
 assert.match(source,/role="status"/);
});
test("SORA filters, carousel and mobile navigation use native controls and reduced motion",()=>{
 for(const needle of ["aria-pressed={filter===f}","aria-pressed={slide===i}","aria-expanded={menu}","Escape","IntersectionObserver"])assert.ok(source.includes(needle),needle);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/Noto Serif/);assert.match(css,/Be Vietnam Pro/);
 assert.doesNotMatch(css,/Georgia|Times New Roman/);
});
