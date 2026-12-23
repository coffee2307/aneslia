/**
 * Phase III reusable browser validation for Aneslia Studio.
 * Runs Chromium, Firefox and WebKit against a running production server.
 * Usage (from F:\Aneslia\studio, with PLAYWRIGHT_BROWSERS_PATH pointing to the shared cache):
 *   BASE_URL=http://127.0.0.1:3199 node scripts/qa/phase3-browser-validation.mjs
 * Optional: BROWSERS=chromium,firefox,webkit  STAGES=static,templates,viewports,interactions,webgl,links,screens  REPORT_NAME=browser-matrix.json
 * Note: /identity-lab is expected to return 404 when the identity gate is closed (production behaviour by design).
 * Output: .artifacts/reports/phase3/browser-matrix.json and .artifacts/screenshots/phase3/*.png
 */
import {chromium,firefox,webkit} from "playwright";
import {mkdirSync,writeFileSync,readFileSync,existsSync} from "node:fs";
import {join,resolve} from "node:path";

const root=resolve(import.meta.dirname,"../..");
const base=(process.env.BASE_URL||"http://127.0.0.1:3199").replace(/\/$/,"");
const browsersWanted=(process.env.BROWSERS||"chromium,firefox,webkit").split(",").map(s=>s.trim()).filter(Boolean);
const stages=new Set((process.env.STAGES||"static,templates,viewports,interactions,webgl,links,screens").split(","));
const outDir=join(root,".artifacts/reports/phase3");
const shotDir=join(root,".artifacts/screenshots/phase3");
mkdirSync(outDir,{recursive:true});mkdirSync(shotDir,{recursive:true});
const engines={chromium,firefox,webkit};

const templates=JSON.parse(readFileSync(join(root,"data/templates.json"),"utf8")).map(t=>t.slug);
const sections=["work","services","about","contact"];
const experience=["creative-studio","architecture-studio","auto-showroom"];
const studioRoutes=["/","/about","/contact","/pricing","/process","/start","/products","/products/sitepulse","/services",
 "/services/web-development","/services/website-care","/services/ai-integration","/services/micro-saas",
 "/services/web-development/templates","/projects","/projects/pham","/projects/econith","/projects/digital-creators",
 "/work","/legal","/legal/privacy","/legal/terms","/legal/cookies","/legal/service-policy","/login","/signup","/forgot-password","/identity-lab"];
const protectedRoutes=["/account","/account-preview","/profile","/admin"];
const templateDetail=templates.map(s=>"/templates/"+s);
const templateDemo=templates.map(s=>"/template-demos/"+s);
const templateSections=templates.flatMap(s=>sections.map(sec=>`/template-demos/${s}/${sec}`));
const templateExperience=experience.map(s=>`/template-demos/${s}/experience`);
const extraDemos=["/template-demos/digital-creators","/template-demos/hospitality-booking/booking"];
const viewports=[
 {name:"320x568",width:320,height:568},{name:"375x667",width:375,height:667},{name:"390x844",width:390,height:844},
 {name:"430x932",width:430,height:932},{name:"768x1024",width:768,height:1024},{name:"1024x768",width:1024,height:768},
 {name:"1280x800",width:1280,height:800},{name:"1440x900",width:1440,height:900},{name:"1920x1080",width:1920,height:1080}
];
const EXPECTED_API_503=/\/api\/(?:identity|aneslia|athena)\//;
const results={started_at:new Date().toISOString(),base_url:base,engines:{},stages:[...stages],templates,viewports:viewports.map(v=>v.name),summary:{loads:0,failures:0,warnings:0},loads:[]};

async function launch(name){
 const browser=await engines[name].launch({headless:true});
 const version=browser.version();
 return {browser,version};
}
function classifyResponse(r){
 const u=r.url();
 return {status:r.status(),url:u,expected:EXPECTED_API_503.test(u)&&r.status()>=500};
}
async function inspectPage(page){
 return page.evaluate(()=>{
  const doc=document.documentElement,body=document.body;
  const imgs=[...document.images];
  const broken=imgs.filter(i=>i.complete&&i.currentSrc&&i.naturalWidth===0).map(i=>i.currentSrc||i.src).slice(0,10);
  const missingAlt=imgs.filter(i=>!i.hasAttribute("alt")).length;
  const nameOf=el=>(el.getAttribute("aria-label")||el.getAttribute("title")||el.textContent||"").trim();
  const namelessButtons=[...document.querySelectorAll("button")].filter(b=>!b.closest("[inert]")&&!b.getAttribute("aria-hidden")&&!nameOf(b)&&!b.querySelector("svg[aria-label],img[alt]:not([alt='']),[aria-label]")).length;
  const namelessLinks=[...document.querySelectorAll("a[href]")].filter(a=>!a.closest("[inert]")&&!a.getAttribute("aria-hidden")&&!nameOf(a)&&!a.querySelector("[aria-label],img[alt]:not([alt='']),svg title")).length;
  const header=document.querySelector("header.aneslia-header");
  const headerStyle=header?getComputedStyle(header):null;
  return {
   title:document.title,
   lang:doc.lang,
   overflowPx:Math.max(0,doc.scrollWidth-window.innerWidth,body?body.scrollWidth-window.innerWidth:0),
   scrollHeight:doc.scrollHeight,
   textLength:(body?.innerText||"").trim().length,
   images:imgs.length,brokenImages:broken,missingAlt,
   namelessButtons,namelessLinks,
   h1:document.querySelectorAll("h1").length,
   header:header?{position:headerStyle.position,className:header.className}:null,
   athenaHeader:!!document.querySelector(".athena-header"),
   canvases:document.querySelectorAll("canvas").length,
   dataLanguage:doc.dataset.anesliaLanguage||null
  };
 });
}
async function loadPage(context,path,viewport,{settle=800,wall=45000,shot=null}={}){
 const page=await context.newPage();
 const consoleErrors=[],pageErrors=[],failed=[],bad=[];
 page.on("console",m=>{if(m.type()==="error")consoleErrors.push(m.text().slice(0,240));});
 page.on("pageerror",e=>pageErrors.push(String(e.message||e).slice(0,240)));
 page.on("requestfailed",r=>{const u=r.url();const f=r.failure()?.errorText||"";if(!/ERR_ABORTED/.test(f)&&!EXPECTED_API_503.test(u))failed.push({url:u.slice(0,200),error:f});});
 page.on("response",r=>{if(r.status()>=400)bad.push(classifyResponse(r));});
 const started=Date.now();
 let status=0,finalUrl="",error=null;
 try{
  const res=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:wall});
  status=res?res.status():0;finalUrl=page.url();
  await page.waitForTimeout(settle);
 }catch(e){error=String(e.message||e).slice(0,200);finalUrl=page.url();}
 let info=null;
 try{info=await inspectPage(page);}catch(e){info={inspectError:String(e.message||e).slice(0,160)};}
 let screenshot=null;
 if(shot){try{await page.screenshot({path:shot,fullPage:false});screenshot=shot.replace(root+"/","").replace(/\\/g,"/");}catch{}}
 await page.close();
 const realBad=bad.filter(b=>!/\/api\//.test(b.url));
 const u=new URL((finalUrl||base+path));
 return {
  path,screenshot,ms:Date.now()-started,status,finalUrl:u.pathname+u.search,error,
  consoleErrors:[...new Set(consoleErrors)],pageErrors,failed,badResponses:bad.filter(b=>/\/api\//.test(b.url)).map(b=>b.status+" "+b.url.replace(base,"")),
  realBadResponses:realBad,info
 };
}
function judge(load,{expectStatus=[200],allowRedirect=false,studioHeader=false,allowOverflow=1,expect404=false}={}){
 const fails=[],warns=[];
 const st=load.status;
 const okStatus=expectStatus.includes(st)||(allowRedirect&&st>=300&&st<400)||(allowRedirect&&st===200);
 if(load.error&&!okStatus)fails.push("navigation error: "+load.error);
 if(!okStatus)fails.push("HTTP "+st);
 if(load.pageErrors.length)fails.push("pageerror: "+load.pageErrors[0]);
 const badResp=load.realBadResponses.filter(r=>!(expect404&&r.status===404&&(r.url===base+load.path||new URL(r.url).pathname===load.path)));
 if(badResp.length)fails.push("asset/response "+badResp[0].status+" "+badResp[0].url.replace(base,""));
 const expectedApi=load.badResponses.length;
 if(expectedApi)warns.push("API responses: "+load.badResponses.slice(0,2).join(", "));
 const i=load.info||{};
 if(typeof i.overflowPx==="number"&&i.overflowPx>allowOverflow)fails.push("horizontal overflow "+i.overflowPx+"px");
 if(i.brokenImages&&i.brokenImages.length)fails.push("broken images: "+i.brokenImages.slice(0,2).join(", "));
 if(studioHeader&&!i.header)fails.push("missing .aneslia-header");
 if(i.athenaHeader)fails.push("legacy .athena-header present");
 if(typeof i.textLength==="number"&&i.textLength<40)fails.push("almost empty page text ("+i.textLength+" chars)");
 if(load.consoleErrors.length)warns.push("console errors: "+load.consoleErrors.length+" ("+load.consoleErrors[0].slice(0,100)+")");
 if(i.missingAlt)warns.push("images missing alt: "+i.missingAlt);
 if(i.namelessButtons)warns.push("buttons without accessible name: "+i.namelessButtons);
 if(i.namelessLinks)warns.push("links without accessible name: "+i.namelessLinks);
 if(!i.h1)warns.push("no h1");
 return {fails,warns};
}
function record(stage,engine,viewport,load,judgeResult,extra={}){
 const entry={stage,engine,viewport:viewport.name,...load,...judgeResult,...extra};
 results.loads.push(entry);
 results.summary.loads++;
 if(judgeResult.fails.length)results.summary.failures++;
 results.summary.warnings+=judgeResult.warns.length;
 if(judgeResult.fails.length)console.log(`FAIL [${stage}/${engine}/${viewport.name}] ${load.path} :: ${judgeResult.fails.join(" | ")}`);
 return entry;
}

const started=Date.now();
for(const engineName of browsersWanted){
 if(!engines[engineName]){console.log("SKIP unknown browser "+engineName);continue;}
 const {browser,version}=await launch(engineName);
 results.engines[engineName]={version};
 const desktop={name:"1440x900",width:1440,height:900},mobile={name:"390x844",width:390,height:844};
 try{
  // 1. Full static route sweep (Chromium desktop)
  if(stages.has("static")&&engineName==="chromium"){
   const ctx=await browser.newContext({viewport:{width:desktop.width,height:desktop.height},reducedMotion:"reduce",locale:"vi-VN"});
   const routes=[...studioRoutes,...templateDetail,...templateDemo,...templateSections,...templateExperience,...extraDemos];
   for(const path of routes){
    const load=await loadPage(ctx,path,desktop);
    const isStudio=studioRoutes.includes(path)||templateDetail.includes(path);
    // /identity-lab is gated: outside a localhost identity config it must return 404 (same as any unknown path).
    const j=judge(load,{studioHeader:isStudio,expectStatus:path==="/identity-lab"?[404]:[200],expect404:path==="/identity-lab"});
    record("static",engineName,desktop,load,j);
   }
   for(const path of protectedRoutes){
    const load=await loadPage(ctx,path,desktop);
    const finalPath=load.finalUrl.split("?")[0];
    const redirectedToLogin=finalPath==="/login"||finalPath==="/signup";
    const j=judge(load,{expectStatus:[200,307,308],allowRedirect:true});
    if(!redirectedToLogin&&load.status!==200)j.fails.push("protected route neither 200 nor redirected to login (final "+finalPath+")");
    record("protected",engineName,desktop,load,j,{redirectedToLogin});
   }
   await ctx.close();
  }
  // 2. All templates across engines at desktop + mobile
  if(stages.has("templates")){
   for(const vp of [desktop,mobile]){
    const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height},reducedMotion:"reduce",locale:"vi-VN"});
    for(const path of [...templateDemo,...(engineName==="chromium"?templateDetail:[])]){
     const load=await loadPage(ctx,path,vp,{settle:700});
     const j=judge(load,{studioHeader:path.startsWith("/templates/")});
     record("templates",engineName,vp,load,j);
    }
    await ctx.close();
   }
  }
  // 3. Viewport matrix on representative routes (Chromium)
  if(stages.has("viewports")&&engineName==="chromium"){
   const matrixRoutes=["/","/pricing","/services/web-development/templates","/contact","/template-demos/auto-showroom","/template-demos/creative-studio"];
   for(const vp of viewports){
    const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height},reducedMotion:"reduce",locale:"vi-VN"});
    for(const path of matrixRoutes){
     const load=await loadPage(ctx,path,vp,{settle:600});
     const j=judge(load,{studioHeader:!path.startsWith("/template-demos/")});
     record("viewports",engineName,vp,load,j);
    }
    await ctx.close();
   }
  }
  // 4. Interactions: mobile menu + language switch + persistence
  if(stages.has("interactions")){
   const ctx=await browser.newContext({viewport:{width:mobile.width,height:mobile.height},reducedMotion:"reduce",locale:"vi-VN"});
   const page=await ctx.newPage();
   const inter={engine:engineName,menuOpen:false,menuClosedByEscape:false,languageSwitched:false,languagePersistedAfterReload:false,errors:[]};
   try{
    await page.goto(base+"/",{waitUntil:"domcontentloaded",timeout:45000});await page.waitForTimeout(700);
    const toggle=page.locator('button.agency-menu-toggle[aria-controls="aneslia-mobile-menu"]');
    await toggle.click();await page.waitForTimeout(400);
    inter.menuOpen=await page.evaluate(()=>{const p=document.getElementById("aneslia-mobile-menu");return !!p&&p.classList.contains("is-open")&&getComputedStyle(document.body).overflow==="hidden";});
    const linkVisible=await page.locator("#aneslia-mobile-menu a.agency-mobile-primary").first().isVisible().catch(()=>false);
    await page.keyboard.press("Escape");await page.waitForTimeout(400);
    const closed=await page.evaluate(()=>{const p=document.getElementById("aneslia-mobile-menu");const t=document.querySelector("button.agency-menu-toggle");return !p.classList.contains("is-open")&&t.getAttribute("aria-expanded")==="false";});
    inter.menuClosedByEscape=closed;inter.menuLinkVisible=linkVisible;
    // language switch
    const trigger=page.locator('.aneslia-language-trigger:visible').first();
    await trigger.click();await page.waitForTimeout(250);
    await page.locator("#aneslia-language-options button[lang='en']").click();await page.waitForTimeout(600);
    inter.languageSwitched=await page.evaluate(()=>document.documentElement.lang==="en"&&document.documentElement.dataset.anesliaLanguage==="en"&&localStorage.getItem("aneslia-studio-language")==="en");
    await page.reload({waitUntil:"domcontentloaded"});await page.waitForTimeout(700);
    inter.languagePersistedAfterReload=await page.evaluate(()=>document.documentElement.lang==="en"&&localStorage.getItem("aneslia-studio-language")==="en");
    // restore Vietnamese for following visitors
    await page.locator('.aneslia-language-trigger:visible').first().click();await page.waitForTimeout(200);
    await page.locator("#aneslia-language-options button[lang='vi']").click();await page.waitForTimeout(400);
    inter.restoredVi=await page.evaluate(()=>document.documentElement.lang==="vi");
   }catch(e){inter.errors.push(String(e.message||e).slice(0,200));}
   await ctx.close();
   const ok=inter.menuOpen&&inter.menuClosedByEscape&&inter.languageSwitched&&inter.languagePersistedAfterReload&&inter.restoredVi;
   results.loads.push({stage:"interactions",engine:engineName,viewport:mobile.name,...inter,fails:ok?[]:["interaction sequence incomplete"],warns:[]});
   results.summary.loads++;if(!ok){results.summary.failures++;console.log("FAIL [interactions/"+engineName+"] "+JSON.stringify(inter));}
   else console.log("PASS [interactions/"+engineName+"] menu+language persistence");
  }
  // 5. WebGL / 3D stage on Chromium
  if(stages.has("webgl")&&engineName==="chromium"){
   for(const vp of [desktop,mobile]){
    const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height},locale:"vi-VN"});
    for(const path of ["/template-demos/auto-showroom","/template-demos/creative-studio/experience","/template-demos/architecture-studio/experience"]){
     const page=await ctx.newPage();const errs=[];page.on("pageerror",e=>errs.push(String(e.message).slice(0,160)));
     await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:45000});
     let state={canvases:0,renderer:null,glb:null,fallbackPoster:false};
     try{
      await page.waitForFunction(()=>document.querySelectorAll("canvas").length>0,undefined,{timeout:20000});
      await page.waitForTimeout(4000);
      state=await page.evaluate(()=>{
       const canvas=document.querySelector("canvas");
       const holder=canvas?.closest("[class*='journey'],.ix-auto-showroom,.sovereign-demo,main")||document.body;
       const attrs={};for(const c of document.querySelectorAll("[data-renderer],[data-model-frame],[data-model-decoded-ms],[data-webgl]")){for(const a of ["data-renderer","data-model-frame","data-model-decoded-ms","data-webgl"])if(c.hasAttribute(a))attrs[a]=c.getAttribute(a);}
       const gl=canvas&&(canvas.getContext("webgl2")||canvas.getContext("webgl"));
       return {canvases:document.querySelectorAll("canvas").length,renderer:attrs["data-renderer"]||null,glb:attrs["data-model-frame"]||attrs["data-model-decoded-ms"]||null,webgl:!!gl,attrs,holderClass:(holder.className||"").toString().slice(0,120)};
      });
      state.fallbackPoster=await page.evaluate(()=>!!document.querySelector("img[src*='poster'],.ix-car-poster,.bv-poster,[data-fallback]"));
     }catch(e){state.note=String(e.message).slice(0,140);}
     const canvasDrawn=state.canvases>0;
     const fails=[];if(!canvasDrawn)fails.push("no canvas element");if(errs.length)fails.push("pageerror: "+errs[0]);
     if(!state.renderer&&!state.fallbackPoster&&!state.webgl)fails.push("neither WebGL renderer nor poster fallback detected");
     results.loads.push({stage:"webgl",engine:engineName,viewport:vp.name,path,state,pageErrors:errs,fails,warns:state.webgl?[]:["WebGL context unavailable in headless engine"]});
     results.summary.loads++;if(fails.length){results.summary.failures++;console.log("FAIL [webgl/"+engineName+"/"+vp.name+"] "+path+" :: "+fails.join(" | "));}
     else console.log("PASS [webgl/"+engineName+"/"+vp.name+"] "+path+" canvases="+state.canvases+" webgl="+state.webgl+" renderer="+state.renderer);
     await page.close();
    }
    await ctx.close();
   }
  }
  // 6. Internal link check (Chromium desktop)
  if(stages.has("links")&&engineName==="chromium"){
   const ctx=await browser.newContext({viewport:{width:1440,height:900},locale:"vi-VN"});
   const page=await ctx.newPage();
   const hrefs=new Set();
   for(const p of ["/","/services","/projects","/contact","/pricing","/about","/services/web-development/templates","/legal"]){
    await page.goto(base+p,{waitUntil:"domcontentloaded",timeout:45000});await page.waitForTimeout(500);
    const list=await page.evaluate(()=>[...document.querySelectorAll("a[href]")].map(a=>a.getAttribute("href")));
    for(const h of list){if(!h||h.startsWith("#")||h.startsWith("mailto:")||h.startsWith("tel:")||h.startsWith("http")||h.startsWith("javascript:"))continue;hrefs.add(h.split("#")[0]);}
   }
   const linkResults=[];
   for(const h of [...hrefs].sort()){
    try{
     const res=await ctx.request.get(base+h,{maxRedirects:5,timeout:30000});
     const st=res.status();linkResults.push({href:h,status:st,ok:st<400});
     if(st>=400)console.log("FAIL [links] "+h+" -> "+st);
    }catch(e){linkResults.push({href:h,status:0,ok:false,error:String(e.message).slice(0,120)});console.log("FAIL [links] "+h+" error");}
   }
   const broken=linkResults.filter(l=>!l.ok);
   results.links={checked:linkResults.length,broken,details:linkResults};
   results.summary.loads+=linkResults.length;results.summary.failures+=broken.length;
   console.log("LINKS checked="+linkResults.length+" broken="+broken.length);
   await ctx.close();
  }
  // 7. Representative screenshots (Chromium)
  if(stages.has("screens")&&engineName==="chromium"){
   const ctxDesk=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce",locale:"vi-VN"});
   const ctxMob=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce",locale:"vi-VN"});
   const shots=[
    [ctxDesk,"/","desktop-home.png"],[ctxDesk,"/pricing","desktop-pricing.png"],[ctxDesk,"/services/web-development/templates","desktop-templates.png"],
    [ctxDesk,"/contact","desktop-contact.png"],[ctxDesk,"/about","desktop-about.png"],
    [ctxMob,"/","mobile-home.png"],[ctxMob,"/pricing","mobile-pricing.png"],[ctxMob,"/contact","mobile-contact.png"]
   ];
   for(const s of templates)shots.push([ctxDesk,"/template-demos/"+s,"desktop-template-"+s+".png"]);
   for(const [ctx,p,name] of shots){
    const page=await ctx.newPage();
    try{await page.goto(base+p,{waitUntil:"domcontentloaded",timeout:45000});await page.waitForTimeout(900);await page.screenshot({path:join(shotDir,name)});}catch(e){console.log("SHOT FAIL "+name+" "+String(e.message).slice(0,100));}
    await page.close();
   }
   await ctxDesk.close();await ctxMob.close();
   console.log("SCREENSHOTS "+shots.length);
  }
 }catch(e){console.log("ENGINE ERROR "+engineName+": "+String(e.message||e).slice(0,300));results.summary.failures++;}
 await browser.close();
}
results.finished_at=new Date().toISOString();
results.duration_s=Math.round((Date.now()-started)/1000);
const failList=results.loads.filter(l=>l.fails&&l.fails.length).map(l=>({stage:l.stage,engine:l.engine,viewport:l.viewport,path:l.path,fails:l.fails}));
results.failures=failList;
const reportName=process.env.REPORT_NAME||"browser-matrix.json";
writeFileSync(join(outDir,reportName),JSON.stringify(results,null,1));
console.log("SUMMARY "+JSON.stringify({engines:results.engines,loads:results.summary.loads,failures:results.summary.failures,warnings:results.summary.warnings,links:results.links?{checked:results.links.checked,broken:results.links.broken.length}:null,duration_s:results.duration_s}));
process.exitCode=results.summary.failures?1:0;
