import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const html=readFileSync(new URL("../public/immersive/my-kayyy/index.html",import.meta.url),"utf8");
test("Kayyy uses meaningful cart results rather than decorative impact maps",()=>{
 assert.match(html,/function bag\(\)/);
 assert.match(html,/function add\(id,q=1,opt=""\)/);
 assert.match(html,/cash\(total\(\)\)/);
 assert.match(html,/sessionStorage\.getItem\("kayyy-cart"\)/);
 assert.match(html,/id="orderStatus"/);
 assert.doesNotMatch(html,/impactMap|impactJourney|impactPrinciples|impactPanelTop/);
});
test("Kayyy mobile navigation uses native modal close and accessible state",()=>{
 assert.match(html,/<dialog id="drawer"/);
 assert.match(html,/id="mobileMenu" aria-label="Menu" aria-expanded="false" aria-controls="drawer"/);
 assert.match(html,/function close\(\)\{drawer.close\(\)\}/);
 assert.match(html,/drawer.addEventListener\("close",\(\)=>\{\$\("mobileMenu"\).setAttribute\("aria-expanded","false"\)/);
 assert.match(html,/mobileMenu"\)\.setAttribute\("aria-expanded","true"\)/);
 assert.match(html,/@media\(prefers-reduced-motion:reduce\)/);
 assert.doesNotMatch(html,/\u2733/);
});
