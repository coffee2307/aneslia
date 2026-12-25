import {chromium} from "playwright";
import fs from "node:fs";
import {createHash} from "node:crypto";
const URL0=(process.env.HIVEN_URL||"http://127.0.0.1:3391")+"/template-demos/campaign-landing?embed=1";
const b=await chromium.launch({args:["--no-sandbox","--disable-gpu"]});
const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto(URL0,{waitUntil:"load"});
await p.waitForFunction(()=>!!window.hiven&&!document.documentElement.classList.contains("hiven-intro"),null,{timeout:25000});
await p.waitForTimeout(2200);
const shots=[];
for(const n of [0,1,2,3]){
 await p.evaluate(n=>window.hiven.go(n,true),n);
 await p.waitForTimeout(1800);
 const file=`.artifacts/hiven/screenshots/cover-s${n}.jpg`;
 await p.screenshot({path:file,type:"jpeg",quality:92});
 shots.push(file);
}
await p.setViewportSize({width:390,height:844});
await p.evaluate(()=>window.hiven.go(0,true));
await p.waitForTimeout(1800);
await p.screenshot({path:".artifacts/hiven/screenshots/cover-mobile.jpg",type:"jpeg",quality:92});
await b.close();
for(const name of ["campaign-landing.jpg","campaign-landing-vi.jpg","campaign-landing-en.jpg"])fs.copyFileSync(shots[0],"public/template-previews/"+name);
const versions=JSON.parse(fs.readFileSync("data/template-preview-versions.json","utf8"));
for(const key of ["campaign-landing","campaign-landing-vi","campaign-landing-en"]){const bytes=fs.readFileSync("public/template-previews/"+key+".jpg");versions[key]=createHash("sha256").update(bytes).digest("hex").slice(0,16);console.log(key,bytes.length,versions[key]);}
fs.writeFileSync("data/template-preview-versions.json",JSON.stringify(versions,null,2)+"\n");
const gallery=["cover-s0.jpg","cover-s1.jpg","cover-s2.jpg","cover-s3.jpg","cover-mobile.jpg"];
fs.mkdirSync("public/template-demos/campaign-landing",{recursive:true});
gallery.forEach((f,i)=>{const dst="public/template-demos/campaign-landing/image-"+(i+1)+".jpg";fs.copyFileSync(".artifacts/hiven/screenshots/"+f,dst);console.log(dst,fs.statSync(dst).size);});
const tplCovers=["cover-hero.jpg","cover-ingredients.jpg","cover-benefits.jpg","cover-scene.jpg"];
tplCovers.forEach((f,i)=>{const dst="templates/campaign-landing/public/images/"+f;fs.copyFileSync(shots[i],dst);console.log(dst,fs.statSync(dst).size);});
