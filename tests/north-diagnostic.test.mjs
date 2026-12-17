import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const route=read("templates/modern-corporate/src/components/Site.tsx");
const source=read("public/immersive/my-kayyy/index.html");
const mirror=read("templates/modern-corporate/public/restaurant/index.html");
test("Kayyy replaces NORTH with a searchable menu and selectable results",()=>{
 assert.match(route,/\/immersive\/my-kayyy\/index\.html/);
 assert.match(source,/id="search"[^>]+aria-label=/);
 assert.match(source,/function renderMenu\(\)/);
 assert.match(source,/items\.filter\(/);
 assert.match(source,/data-filter/);
 assert.match(source,/setAttribute\("aria-pressed",String\(x===b\)\)/);
 assert.match(source,/data-add=/);
 // The standalone wrapper intentionally omits Athena's pricing popup and uses relative motion helpers.
 const standalone=source.replace("<html ","<html data-athena-standalone=\"true\" ").replace('<script defer src="/athena-demo-info.js?v=5" data-slug="modern-corporate"></script>','').replace('href="/athena-template-motion.css"','href="../athena-template-motion.css"').replace('src="/athena-template-motion.js"','src="../athena-template-motion.js"');
 assert.equal(standalone,mirror,"only approved integration differences");
});
test("Kayyy order and booking prepare local drafts, not live reservations",()=>{
 assert.match(source,/id="bookingForm"/);
 assert.match(source,/form.onsubmit=e=>\{e.preventDefault\(\)/);
 assert.match(source,/when<=new Date\(\)/);
 assert.match(source,/Demo reservation prepared \(not confirmed\)/);
 assert.match(source,/Save order draft/);
 assert.match(source,/sessionStorage\.setItem\("kayyy-cart"/);
 assert.doesNotMatch(source,/fetch\s*\(["']\/api\/inquiry/);
});
test("Kayyy honors accessibility, reduced motion and local font families",()=>{
 assert.match(source,/@media\(prefers-reduced-motion:reduce\)/);
 assert.match(source,/@font-face\s*\{\s*font-family:\s*'KaySans'/);
 assert.match(source,/aria-label="Menu" aria-expanded="false" aria-controls="drawer"/);
 assert.doesNotMatch(source,/Times New Roman|\bGeorgia\b/);
 assert.doesNotMatch(source,/dna04Pointer|impactJourney|diagramNodes/);
});
