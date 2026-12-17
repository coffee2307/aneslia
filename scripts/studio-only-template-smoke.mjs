import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.ATHENA_QA_PLAYWRIGHT||"playwright");
const base="http://127.0.0.1:3189";
const health=await fetch(base+"/api/health");
assert.deepEqual(await health.json(),{status:"ok",service:"athena-public-site",profile:"STUDIO_ONLY"});
const registry=JSON.parse(readFileSync(new URL("../data/templates.json",import.meta.url),"utf8"));
const browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-gpu","--renderer-process-limit=1","--disable-background-networking"]});
const results=[];
const record=(name,error,details={})=>{const row={name,pass:!error,...details,...(error?{error:String(error.message||error).slice(0,500)}:{})};results.push(row);console.log(JSON.stringify(row))};
async function check(ctx,name,path,fn){
 const page=await ctx.newPage(),errors=[],bad=[],blocked=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("response",r=>{if(r.url().startsWith(base+"/")&&r.status()>=400)bad.push([r.status(),new URL(r.url()).pathname])});
 await page.route("**/*",r=>{const q=r.request(),u=new URL(q.url());if(u.origin===base&&["GET","HEAD"].includes(q.method()))return r.continue();if(["data:","blob:"].includes(u.protocol))return r.continue();blocked.push({method:q.method(),origin:u.origin});return r.abort()});
 try{
  const response=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:20000});
  assert.equal(response?.status(),200);
  await page.waitForTimeout(350);
  await fn(page);
  assert.deepEqual(errors,[],"uncaught page errors");
  assert.deepEqual(bad,[],"same-origin HTTP errors");
  assert.ok(!blocked.some(x=>!["GET","HEAD"].includes(x.method)),"unexpected mutation");
  record(name,null,{externalBlocked:blocked.length});
 }catch(e){record(name,e,{pageErrors:errors.slice(0,4),httpErrors:bad.slice(0,8),externalBlocked:blocked.length})}finally{await page.close()}
}
try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport,reducedMotion:"reduce",serviceWorkers:"block"});
  for(const item of registry){
   const path=item.slug==="digital-creators"?"/immersive/digital-creators/index.html?lang=vi":"/template-demos/"+item.slug+"?lang=vi&rec=1";
   await check(ctx,viewport.width+" "+item.slug,path,async p=>{
    await p.waitForFunction(()=>document.body.innerText.trim().length>50,{},{timeout:10000});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"horizontal overflow");
   });
  }
  await ctx.close();
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce",serviceWorkers:"block"});
 await check(ctx,"SORA package draft, English and no submission","/immersive/sora/index.html?lang=en&view=contact&plan=2&embed=1",async p=>{
  const form=p.locator("form").filter({has:p.locator('input[name="company"]')});
  await form.waitFor();assert.equal(await form.locator('select[name="plan"]').evaluate(e=>e.selectedIndex),1);
  await form.locator('[name="company"]').fill("QA synthetic");
  await form.locator('[name="email"]').fill("qa@example.invalid");
  await form.locator('[name="origin"]').fill("A");await form.locator('[name="destination"]').fill("B");await form.locator('[name="cargo"]').fill("Synthetic fixture");
  await form.locator("button").last().click();
  assert.match(await form.locator('[role="status"]').innerText(),/Draft created\. No data sent/i);
  const menu=p.locator("[data-menu]");await menu.click();assert.equal(await menu.getAttribute("aria-expanded"),"true");assert.equal(await p.locator("#dialog").evaluate(e=>e.open),true);await p.keyboard.press("Escape");await p.waitForFunction(()=>document.querySelector("[data-menu]").getAttribute("aria-expanded")==="false");assert.equal(await p.locator("#dialog").evaluate(e=>e.open),false);
 });
 await check(ctx,"Kayyy filter, order draft and persisted cart","/immersive/my-kayyy/index.html?lang=en&view=menu&embed=1",async p=>{
  const filters=p.locator("#filters [data-filter]");await filters.nth(1).click();assert.equal(await filters.nth(1).getAttribute("aria-pressed"),"true");
  await p.locator("#foodGrid [data-add]").first().click();await p.locator("#choose").waitFor();await p.locator("#choose button").click();
  assert.equal(await p.locator("#count").innerText(),"1");
  await p.locator("#draft").click();assert.match(await p.locator("#orderStatus").innerText(),/draft|not sent|demo/i);
  await p.keyboard.press("Escape");await p.reload({waitUntil:"domcontentloaded"});await p.locator("#count").waitFor();assert.equal(await p.locator("#count").innerText(),"1");
  await p.locator("#mobileMenu").click();assert.equal(await p.locator("dialog").evaluate(e=>e.open),true);assert.equal(await p.locator("#mobileMenu").getAttribute("aria-expanded"),"true");await p.keyboard.press("Escape");await p.waitForFunction(()=>document.querySelector("#mobileMenu").getAttribute("aria-expanded")==="false");assert.equal(await p.locator("dialog").evaluate(e=>e.open),false);
 });
 await check(ctx,"Kayyy demo reservation","/immersive/my-kayyy/index.html?lang=en&view=booking&embed=1",async p=>{
  const f=p.locator("#bookingForm");await f.waitFor();
  const tomorrow=new Date(Date.now()+86400000*2).toISOString().slice(0,10);await f.locator('[name="date"]').fill(tomorrow);
  for(const input of await f.locator("input[required]:not([type=date])").all()){const type=await input.getAttribute("type");await input.fill(type==="email"?"qa@example.invalid":type==="tel"?"0900000000":type==="number"?"2":"QA synthetic")}
  await f.locator("button").first().click();assert.match(await p.locator("#bookingStatus").innerText(),/not confirmed/i);
 });
 await check(ctx,"AVJ filter, favorites, quick view and persistence","/immersive/an-nhien/index.html?lang=en&view=shop&embed=1",async p=>{
  const filter=p.locator("[data-filter]").nth(1);await filter.click();assert.equal(await filter.getAttribute("aria-pressed"),"true");
  const fav=p.locator("#products [data-fav]").first();const id=await fav.getAttribute("data-fav");await fav.click();assert.equal(await fav.getAttribute("aria-pressed"),"true");
  await p.locator("#products [data-quick]").first().click();assert.equal(await p.locator("dialog").evaluate(e=>e.open),true);await p.keyboard.press("Escape");assert.equal(await p.locator("dialog").evaluate(e=>e.open),false);
  await p.reload({waitUntil:"domcontentloaded"});const saved=p.locator('#products [data-fav="'+id+'"]');await saved.waitFor();assert.equal(await saved.getAttribute("aria-pressed"),"true");
 });
 await check(ctx,"Meridian illustrative mortgage calculator","/immersive/meridian/index.html?lang=en&rec=1&embed=1",async p=>{
  const dep=p.locator("#dep"),monthly=p.locator("#mo");await dep.waitFor({state:"attached"});const before=await monthly.innerText();await dep.evaluate(e=>{e.value=String(Number(e.value)===Number(e.min)?Number(e.max):Number(e.min));e.dispatchEvent(new Event("input",{bubbles:true}))});await p.waitForTimeout(150);assert.notEqual(await monthly.innerText(),before);
 });
 await ctx.close();
 const denied=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce",serviceWorkers:"block"});
 await denied.addInitScript(()=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==="ann-cart"||k==="ann-fav")throw new DOMException("Blocked in QA","SecurityError");return set.call(this,k,v)}});
 await check(denied,"AVJ remains usable when storage writes fail","/immersive/an-nhien/index.html?lang=en&view=shop&embed=1",async p=>{
  const fav=p.locator("#products [data-fav]").first();await fav.click();assert.equal(await fav.getAttribute("aria-pressed"),"true");
  await p.locator("#products [data-quick]").first().click();assert.equal(await p.locator("dialog").evaluate(e=>e.open),true);await p.keyboard.press("Escape");assert.equal(await p.locator("dialog").evaluate(e=>e.open),false);
 });
 await denied.close();
}finally{await browser.close()}
console.log(JSON.stringify({total:results.length,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass).length}));
if(results.some(x=>!x.pass))process.exitCode=1;
