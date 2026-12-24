import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
const read=file=>readFileSync(file,"utf8");
const story=read("templates/campaign-landing/src/components/hiven/HivenStory.tsx");
const css=read("templates/campaign-landing/src/components/hiven.module.css")+read("templates/campaign-landing/src/components/hiven/hiven-global.css");
const assets=read("templates/campaign-landing/src/components/hiven/assets.ts");
const layout=read("templates/campaign-landing/src/components/hiven/layout.ts");
const engine=read("templates/campaign-landing/src/components/hiven/engine.ts");
test("HIVEN keeps the exact remote assets, crops and browser cutout clean-up",()=>{
 for(const id of [
  "hf_20261123_060932_bb1e06e4-8bd5-45a0-b4a4-24854cffb528.png&w=2048&q=85",
  "hf_20261123_060933_bddedf90-ba56-477b-9c32-901bc025bdb0.png&w=2048&q=85",
  "hf_20261123_061027_50e61758-34cf-4e20-b115-380d40ae9a87.png&w=1024&q=85",
  "hf_20261123_061028_dd300bd1-4172-4809-abac-c1b9e7660381.png&w=1024&q=85",
  "hf_20261123_060932_f7a02a74-f897-4398-b9ab-96ef9898e8bc.png&w=1024&q=85",
  "hf_20261123_060932_90850cb3-1ec6-4622-b548-a8ca88dd30f0.png&w=1024&q=85",
  "hf_20261123_070127_46bf2fe6-4037-462d-aa6a-55d52b357a2d.mp4"
 ])assert.ok(assets.includes(id),id);
 assert.match(assets,/x:214,y:158,w:592,h:680/);
 assert.match(assets,/x:0,y:240,w:858,h:262/);
 assert.match(assets,/crossOrigin="anonymous"/);
 assert.match(assets,/toBlob\([^)]*"image\/webp",0\.92\)/);
 assert.match(assets,/erode\(erode\(alpha\)\)/);
 assert.match(assets,/alpha=feather\(alpha\)/);
 assert.match(assets,/URL\.createObjectURL/);
 assert.match(assets,/return \{url:blobUrl,blobUrl\}/);
 assert.match(assets,/return \{url,blobUrl:null\}/);
});
test("HIVEN follows the measured motion, input lock, hook and layout contract",()=>{
 for(const c of ["[.3,0,.05,1]","[.3,0,.15,1]","[.25,.1,.25,1]","[.5,0,.1,1]"])assert.ok(engine.includes(c),c);
 assert.match(engine,/INTRO:\[\.5,0,0,1\]/);
 assert.match(engine,/duration|dur/);
 assert.match(story,/window as unknown as \{hiven\?:HivenApi\}\)\.hiven=api/);
 assert.match(story,/get state\(\)\{return stateRef\.current;\}/);
 assert.match(story,/lockUntilRef\.current=performance\.now\(\)\+1000/);
 assert.match(story,/Math\.abs\(accum\)>24/);
 assert.match(story,/Math\.abs\(dy\)>40/);
 assert.match(story,/ArrowDown/); assert.match(story,/PageDown/); assert.match(story,/Home/); assert.match(story,/End/);
 assert.match(story,/0\.276\*/); assert.match(story,/1600,"INTRO"/);
 assert.match(story,/active\.duration-0\.6/); assert.match(story,/t\/600/);
 assert.match(story,/reducedQuery/);
 assert.match(story,/window\.addEventListener\("wheel",onWheel,\{passive:false\}\)/);
 assert.match(story,/delete w\.hiven/);
 assert.match(story,/URL\.revokeObjectURL/);
 assert.match(story,/cancelAnimationFrame/);
 assert.match(story,/removeEventListener/);
 assert.match(story,/data-template-no-translate/);
 assert.match(css,/html\.hiven-route/); assert.match(css,/overscroll-behavior:none/); assert.match(css,/overflow:hidden/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/background-size:204\.8% 204\.8%/);
 assert.match(css,/aspect-ratio:1168\/784/);
 assert.match(css,/width:102\.78%;max-width:none;left:-0\.14%;top:-5\.22%/);
 assert.match(css,/translateX\(24px\)|translateY\(24px\)/);
 assert.match(layout,/vw\/vh<0\.9/);
 assert.match(layout,/Math\.min\(0\.72\*vw,0\.42\*vh\)/);
 assert.match(layout,/Math\.max\(0\.40\*vw|Math\.min\(Math\.max\(58/);
});
test("HIVEN metadata and gallery covers are consistent",()=>{
 const manifest=JSON.parse(read("templates/campaign-landing/template.manifest.json"));
 const site=JSON.parse(read("templates/campaign-landing/src/data/site.json"));
 const templates=JSON.parse(read("data/templates.json"));
 const meta=templates.find(t=>t.slug==="campaign-landing");
 assert.equal(manifest.version,"5.0.0");
 assert.equal(manifest.slug,"campaign-landing");
 assert.equal(site.title,"Hiven — Raw Honey");
 assert.equal(meta.version,"5.0.0");
 assert.equal(meta.title,"Hiven — Raw Honey");
 assert.equal(meta.demoPath,"/template-demos/campaign-landing");
 assert.equal(meta.features.length,5);
 assert.match(meta.description,/HIVEN/);
 const versions=JSON.parse(read("data/template-preview-versions.json"));
 for(const suffix of ["","-vi","-en"]){
  const slug="campaign-landing"+suffix;
  const bytes=readFileSync("public/template-previews/"+slug+".jpg");
  assert.ok(bytes.byteLength>80000,slug+" cover unexpectedly small");
  assert.equal(versions[slug],createHash("sha256").update(bytes).digest("hex").slice(0,16));
 }
 assert.deepEqual(readFileSync("public/template-previews/campaign-landing.jpg"),readFileSync("public/template-previews/campaign-landing-vi.jpg"));
});
