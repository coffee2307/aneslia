import {chromium,firefox,webkit} from "playwright";
import fs from "node:fs";
const BASE=process.env.HIVEN_URL||"http://127.0.0.1:3391";
const URL0=BASE+"/template-demos/campaign-landing";
const out={generated:new Date().toISOString(),checks:[],viewports:[],engines:{},errors:[]};
const ok=(name,pass,detail)=>{out.checks.push({name,pass:!!pass,detail});if(!pass)console.log("FAIL",name,JSON.stringify(detail));};
const shots=".artifacts/hiven/screenshots";
fs.mkdirSync(shots,{recursive:true});
const browser=await chromium.launch({args:["--no-sandbox","--disable-gpu","--autoplay-policy=no-user-gesture-required"]});
const ctx=await browser.newContext({viewport:{width:1440,height:900}});
const page=await ctx.newPage();
const consoleErrors=[];const netFails=[];
page.on("pageerror",e=>consoleErrors.push(String(e)));
page.on("console",m=>{if(m.type()==="error")consoleErrors.push(m.text());});
page.on("requestfailed",r=>{if(/higgs|cloudfront|fonts\./.test(r.url()))if(r.failure()?.errorText!=="net::ERR_ABORTED")netFails.push(r.url().slice(0,90)+" "+r.failure()?.errorText);});
const loaded=[];
page.on("response",r=>{if(/images\.higgs\.ai|cloudfront|fonts\.g/.test(r.url()))loaded.push(r.status()+" "+r.url().split("/").pop().slice(0,40));});
await page.goto(URL0+"?embed=1",{waitUntil:"load"});
await page.waitForFunction(()=>!!window.hiven&&!document.documentElement.classList.contains("hiven-intro"),null,{timeout:20000});
const resOk=await page.evaluate(()=>({imgs:[...document.querySelectorAll('[data-hiven-root] img')].every(i=>i.naturalWidth>0),vids:[...document.querySelectorAll('video')].every(v=>v.readyState>=2),fonts:['Outfit','Playfair Display'].every(f=>[...document.fonts].some(x=>x.family.replace(/"/g,'')===f&&x.status==='loaded'))}));
ok("assets-and-fonts",resOk.imgs&&resOk.vids&&resOk.fonts&&netFails.length===0&&loaded.length>=8,{resOk,loaded:loaded.length,netFails});
ok("hook-and-lang",await page.evaluate(()=>window.hiven.state===0&&document.documentElement.lang==="en"&&document.documentElement.classList.contains("hiven-route")),null);
ok("cutout-processed",await page.evaluate(()=>{const j=document.querySelector('img[alt="HIVEN raw honey jar"]');return j.src.startsWith("blob:")&&j.naturalWidth===592&&j.naturalHeight===680;}),null);
const helper=`(()=>{const R=el=>{const r=el.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,left:r.left,top:r.top,right:r.right,bottom:r.bottom};};
const byText=(sel,txt)=>[...document.querySelectorAll(sel)].find(e=>e.textContent.trim()===txt);
const hit=(a,b)=>a.left<b.right-0.5&&a.right>b.left+0.5&&a.top<b.bottom-0.5&&a.bottom>b.top+0.5;
const css=e=>getComputedStyle(e);
window.__h={R,byText,hit,css,
 jar:()=>R(document.querySelector('img[alt="HIVEN raw honey jar"]')),
 hand:()=>R(document.querySelectorAll('[data-hiven-root] > div:first-child > img')[1]),
 nav:()=>R(document.querySelector('nav[aria-label="HIVEN"]')),
 links:()=>[...document.querySelectorAll('nav[aria-label="HIVEN"] a')].map(R),
 chips:()=>["Wild Acacia","Lavender","Honeycomb","Bee Pollen","Bee Resin"].map(n=>{const t=byText("div",n);const wrap=t.parentElement.parentElement.parentElement;const inW=t.parentElement.parentElement;const circle=inW.firstElementChild;return{name:n,wrap:R(wrap),circle:R(circle),inW:R(inW),op:parseFloat(css(inW).opacity)};}),
 rows:()=>["Clean Energy","Soothes Throat","Raw & Unfiltered"].map(n=>{const h=byText("h3",n);const row=h.parentElement.parentElement;return{name:n,rect:R(row),h3:R(h),op:parseFloat(css(row).opacity)};}),
 cta:()=>{const h=[...document.querySelectorAll("h2")].find(e=>e.textContent.includes("FROM THE HIVE"));const a=[...document.querySelectorAll("a")].find(e=>e.textContent.trim()==="Discover");return{h2:R(h),a:R(a),op:parseFloat(css(h).opacity),aop:parseFloat(css(a).opacity),fs:parseFloat(css(h).fontSize),afs:parseFloat(css(a).fontSize)};},
 word:()=>{const w=document.querySelector("h1");const r=R(w);const fs=parseFloat(css(w).fontSize);const range=document.createRange();range.selectNodeContents(w);const rr=range.getBoundingClientRect();return{rect:r,range:{left:rr.left,right:rr.right,top:rr.top,bottom:rr.bottom,w:rr.width,h:rr.height},fs,capTop:r.top+0.2*fs,capBottom:r.top+0.2*fs+0.708*fs};}
};})()`;
const waitReady=async(p,url=URL0+"?embed=1")=>{await p.goto(url,{waitUntil:"load"});await p.waitForFunction(()=>!!window.hiven&&!document.documentElement.classList.contains("hiven-intro"),null,{timeout:25000});};
await page.evaluate(helper);
// intro rise measurement
await page.evaluate(()=>{window.__intro=[];const jar=()=>document.querySelector('img[alt="HIVEN raw honey jar"]');let t0=performance.now();const tick=()=>{const j=jar();if(j){const r=j.getBoundingClientRect();window.__intro.push([performance.now()-t0,r.bottom,r.width]);}if(performance.now()-t0<5000)requestAnimationFrame(tick);};tick();});
const intro=await page.evaluate(async()=>{const start=performance.now();while(document.documentElement.classList.contains("hiven-intro")&&performance.now()-start<6000)await new Promise(r=>requestAnimationFrame(r));const t0=performance.now();const samples=[];while(performance.now()-t0<1900){const r=document.querySelector('img[alt="HIVEN raw honey jar"]').getBoundingClientRect();samples.push([Math.round(performance.now()-t0),r.bottom,r.width]);await new Promise(r=>requestAnimationFrame(r));}return samples;});
const rest=intro[intro.length-1][1];const first=intro[0][1];const offset=(first-rest)/900;const settled=intro.find(s=>Math.abs(s[1]-rest)<0.8)?.[0]??-1;
ok("intro-rise-0.276vh-1600ms",offset>0.24&&offset<0.29&&settled>1100&&settled<1800,{offsetPx:Math.round(first-rest),fraction:+offset.toFixed(3),settledMs:settled});
const word=await page.evaluate(()=>{const w=__h.word();const nav=__h.nav();const s=Math.max(innerWidth/1440,innerHeight/900);const target=Math.min(960*s,0.9*innerWidth);const fl=(innerWidth-1440*s)/2,ft=(innerHeight-900*s)/2;const jar=__h.jar();return{w,nav,jar,target,s,fl,ft};});
ok("wordmark-width-and-nav-clearance",Math.abs(word.w.range.w-word.target)<3&&word.w.capTop>=word.nav.bottom+11.5&&Math.abs(word.w.rect.left+word.w.rect.w/2-720)<2,{range:word.w.range.w,target:word.target,capTop:word.w.capTop,navBottom:word.nav.bottom,fs:word.w.fs});
const k0=Math.abs(word.jar.bottom-(word.ft+490*word.s))<1.5&&Math.abs(word.jar.w-290*word.s)<1.5, k0x=Math.abs((word.jar.left+word.jar.w/2)-(word.fl+720*word.s))<1.5;
ok("K0-jar-on-rock",k0&&k0x,{jar:word.jar,expY:word.ft+490*word.s,expW:290*word.s});
// video loop
const vid=await page.evaluate(async()=>{const vs=[...document.querySelectorAll("video")];const t0=performance.now();const res={start:vs.map(v=>({paused:v.paused,op:v.style.opacity,t:v.currentTime})),cross:null,pause:null};let fadeStart=null,fadeEnd=null,aEnd=null;while(performance.now()-t0<7500){const A=vs[0],B=vs[1];const op=parseFloat(getComputedStyle(B).opacity||"0");if(op>0.05&&fadeStart===null){fadeStart=performance.now()-t0;aEnd=A.duration-A.currentTime;}if(op>0.97&&fadeEnd===null){fadeEnd=performance.now()-t0;}if(fadeEnd!==null&&A.paused){break;}await new Promise(r=>requestAnimationFrame(r));}res.cross={fadeStart,fadeEnd,aRemainingAtFade:aEnd,after:vs.map(v=>({paused:v.paused,op:v.style.opacity,t:v.currentTime}))};return res;});
ok("video-crossfade-loop",vid.start[0].paused===false&&vid.cross.fadeStart!==null&&vid.cross.fadeEnd!==null&&(vid.cross.fadeEnd-vid.cross.fadeStart)>350&&(vid.cross.fadeEnd-vid.cross.fadeStart)<1000&&vid.cross.after[0].paused&&vid.cross.aRemainingAtFade<0.8,vid.cross);
const layers=`(()=>{const byText=(s,t)=>[...document.querySelectorAll(s)].find(e=>e.textContent.trim()===t);const chipWrap=byText("div","Wild Acacia").parentElement.parentElement.parentElement;const ingr=chipWrap.parentElement;const rows=byText("h3","Clean Energy").parentElement.parentElement.parentElement;const bene=rows.parentElement;const h2=[...document.querySelectorAll("h2")].find(e=>e.textContent.includes("FROM THE HIVE"));const scene=h2.parentElement.parentElement;const hero=document.querySelector("[data-hiven-root] > div:first-child > div");window.__L={ingr,bene,scene,hero,chipWrap,rows,h2};})()`;
await page.evaluate(layers);
const tr1=await page.evaluate(async()=>{window.hiven.go(0,true);await new Promise(r=>setTimeout(r,200));const jar=document.querySelector('img[alt="HIVEN raw honey jar"]');const inW=window.__L.chipWrap.firstElementChild;const hero=window.__L.hero;window.hiven.go(1,false);const t0=performance.now();let jarEnd=null,heroEnd=null,chipsOn=null;let lastW=0;while(performance.now()-t0<1700){const r=jar.getBoundingClientRect();const w=r.width;lastW=w;const heroOp=parseFloat(getComputedStyle(hero).opacity);const chipOp=parseFloat(getComputedStyle(window.__L.chipWrap.firstElementChild).opacity);const t=performance.now()-t0;if(heroEnd===null&&heroOp<0.01)heroEnd=Math.round(t);if(chipsOn===null&&chipOp>0.05)chipsOn=Math.round(t);await new Promise(r=>requestAnimationFrame(r));}const finalW=jar.getBoundingClientRect().width;return{finalW,heroEnd,chipsOn};});
// recompute jar settle from separate sampling
const settle1=await page.evaluate(async()=>{window.hiven.go(0,true);await new Promise(r=>setTimeout(r,250));const jar=document.querySelector('img[alt="HIVEN raw honey jar"]');const w0=jar.getBoundingClientRect().width;window.hiven.go(1,false);const t0=performance.now();const s=[];while(performance.now()-t0<1500){s.push([performance.now()-t0,jar.getBoundingClientRect().width]);await new Promise(r=>requestAnimationFrame(r));}const end=s[s.length-1][1];const hit=s.find(x=>Math.abs(x[1]-end)<0.6);return{w0,end:Math.round(end*10)/10,settle:Math.round(hit?hit[0]:-1),grow:end>w0*1.3};});
ok("transition-0to1-jar-1150ms",settle1.grow&&settle1.settle>1000&&settle1.settle<1300,settle1);
ok("transition-0to1-hero-700-chips-after-1000",tr1.heroEnd>600&&tr1.heroEnd<850&&tr1.chipsOn>960&&tr1.chipsOn<1300,tr1);
const tr2=await page.evaluate(async()=>{window.hiven.go(2,true);await new Promise(r=>setTimeout(r,200));window.hiven.go(3,false);const jar=document.querySelector('img[alt="HIVEN raw honey jar"]');const t0=performance.now();const s=[];let ctaOn=null,lightAt=null;while(performance.now()-t0<2000){const r=jar.getBoundingClientRect();const t=performance.now()-t0;s.push([t,r.left+r.width/2,r.bottom,r.width]);const ctaOp=parseFloat(getComputedStyle(window.__L.h2).opacity);if(ctaOn===null&&ctaOp>0.05)ctaOn=Math.round(t);if(lightAt===null&&getComputedStyle(document.querySelector('nav')).color.replace(/ /g,"")==="rgb(246,238,226)")lightAt=Math.round(t);await new Promise(r=>requestAnimationFrame(r));}const end=s[s.length-1];const settle=(idx)=>{const fin=end[idx];const first=s.find(x=>Math.abs(x[idx]-fin)<0.3);return first?Math.round(first[0]):-1;};return{x:settle(1),y:settle(2),w:settle(3),ctaOn,lightAt,end};});
ok("transition-2to3-per-axis-700-1600-cta-1350",tr2.x>480&&tr2.x<900&&tr2.y>1350&&tr2.y<1850&&tr2.w>1300&&tr2.w<1850&&tr2.ctaOn>1330&&tr2.ctaOn<1600&&tr2.lightAt!==null,tr2);
const pause=await page.evaluate(async()=>{const vs=[...document.querySelectorAll("video")];window.hiven.go(1,false);await new Promise(r=>setTimeout(r,1000));const hidden=vs.map(v=>v.paused);window.hiven.go(0,false);await new Promise(r=>setTimeout(r,1100));const back=vs.map(v=>v.paused);return{hidden,back};});
ok("video-pauses-when-hero-hidden",pause.hidden.every(Boolean)&&pause.back.some(p=>p===false),pause);
const st=()=>page.evaluate(()=>window.hiven.state);
await page.evaluate(()=>window.hiven.go(0,true));
await page.mouse.move(700,450);
await page.mouse.wheel(0,120); await page.waitForTimeout(180);
const w1=await st(); await page.mouse.wheel(0,120); await page.waitForTimeout(150);
const w1b=await st(); await page.waitForTimeout(900); await page.mouse.wheel(0,80); await page.waitForTimeout(200);
const w2=await st();
ok("wheel-one-step-and-1000ms-lock",w1===1&&w1b===1&&w2===2,{w1,w1b,w2});
await page.evaluate(()=>window.hiven.go(0,true)); await page.waitForTimeout(100);
await page.mouse.wheel(0,120); await page.waitForTimeout(30); for(let i=0;i<4;i++){await page.mouse.wheel(0,22);await page.waitForTimeout(20);} await page.waitForTimeout(1200);
const inertia=await st();
ok("wheel-inertia-burst-single-step",inertia===1,{inertia});
await page.evaluate(()=>window.hiven.go(0,true)); await page.waitForTimeout(100);
await page.keyboard.press("ArrowDown"); await page.waitForTimeout(120); const k1=await st();
await page.keyboard.press("ArrowDown"); await page.waitForTimeout(120); const k1b=await st();
await page.waitForTimeout(1000); await page.keyboard.press("Space"); await page.waitForTimeout(150); const k2=await st();
ok("keyboard-arrow-space-lock",k1===1&&k1b===1&&k2===2,{k1,k1b,k2});
await page.evaluate(()=>window.hiven.go(0,true)); await page.waitForTimeout(100);
await page.keyboard.press("End"); await page.waitForTimeout(150); const ke=await st();
await page.keyboard.press("Home"); await page.waitForTimeout(150); const kh=await st();
ok("keyboard-home-end-jump",ke===3&&kh===0,{ke,kh});
for(const [label,exp] of [["Products",1],["About",2],["Reviews",2],["Contact",3],["Home",0]]){
 await page.locator('nav[aria-label="HIVEN"] a',{hasText:label}).click(); await page.waitForTimeout(150); const s=await st(); if(s!==exp)ok("nav-link-"+label,false,{got:s,exp});
}
ok("nav-links-jump",true,null);
await page.evaluate(()=>window.hiven.go(3,true)); await page.waitForTimeout(150);
await page.locator("a",{hasText:"Discover"}).click(); await page.waitForTimeout(150);
ok("discover-returns-to-hero",(await st())===0,null);
// resize mid-transition
await page.evaluate(()=>window.hiven.go(0,true)); await page.waitForTimeout(100);
await page.evaluate(()=>window.hiven.go(1,false)); await page.waitForTimeout(300);
await page.setViewportSize({width:1024,height:768}); await page.waitForTimeout(250);
const rs=await page.evaluate(()=>{const vw=innerWidth,vh=innerHeight;const c=Math.min(vw/1440,vh/900);const ul=(vw-1440*c)/2,ut=(vh-900*c)/2;const nav=document.querySelector('nav').getBoundingClientRect();const d=Math.max(44,116*c);const dy=Math.max(0,nav.bottom+6-(ut+196*c-d/2));const jar=document.querySelector('img[alt="HIVEN raw honey jar"]').getBoundingClientRect();return{state:window.hiven.state,expX:vw/2,expW:466*c,expY:ut+1012*c+dy,gotX:jar.left+jar.width/2,gotW:jar.width,gotY:jar.bottom};});
ok("resize-mid-transition-snaps-to-K1",rs.state===1&&Math.abs(rs.gotX-rs.expX)<1.5&&Math.abs(rs.gotW-rs.expW)<1.5&&Math.abs(rs.gotY-rs.expY)<1.5,rs);
await page.setViewportSize({width:1440,height:900}); await page.waitForTimeout(200);
const cleanupBefore=await page.evaluate(()=>({links:document.querySelectorAll('link[data-hiven]').length,cls:document.documentElement.className}));
await page.goto(BASE+"/template-demos/hospitality-booking?embed=1",{waitUntil:"load"}); await page.waitForTimeout(500);
const cleanupAfter=await page.evaluate(()=>({cls:document.documentElement.className,hiven:typeof window.hiven,links:document.querySelectorAll('link[data-hiven]').length,overflow:getComputedStyle(document.documentElement).overflow,lang:document.documentElement.lang}));
ok("cleanup-on-leave-to-other-template",cleanupBefore.links>=2&&!cleanupAfter.cls.includes("hiven-route")&&cleanupAfter.hiven==="undefined"&&cleanupAfter.links===0&&cleanupAfter.overflow!=="hidden",{cleanupBefore,cleanupAfter});
const VPS=[[320,568],[375,667],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080],[2560,1440],[844,390],[667,375],[820,1180],[800,900],[900,1000],[1000,1100]];
const measure=async(p,w,h,tag)=>{
 await p.setViewportSize({width:w,height:h}); await p.waitForTimeout(120);
 await p.evaluate(()=>window.hiven.go(0,true)); await p.waitForTimeout(160);
 const r0=await p.evaluate(()=>{const vw=innerWidth,vh=innerHeight;const links=__h.links();const tops=links.map(l=>l.top);const nav=__h.nav();const w=__h.word();const jar=__h.jar();const probs=[];
  if(Math.max(...tops)-Math.min(...tops)>1)probs.push("nav not one row");
  if(nav.left<-1||nav.right>vw+1||nav.top<-1)probs.push("nav outside");
  for(const l of links){if(l.h<24||l.w<24)probs.push("tap target <24 "+JSON.stringify(l));}
  const fs=parseFloat(getComputedStyle(document.querySelector('nav a')).fontSize);if(fs<11)probs.push("nav font <11");
  if(w.capTop<nav.bottom+11.5)probs.push("wordmark cap near nav "+(w.capTop-nav.bottom));
  if(w.range.left<-1||w.range.right>vw+1)probs.push("wordmark outside");
  if(w.fs<11)probs.push("wordmark font");
  if(jar.left<-1||jar.right>vw+1||jar.top<-1||jar.bottom>vh+1)probs.push("K0 jar outside");
  if(document.documentElement.scrollWidth-document.documentElement.clientWidth>1)probs.push("h-scroll");
  return{probs,wordmarkW:Math.round(w.range.w),jarK0:[Math.round(jar.left),Math.round(jar.top),Math.round(jar.w)],navBottom:Math.round(nav.bottom)};});
 await p.screenshot({path:`${shots}/${tag}-s0.jpg`,type:"jpeg",quality:70});
 await p.evaluate(()=>window.hiven.go(1,true)); await p.waitForTimeout(200);
 const r1=await p.evaluate(()=>{const vw=innerWidth,vh=innerHeight;const nav=__h.nav();const jar=__h.jar();const chips=__h.chips();const probs=[];
  for(const c of chips){if(c.wrap.left<-1||c.wrap.right>vw+1||c.circle.top<-1||c.wrap.bottom>vh+1)probs.push("chip outside "+c.name+" "+JSON.stringify({l:c.wrap.left,r:c.wrap.right,t:c.circle.top,b:c.wrap.bottom}));if(c.op<0.95)probs.push("chip hidden "+c.name);}
  for(let i=0;i<chips.length;i++)for(let j=i+1;j<chips.length;j++)if(__h.hit(chips[i].wrap,chips[j].wrap))probs.push("chip overlap "+chips[i].name+"/"+chips[j].name);
  for(const c of chips){if(__h.hit(c.wrap,nav))probs.push("chip/nav "+c.name);if(__h.hit(c.wrap,jar))probs.push("chip/jar "+c.name);}
  const nm=parseFloat(getComputedStyle(__h.byText("div","Wild Acacia")).fontSize);const bf=parseFloat(getComputedStyle(__h.byText("div","Floral & light")).fontSize);
  if(nm<12)probs.push("chip name font");if(bf<11)probs.push("chip benefit font");
  if(vw/vh<0.9&&jar.bottom<vh-1)probs.push("K1 jar not cropped");
  return{probs,chipFonts:[nm,bf],jarK1:[Math.round(jar.left),Math.round(jar.top),Math.round(jar.w),Math.round(jar.bottom)],maxLabelBottom:Math.round(Math.max(...chips.map(c=>c.wrap.bottom))),jarTopGap:Math.round(Math.min(...chips.map(c=>jar.top-c.wrap.bottom)))};});
 await p.screenshot({path:`${shots}/${tag}-s1.jpg`,type:"jpeg",quality:70});
 await p.evaluate(()=>window.hiven.go(2,true)); await p.waitForTimeout(200);
 const r2=await p.evaluate(()=>{const vw=innerWidth,vh=innerHeight;const nav=__h.nav();const jar=__h.jar();const hand=__h.hand();const rows=__h.rows();const probs=[];
  for(const r of rows){if(r.rect.left<-1||r.rect.right>vw+1||r.rect.top<-1||r.rect.bottom>vh+1)probs.push("row outside "+r.name+" "+JSON.stringify(r.rect));if(r.op<0.95)probs.push("row hidden "+r.name);if(__h.hit(r.rect,nav))probs.push("row/nav "+r.name);if(__h.hit(r.rect,jar))probs.push("row/jar "+r.name);if(__h.hit(r.rect,hand))probs.push("row/hand "+r.name);}
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(__h.hit(rows[i].rect,rows[j].rect))probs.push("row overlap");
  const h3=parseFloat(getComputedStyle(__h.byText("h3","Clean Energy")).fontSize);const pp=parseFloat(getComputedStyle(__h.byText("p","Natural sugars give steady energy that lasts all through the day.")).fontSize);
  if(h3<14)probs.push("row title font");if(pp<11)probs.push("row p font");
  if(jar.left<-1||jar.right>vw+1||jar.top<-1||jar.bottom>vh+1)probs.push("K2 jar outside");
  return{probs,rowFonts:[h3,pp],jarK2:[Math.round(jar.left),Math.round(jar.top),Math.round(jar.bottom)],rowsBottom:Math.round(Math.max(...rows.map(r=>r.rect.bottom))),handTop:Math.round(hand.top)};});
 await p.screenshot({path:`${shots}/${tag}-s2.jpg`,type:"jpeg",quality:70});
 await p.evaluate(()=>window.hiven.go(3,true)); await p.waitForTimeout(200);
 const r3=await p.evaluate(()=>{const vw=innerWidth,vh=innerHeight;const nav=__h.nav();const jar=__h.jar();const c=__h.cta();const probs=[];
  for(const [nm,r,op] of [["tagline",c.h2,c.op],["button",c.a,c.aop]]){if(r.left<-1||r.right>vw+1||r.top<-1||r.bottom>vh+1)probs.push(nm+" outside "+JSON.stringify(r));if(op<0.95)probs.push(nm+" hidden");if(__h.hit(r,nav))probs.push(nm+"/nav");if(__h.hit(r,jar))probs.push(nm+"/jar");}
  if(__h.hit(c.h2,c.a))probs.push("tagline/button overlap");
  if(c.fs<16)probs.push("tagline font");if(c.afs<12)probs.push("button font");if(c.a.h<24||c.a.w<24)probs.push("button tap target");
  if(getComputedStyle(document.querySelector("nav")).color.replace(/ /g,"")!=="rgb(246,238,226)")probs.push("nav not light");
  if(jar.left<-1||jar.right>vw+1||jar.top<-1||jar.bottom>vh+1)probs.push("K4 jar outside");
  return{probs,fonts:[c.fs,c.afs],cta:[Math.round(c.h2.top),Math.round(c.a.bottom)],jarK4:[Math.round(jar.top),Math.round(jar.bottom)]};});
 await p.screenshot({path:`${shots}/${tag}-s3.jpg`,type:"jpeg",quality:70});
 const probs=[...r0.probs.map(x=>"s0:"+x),...r1.probs.map(x=>"s1:"+x),...r2.probs.map(x=>"s2:"+x),...r3.probs.map(x=>"s3:"+x)];
 out.viewports.push({w,h,tag,portrait:w/h<0.9,ratio:+(w/h).toFixed(3),probs,r0,r1,r2,r3});
 ok("viewport-"+tag,probs.length===0,probs);
};
await waitReady(page); await page.evaluate(helper); await page.evaluate(layers);
for(const [w,h] of VPS){ await measure(page,w,h,`${w}x${h}`); }
// touch swipe (CDP)
const tctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const tp=await tctx.newPage(); await waitReady(tp); await tp.evaluate(helper);
const cdp=await tctx.newCDPSession(tp);
const touch=async(y0,y1)=>{await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:195,y:y0}]});for(let i=1;i<=6;i++)await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:195,y:y0+(y1-y0)*i/6}]});await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});};
await touch(600,480); await tp.waitForTimeout(200); const ts1=await tp.evaluate(()=>window.hiven.state);
await tp.waitForTimeout(1100); await touch(600,480); await tp.waitForTimeout(200); const ts2=await tp.evaluate(()=>window.hiven.state);
await tp.waitForTimeout(1100); await touch(480,620); await tp.waitForTimeout(200); const ts3=await tp.evaluate(()=>window.hiven.state);
ok("touch-swipe-forward-back-lock",ts1===1&&ts2===2&&ts3===1,{ts1,ts2,ts3});
await tctx.close();
// direct route: English not translated + template info overlay present is Aneslia chrome
const dctx=await browser.newContext({viewport:{width:1440,height:900}});
const dp=await dctx.newPage(); await dp.addInitScript(()=>{try{localStorage.setItem("aneslia-studio-language","vi");}catch{}});
await waitReady(dp,URL0);
const direct=await dp.evaluate(()=>({lang:document.documentElement.lang,noTranslate:!!document.querySelector("[data-hiven-root]")?.closest("[data-template-no-translate]"),nav:[...document.querySelectorAll("nav[aria-label='HIVEN'] a")].map(a=>a.textContent),overflow:getComputedStyle(document.documentElement).overflow,info:!!document.querySelector("[data-aneslia-demo-info]")}));
ok("direct-route-english-and-overlay",direct.lang==="en"&&direct.noTranslate&&direct.nav.join(",")==="Home,Products,About,Reviews,Contact"&&direct.overflow==="hidden"&&direct.info, direct);
await dp.screenshot({path:`${shots}/direct-1440-s0.jpg`,type:"jpeg",quality:85});
await dp.close(); await dctx.close();
// reduced motion
const rctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:"reduce"});
const rp=await rctx.newPage(); const rerrs=[]; rp.on("pageerror",e=>rerrs.push(String(e)));
await waitReady(rp); await rp.waitForTimeout(1200);
await rp.evaluate(helper);
const red=await rp.evaluate(async()=>{const vids=[...document.querySelectorAll("video")];const jar=document.querySelector('img[alt="HIVEN raw honey jar"]');const before=jar.getBoundingClientRect();const y0=innerHeight;const t0=performance.now();window.hiven.go(1,false);await new Promise(r=>setTimeout(r,80));const s1=window.hiven.state;const t1=Math.round(performance.now()-t0);const jar1=jar.getBoundingClientRect();const ingrOn=document.querySelector("[data-hiven-root] > div:first-child > div:nth-child(2)").className.length>0&&getComputedStyle(document.querySelector("[data-hiven-root] > div:first-child > div:nth-child(2) > div > div")).opacity;await new Promise(r=>setTimeout(r,800));const c=Math.min(innerWidth/1440,innerHeight/900);const ut=(y0-900*c)/2;const nav=document.querySelector("nav").getBoundingClientRect();const d=Math.max(44,116*c);const dy=Math.max(0,nav.bottom+6-(ut+196*c-d/2));return{before:[Math.round(before.bottom)],state:s1,latencyMs:t1,after:[Math.round(jar1.bottom),Math.round(jar1.width)],expK1:[Math.round(ut+1012*c+dy),Math.round(466*c)],ingrOpacity:ingrOn,videos:vids.map(v=>({paused:v.paused,op:v.style.opacity,t:v.currentTime}))};});
ok("reduced-motion-instant-no-video",red.state===1&&red.latencyMs<200&&Math.abs(red.after[0]-red.expK1[0])<2&&Math.abs(red.after[1]-red.expK1[1])<2&&red.videos.every(v=>v.paused&&(v.op===""||v.op==="0"))&&rerrs.length===0,red);
await rctx.close();
// cutout fallback (CORS-less response for jar/hand)
const fctx=await browser.newContext({viewport:{width:1440,height:900}});
const fp=await fctx.newPage(); const rawJar="hf_20261123_061027_50e61758";
await fp.route(/hf_20261123_06102[78]_/,r=>r.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==","base64"),headers:{"access-control-allow-origin":"null"}}));
const ferrs=[]; fp.on("pageerror",e=>ferrs.push(String(e)));
await fp.goto(URL0+"?embed=1",{waitUntil:"load"});
await fp.waitForFunction(()=>!!window.hiven&&!document.documentElement.classList.contains("hiven-intro"),null,{timeout:8000}).catch(()=>{});
const fb=await fp.evaluate(()=>{const j=document.querySelector('img[alt="HIVEN raw honey jar"]');return{ready:!!window.hiven&&!document.documentElement.classList.contains("hiven-intro"),raw:j.src.includes("061027_50e61758"),src:j.src.slice(0,50)};});
ok("cutout-fallback-to-raw-url",fb.ready&&fb.raw&&ferrs.length===0,{fb,ferrs});
await fctx.close(); await ctx.close(); await browser.close();
for(const [name,engine] of [["firefox",firefox],["webkit",webkit]]){
 try{
  const b=await engine.launch(); const errs=[];
  for(const [w,h] of [[1440,900],[390,844]]){
   const c=await b.newContext({viewport:{width:w,height:h}}); const p=await c.newPage();
   p.on("pageerror",e=>errs.push(String(e)));
   await p.goto(URL0+"?embed=1",{waitUntil:"load"});
   await p.waitForFunction(()=>!!window.hiven&&!document.documentElement.classList.contains("hiven-intro"),null,{timeout:30000});
   await p.waitForTimeout(1800);
   const r=await p.evaluate(async()=>{const jar=()=>document.querySelector('img[alt="HIVEN raw honey jar"]');const k0=jar().getBoundingClientRect();const word=document.querySelector("h1").getBoundingClientRect();const st0=window.hiven.state;window.hiven.go(1,false);await new Promise(r=>setTimeout(r,1400));const st1=window.hiven.state;const k1=jar().getBoundingClientRect();window.hiven.go(3,true);await new Promise(r=>setTimeout(r,200));const cta=getComputedStyle([...document.querySelectorAll("h2")].find(e=>e.textContent.includes("FROM THE HIVE"))).opacity;return{st0,st1,k0w:Math.round(k0.width),k0b:Math.round(k0.bottom),k1w:Math.round(k1.width),k1b:Math.round(k1.bottom),wordW:Math.round(word.width),cta:parseFloat(cta),html:document.documentElement.className};});
   await p.screenshot({path:`${shots}/engine-${name}-${w}x${h}.jpg`,type:"jpeg",quality:70});
   const good=r.st0===0&&r.st1===1&&r.k1w>r.k0w&&r.wordW>0&&r.cta>0.9&&r.html.includes("hiven-route");
   out.engines[name+`-${w}x${h}`]={pass:good,detail:r};
   ok(`engine-${name}-${w}x${h}`,good,r);
   await c.close();
  }
  out.engines[name+"-errors"]=errs; ok(`engine-${name}-no-errors`,errs.length===0,errs);
  await b.close();
 }catch(e){out.engines[name+"-launch"]=String(e);ok(`engine-${name}`,false,String(e).slice(0,200));}
}
out.consoleErrors=consoleErrors;
ok("console-no-errors",consoleErrors.length===0,consoleErrors.slice(0,5));
fs.writeFileSync(".artifacts/hiven/validation-report.json",JSON.stringify(out,null,1));
const failed=out.checks.filter(c=>!c.pass);
console.log(JSON.stringify({checks:out.checks.length,failed:failed.map(f=>f.name),viewports:out.viewports.length,engines:Object.keys(out.engines)},null,1));
process.exit(failed.length?1:0);
