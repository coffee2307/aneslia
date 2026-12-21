import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const origin=process.env.ATHENA_QA_ORIGIN||'http://127.0.0.1:3197';
assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/);
const browser=await chromium.launch({channel:process.platform==='win32'?'chrome':undefined,headless:true});
try{
 for(const [slug,path,selector] of [
 ['SORA','/template-demos/creative-studio?lang=vi','#handlingFilm'],
 ['Mỳ Kayyy','/template-demos/modern-corporate/menu?lang=vi','#foodGrid'],
 ['AVJ','/template-demos/wellness-clinic?lang=vi','#main'],
 ['VELAR','/template-demos/auto-showroom?lang=vi','#main'],
 ]){
  const page=await browser.newPage({viewport:{width:1366,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')||r.request().url().startsWith('blob:')||r.request().url().startsWith('data:')?r.continue():r.abort());
  try{
   const res=await page.goto(origin+path,{waitUntil:'domcontentloaded',timeout:30000});
   assert.equal(res.status(),200,slug);
   assert.ok(page.url().includes('/immersive/'),slug+' hosted route');
   await page.locator(selector).first().waitFor({state:'attached',timeout:25000});
   await page.waitForFunction(()=>document.body.innerText.trim().length>100,{},{timeout:20000});
   assert.ok(await page.locator('meta[name=robots]').first().getAttribute('content').then(v=>v.includes('noindex')),slug);
   if(slug==='Mỳ Kayyy'){
    const search=page.locator('#search');await search.fill('ramen');await page.waitForTimeout(150);
    assert.ok((await page.locator('#foodGrid').innerText()).length>0);
    await search.fill('');
   }
   assert.deepEqual(errors,[],slug+' uncaught page errors');
   console.log('PASS '+slug+' actual hosted static page, content, noindex');
  }finally{await page.close()}
 }
}finally{await browser.close()}
