import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
for(const [slug,path,id,font] of [
 ["creative-studio","public/immersive/sora/index.html","closeBtn","Archivo"],
 ["modern-corporate","public/immersive/my-kayyy/index.html","close","KaySans"]
]){
 const source=read(path);
 test(slug+" / local fonts and accessible close in current static demo",()=>{
  assert.doesNotMatch(source,/\bGeorgia\b|Times New Roman/);
  assert.match(source,new RegExp("font-family:\\s*['\"]?"+font));
  assert.match(source,new RegExp('<button[^>]+id="'+id+'"[^>]*aria-label="[^"]+"|<button[^>]+aria-label="[^"]+"[^>]*id="'+id+'"'));
 });
 test(slug+" / one X-only close button and native mobile dialog",()=>{
  assert.equal((source.match(new RegExp('id="'+id+'"',"g"))||[]).length,1);
  assert.match(source,new RegExp('<button[^>]+id="'+id+'"[^>]*>\\u00d7</button>'));
  assert.match(source,/<dialog\b/);
  assert.match(source,/aria-expanded="false"/);
  assert.match(source,/showModal\(\)/);
 });
}
const moc=read("templates/commerce-standard/src/components/Site.tsx");
const style=read("templates/commerce-standard/src/components/Moc.module.css");
test("commerce-standard / no banned Georgian or Times font in authored CSS",()=>{
 assert.doesNotMatch(style,/\bGeorgia\b|Times New Roman/);
 assert.match(style,/Noto Serif|Be Vietnam Pro/);
 assert.match(moc,/aria-label="\u0110\u00f3ng danh m\u1ee5c"/);
});
test("commerce-standard / one X-only close button within its mobile menu",()=>{
 assert.equal((moc.match(/className=\{s.browseClose\}/g)||[]).length,1);
 assert.match(moc,/aria-hidden="true">\u00d7<\/span><\/button>/);
 assert.doesNotMatch(moc,/(?:Kh\u00e9p l\u1ea1i trang n\u00e0y|>Kh\u00e9p l\u1ea1i <span|>\u0110\u00f3ng <span)/);
});
test("SORA card flow has no deliberate negative card margin",()=>{
 const css=read("templates/creative-studio/src/components/SoraStudio.module.css");
 assert.doesNotMatch(css,/\.project:nth-child\(3\)\{[^}]*margin-top:\s*-/);
});
