// Local fixture smoke for the real shared popup; not a complete Studio build.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.ATHENA_QA_PLAYWRIGHT||"playwright");
const registry=JSON.parse(await readFile(new URL("../data/templates.json",import.meta.url),"utf8"));
const catalog=Object.fromEntries(registry.map(t=>[t.slug,{title:t.title,price:t.estimatedPrice}]));
const script=await readFile(new URL("../public/athena-demo-info.js",import.meta.url));
const css=await readFile(new URL("../public/athena-demo-info.css",import.meta.url));
const slug="creative-studio";
const server=createServer((req,res)=>{
 if(req.method!=="GET"){res.writeHead(405);return res.end()}
 const p=new URL(req.url,"http://127.0.0.1").pathname;
 if(p==="/api/template-info"){res.setHeader("Content-Type","application/json");return res.end(JSON.stringify(catalog))}
 if(p==="/athena-demo-info.js"){res.setHeader("Content-Type","text/javascript");return res.end(script)}
 if(p==="/athena-demo-info.css"){res.setHeader("Content-Type","text/css");return res.end(css)}
 if(p==="/first"||p==="/second"){res.setHeader("Content-Type","text/html; charset=utf-8");return res.end('<!doctype html><html lang="vi"><meta name="viewport" content="width=device-width,initial-scale=1"><body><main>Local synthetic fixture</main><script defer src="/athena-demo-info.js?v=5" data-slug="'+slug+'"></script></body></html>')}
 res.writeHead(404);res.end();
});
await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve)});
const origin="http://127.0.0.1:"+server.address().port;
let browser;
try{
 browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-gpu","--renderer-process-limit=1","--disable-background-networking","--disable-extensions"]});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport,reducedMotion:"reduce",serviceWorkers:"block"});
  await ctx.route("**/*",r=>new URL(r.request().url()).origin===origin&&r.request().method()==="GET"?r.continue():r.abort());
  const page=await ctx.newPage();page.setDefaultTimeout(6000);
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(origin+"/first");const root=page.locator("aside[data-athena-demo-info]");
  await root.locator(".asi-panel").waitFor({state:"visible"});
  assert.equal(await root.locator("h2").textContent(),catalog[slug].title);
  assert.equal(await root.locator(".asi-price strong").textContent(),catalog[slug].price);
  await root.locator(".asi-toggle").click();
  await root.locator(".asi-panel").waitFor({state:"hidden"});
  assert.equal(await page.evaluate(s=>sessionStorage.getItem("athena-demo-info:"+s),slug),"collapsed");
  await page.goto(origin+"/second");
  await root.locator(".asi-handle").waitFor({state:"visible"});
  assert.equal(await root.locator(".asi-panel").getAttribute("aria-hidden"),"true");
  await root.locator(".asi-handle").click();await root.locator(".asi-panel").waitFor({state:"visible"});
  assert.equal(await page.evaluate(s=>sessionStorage.getItem("athena-demo-info:"+s),slug),"expanded");
  const b=await root.locator(".asi-panel").boundingBox();assert.ok(b&&b.x>=0&&b.x+b.width<=viewport.width+1);
  await page.keyboard.press("Escape");await root.locator(".asi-panel").waitFor({state:"hidden"});
  await page.goto(origin+"/first?embed=1");await page.waitForTimeout(400);assert.equal(await root.count(),0);
  assert.deepEqual(errors,[]);
  console.log("PASS shared popup title/price, collapse, navigation persistence, reopen, Escape, embedded suppression",viewport.width+"x"+viewport.height);
  await ctx.close();
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve))}
