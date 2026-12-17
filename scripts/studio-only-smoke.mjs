// Run only against the verified local STUDIO_ONLY candidate; never staging.
import assert from "node:assert/strict";
const base="http://127.0.0.1:3189";
const request=(path,options={})=>fetch(base+path,{redirect:"manual",signal:AbortSignal.timeout(10000),...options});
const health=await request("/api/health");assert.equal(health.status,200);
assert.deepEqual(await health.json(),{status:"ok",service:"athena-public-site",profile:"STUDIO_ONLY"});
const paths=["/","/services","/pricing","/contact","/services/web-development/templates","/login","/signup","/forgot-password","/immersive/sora/index.html","/immersive/mellow/index.html","/immersive/velar/index.html"];
for(const p of paths){const r=await request(p);assert.equal(r.status,200,p);assert.ok((await r.text()).length>100,p);console.log("PASS",p)}
for(const p of ["/account","/admin","/profile","/identity-lab","/account-preview"]){const r=await request(p);assert.ok([307,308].includes(r.status),p);assert.equal(new URL(r.headers.get("location"),base).pathname,"/login")}
for(const p of ["/api/identity/get-session","/api/github/repositories","/api/athena/workspaces","/api/unknown"]){const r=await request(p);assert.equal(r.status,503,p);assert.equal((await r.json()).code,"STUDIO_ONLY")}
const post=await request("/api/inquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});assert.equal(post.status,503);assert.equal((await post.json()).code,"STUDIO_ONLY");
const action=await request("/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});assert.equal(action.status,405);
const robots=await (await request("/robots.txt")).text();assert.match(robots,/Disallow:\s*\//i);
const info=await request("/api/template-info");assert.equal(info.status,200);
const media=await request("/immersive/sora/handling-1080.mp4",{headers:{Range:"bytes=0-511"}});assert.equal(media.status,206);assert.match(media.headers.get("content-range")||"",/^bytes 0-511\//);await media.arrayBuffer();
console.log("STUDIO_ONLY HTTP SMOKE PASS");
if(process.argv.includes("--browser")){
 const {chromium}=await import("playwright");
 const browser=await chromium.launch({channel:"chrome",headless:true,args:["--disable-gpu","--renderer-process-limit=1"]});
 try{
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const ctx=await browser.newContext({viewport,reducedMotion:"reduce",serviceWorkers:"block"});
   const forbidden=[];
   await ctx.route("**/*",r=>{const q=r.request();const u=new URL(q.url());if(u.origin===base&&u.pathname.startsWith("/api/")&&!["/api/health","/api/template-info","/api/readiness"].includes(u.pathname))forbidden.push(u.pathname);return (u.origin===base&&["GET","HEAD"].includes(q.method()))||["data:","blob:"].includes(u.protocol)?r.continue():r.abort()});
   for(const path of ["/","/pricing","/contact","/services/web-development/templates"]){
    const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));
    const response=await page.goto(base+path,{waitUntil:"domcontentloaded"});assert.equal(response?.status(),200);
    await page.waitForTimeout(700);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    assert.deepEqual(errors,[]);await page.close();console.log("PASS browser",viewport.width,path);
   }
   assert.deepEqual(forbidden,[],"No disabled Identity/Cloud calls");await ctx.close();
  }
 }finally{await browser.close()}
 console.log("STUDIO_ONLY BROWSER SMOKE PASS");
}
