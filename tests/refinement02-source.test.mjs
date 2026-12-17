import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve,join} from "node:path";
const root=resolve(import.meta.dirname,"..");
const load=p=>readFileSync(join(root,p),"utf8");
test("VELAR removes only its redundant 3D mode rail, keeps editorial worlds and CC BY credit",()=>{
 const src=load("components/templates/WorldImmersiveHome.tsx");
 assert.match(src,/!isAuto&&<section className="ix-scene-rail"/);
 assert.match(src,/isAuto&&<div className="bv-after-cinematic"/);
 assert.match(src,/<ModelAttribution compact\/>/);
 const copyright=load("components/immersive/ModelAttribution.tsx");
 assert.match(copyright,/heynic/);
 assert.match(copyright,/creativecommons\.org\/licenses\/by\/4\.0/);
});
test("Actual McLaren loading state has a spinner with retry and fallback, never a visual percent bar",()=>{
 const src=load("components/immersive/McLarenLoadingUI.tsx");
 assert.match(src,/className="bv-spinner-ring"/);
 assert.match(src,/data-model-loading/);
 assert.match(src,/window\.location\.reload/);
 assert.match(src,/onFallback/);
 assert.doesNotMatch(src,/ix-car-load-track|<span>.*%<\/span>/);
});
test("NORTH removes its obsolete decorative impact map",()=>{
 const css=load("templates/modern-corporate/src/components/North.module.css");
 assert.doesNotMatch(css,/\.impactMap\{|\.impactBody:after\{/);
 assert.match(css,/\.decisionPanel\{/);
});

test("Current SORA, Kayyy and MOC enhancements have independent source-owned UI",()=>{
 const sora=load("public/immersive/sora/index.html");
 const north=load("public/immersive/my-kayyy/index.html");
 const moc=load("templates/commerce-standard/src/components/Site.tsx");
 assert.match(sora,/railStory\(\)/);
 assert.match(sora,/projectSection\(\)/);
 assert.match(north,/function renderMenu\(\)/);
 assert.match(north,/function bag\(\)/);
 assert.match(moc,/brandName/);
 const mobile=load("components/templates/WorldSite.tsx");
 assert.match(mobile,/\u0110\u00f3ng menu showroom/);
});
