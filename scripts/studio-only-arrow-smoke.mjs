import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.ATHENA_QA_PLAYWRIGHT||"playwright");
const source=readFileSync(new URL("../public/athena-arrow-icons.js",import.meta.url),"utf8");
const folders=readdirSync(new URL("../templates/",import.meta.url),{withFileTypes:true}).filter(x=>x.isDirectory());
for(const d of folders){
 let mirror;
 try{mirror=readFileSync(new URL("../templates/"+d.name+"/public/athena-arrow-icons.js",import.meta.url),"utf8")}catch(e){if(e.code==="ENOENT")continue;throw e}
 assert.equal(mirror,source,d.name+" arrow helper differs");
}
const browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-gpu","--renderer-process-limit=1","--disable-background-networking"]});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});
 await ctx.route("**/*",r=>r.abort());
 const page=await ctx.newPage();
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.setContent('<button id="old">&#8599;</button><a id="right" href="#demo">Shop &#8594;</a>');
 await page.addScriptTag({content:source});
 for(const id of ["old","right"]){
  const icon=page.locator("#"+id+" svg");
  await icon.waitFor({state:"visible"});
  assert.equal(await icon.locator("path").getAttribute("d"),"M5 12h14m-6-6 6 6-6 6");
  assert.equal(await icon.getAttribute("aria-hidden"),"true");
 }
 assert.equal(await page.locator("#old").getAttribute("aria-label"),"Open");
 await page.evaluate(()=>{const b=document.createElement("button");b.id="late";b.textContent=String.fromCharCode(0x2197);document.body.append(b)});
 await page.locator("#late svg").waitFor({state:"visible"});
 assert.equal(await page.locator("#late path").getAttribute("d"),"M5 12h14m-6-6 6 6-6 6");
 assert.deepEqual(errors,[]);
 console.log("PASS arrow fallback, right arrow, accessibility, dynamically inserted element and mirrors");
 await ctx.close();
}finally{await browser.close()}
