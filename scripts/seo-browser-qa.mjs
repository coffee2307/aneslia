import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {chromium} from 'playwright';
const source=await readFile(new URL('../lib/seo-toolkit.js',import.meta.url),'utf8');
const browser=await chromium.launch({headless:true,...(process.env.SEO_BROWSER_EXECUTABLE?{executablePath:process.env.SEO_BROWSER_EXECUTABLE}:{})});try{
 const p=await browser.newPage({viewport:{width:393,height:852}});const traffic=[];await p.route('**/*',r=>{traffic.push(r.request().url());return r.abort()});
 await p.setContent('<main id="tools"></main>');await p.addScriptTag({content:source.replace(/export function /g,'function ')+'\nmountSeoToolkit(document.getElementById("tools"));'});
 await p.getByLabel('Dán mã nguồn HTML').fill('<title>Example</title><meta name="description" content="Example description"><link rel="canonical" href="https://example.com"><h1>Heading</h1><img src="https://example.net/never-load.png"><iframe src="https://example.net/never-load"></iframe><script>window.bad=true</script>');
 await p.getByRole('button',{name:'Kiểm tra',exact:true}).click();
 assert.ok((await p.locator('.seo-result').innerText()).includes('Cần xem lại: Alt hình ảnh'));
 assert.equal(await p.evaluate(()=>window.bad),undefined);
 assert.equal(traffic.length,0);
 await p.getByLabel('Tiêu đề',{exact:true}).fill('Test <title>');await p.getByLabel('Mô tả',{exact:true}).fill('Example description');await p.getByLabel('URL chính thức').fill('https://example.com/page');await p.getByRole('button',{name:'Tạo mã'}).click();
 const value=await p.getByLabel('Metadata HTML').inputValue();assert.ok(value.includes('&lt;title&gt;'));assert.ok(value.includes('noindex, nofollow'));console.log('PASS mobile-sized browser: local HTML checks, inert content, zero network, escaped metadata');
}finally{await browser.close()}
