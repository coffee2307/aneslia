import test from "node:test";
import assert from "node:assert/strict";
import {readFile,stat} from "node:fs/promises";
const root=new URL("../",import.meta.url);
const src=(path)=>new URL(path,root);

test("Athena owl artwork is used instead of the former A glyph",async()=>{
 const nav=await readFile(src("components/layout/Navbar.tsx"),"utf8");
 const hero=await readFile(src("components/experience/HeroField.tsx"),"utf8");
 const brand=await readFile(src("components/ui/AthenaBrandMark.tsx"),"utf8");
 const original=await readFile(src("public/branding/logo-symbol-black.svg"),"utf8");
 const shapes=value=>Array.from(value.matchAll(/<(?:path|polygon)\b[^>]*?\b(?:d|points)="([^"]+)"/g),m=>m[1]);
 assert.match(nav,/import\s*\{AthenaBrandMark\}/);
 assert.match(nav,/<AthenaBrandMark\s*\/>/);
 assert.ok(shapes(original).length>0);
 assert.deepEqual(shapes(brand),shapes(original),"Inline SVG must preserve official vectors");
 assert.match(hero,/logo-symbol-black\.svg/);
 assert.doesNotMatch(nav,/brand-symbol-dot/);
});

test("generated favicon preserves official owl path vectors",async()=>{
 const original=await readFile(src("public/branding/logo-symbol-black.svg"),"utf8");
 const favicon=await readFile(src("public/branding/favicon.svg"),"utf8");
 assert.match(favicon,/fill="#ffffff"/);
 assert.equal((original.match(/<path /g)||[]).length,(favicon.match(/<path /g)||[]).length);
 assert.equal((original.match(/<polygon /g)||[]).length,(favicon.match(/<polygon /g)||[]).length);
 for(const path of ["public/apple-touch-icon.png","public/android-chrome-192x192.png","public/android-chrome-512x512.png","public/branding/favicon.ico"]){
  assert.ok((await stat(src(path))).size>300,"Missing generated icon: "+path);
 }
});

test("core UI copy and accessibility language are Vietnamese",async()=>{
 const home=await readFile(src("app/page.tsx"),"utf8");
 const layout=await readFile(src("app/layout.tsx"),"utf8");
 const title=await readFile(src("components/experience/CinematicTitle.tsx"),"utf8");
 assert.match(home,/<CinematicTitle\s*\/>/);
 assert.match(title,/Website chuyên nghiệp/);
 assert.match(title,/Professional websites/);
 assert.match(title,/aria-label=\{lines\.join\(" "\)\}/);
 assert.match(layout,/html lang="vi"/);
 assert.match(home,/Website theo thương hiệu · Ưu đãi mở bán/);
 assert.match(home,/Dịch vụ/);
 assert.match(home,/AthenaServiceShowcase/);
 assert.match(home,/dna-services-grid|AthenaServiceShowcase/);
 assert.match(home,/Chọn gói 990.000đ/);
 assert.match(home,/SitePulse là nguyên mẫu/);
 assert.match(home,/chưa mở bán hoặc cung cấp dịch vụ giám sát tự động/);
 assert.match(home,/HomeTemplateShowcase/);
 assert.doesNotMatch(home,/không phải danh sách hợp đồng khách hàng Athena/);
});
