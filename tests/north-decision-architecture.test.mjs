import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyStaticTemplate} from '../scripts/static-template-contract.mjs';
const read=p=>readFileSync(p,'utf8');
const base='templates/modern-corporate/public/restaurant/';
const html=read(base+'index.html');
test('Mỳ Kayyy is the current independent restaurant, not the retired NORTH UI',()=>{
 verifyStaticTemplate(process.cwd(),'modern-corporate');
 const config=JSON.parse(read('templates/modern-corporate/src/data/site.json'));
 assert.match(config.title,/Kayyy/);assert.match(html,/function renderMenu/);assert.match(html,/const items/);
});
test('Restaurant has filter, search, configurable dishes and basket',()=>{
 for(const marker of ['foodGrid','data-filter','search','data-sauce','function choose','function add','function bag'])assert.ok(html.includes(marker),marker);
});
test('Restaurant booking is local demo behavior with input and status',()=>{
 for(const marker of ['bookingForm','bookingStatus','preventDefault','demo'])assert.ok(html.includes(marker),marker);
});
test('Restaurant has three distinct locally hosted culinary films',()=>{
 for(const asset of ['bowl.mp4','mandu.mp4','chicken.mp4'])assert.ok(readFileSync(base+asset).length>1000000,asset);
 assert.match(html,/prefers-reduced-motion/);
});
test('Restaurant routes preserve menu, booking and contact mapping and noindex',()=>{
 const route=read('app/template-demos/[slug]/[section]/page.tsx');
 assert.match(route,/kaySections=\["menu","booking","visit"\]/);
 assert.match(route,/section==="contact"\?"visit":section/);
 assert.match(route,/robots:\{index:false,follow:false\}/);
});
