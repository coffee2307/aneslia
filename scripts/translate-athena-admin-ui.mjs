import fs from "node:fs";
const info=JSON.parse(fs.readFileSync(".qa/aneslia-i18n-audit/source.json","utf8"));
const dict=JSON.parse(fs.readFileSync("lib/aneslia-language-en.json","utf8"));
const omit=/components[\\/]templates[\\/]|components[\\/]immersive[\\/]|IndependentIdentityLab|app[\\/]templates[\\/]/;
const keys=Object.entries(info.strings).filter(([s,loc])=>loc.some(v=>!omit.test(v.file))).map(([k])=>k).filter(k=>!dict[k]);
const cachePath=".qa/aneslia-i18n-audit/translated-admin.json";
let cache={};try{cache=JSON.parse(fs.readFileSync(cachePath,"utf8"))}catch{}
const missing=keys.filter(k=>!cache[k]),failures=[];
const marker=i=>"ATHENASENTINEL"+String(i).padStart(4,"0")+"END";
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function translate(items){
 const q=items.map((s,i)=>marker(i)+"\n"+s).join("\n");
 const url="https://translate.googleapis.com/translate_a/single?"+new URLSearchParams({client:"gtx",sl:"vi",tl:"en",dt:"t",q});
 for(let attempt=0;attempt<4;attempt++){
  try{
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
   const response=await fetch(url,{signal:controller.signal});clearTimeout(timeout);
   if(!response.ok)throw Error("HTTP "+response.status);
   const json=await response.json();
   const text=json[0].map(x=>x[0]||"").join("");
   const chunks=text.split(/ATHENASENTINEL(\d{4})END\s*/);
   const results=[];
   for(let p=1;p<chunks.length;p+=2)results[Number(chunks[p])]=(chunks[p+1]||"").trim();
   if(results.length!==items.length||results.some(x=>!x||/ATHENASENTINEL/.test(x)))throw Error("Invalid segment count "+results.length+"/"+items.length);
   return results;
  }catch(e){if(attempt===3)throw e;await pause(700*(attempt+1))}
 }
}
const batches=[];let next=[],bytes=0;
for(const key of missing){
 if(next.length&&(next.length>=8||bytes+key.length>1050)){batches.push(next);next=[];bytes=0}
 next.push(key);bytes+=key.length+30;
}
if(next.length)batches.push(next);
let index=0,completed=0;
async function worker(){
 while(index<batches.length){
  const at=index++,items=batches[at];
  try{
   const translated=await translate(items);
   for(let i=0;i<items.length;i++)cache[items[i]]=translated[i];
   completed+=items.length;
  }catch(e){
   for(const item of items){
    try{cache[item]=(await translate([item]))[0];completed++}
    catch(ee){failures.push({source:item,error:String(ee).slice(0,125)})}
   }
  }
  fs.writeFileSync(cachePath,JSON.stringify(cache,null,2));
  if((at+1)%4===0||at===0)console.log("I18N_BATCH",at+1,"/",batches.length,"completed",completed);
 }
}
console.log("TRANSLATE_START",JSON.stringify({totalKeys:keys.length,missing:missing.length,batches:batches.length}));
await Promise.all([worker(),worker()]);
fs.writeFileSync(cachePath,JSON.stringify(cache,null,2));
console.log("TRANSLATE_RESULT",JSON.stringify({translated:Object.keys(cache).length,failures:failures.slice(0,15)}));
if(failures.length)process.exitCode=1;