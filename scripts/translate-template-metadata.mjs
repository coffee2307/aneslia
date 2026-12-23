import fs from "node:fs";
const registry=JSON.parse(fs.readFileSync("data/templates.json","utf8"));
const d=JSON.parse(fs.readFileSync("lib/aneslia-language-en.json","utf8"));
const l=JSON.parse(fs.readFileSync("data/template-locales.json","utf8"));
const excluded=new Set(["wellness-clinic","property-showcase","education-platform","pet-store","construction-firm"]);
const vi=s=>/[đĐ]/.test(s)||/[\u0300-\u036F]/.test(s.normalize("NFD"));
const keys=[...new Set(registry.filter(t=>!excluded.has(t.slug)).flatMap(t=>[t.title,t.category,t.industry,t.style,t.purpose,t.description,t.estimatedPrice,t.qualityTier,...t.pages,...t.features]).filter(s=>vi(s)&&!d[s]))];
const generated={};for(const key of keys)if(l.en[key])generated[key]=l.en[key];
const target=keys.filter(key=>!generated[key]);const groups=[];for(let i=0;i<target.length;i+=8)groups.push(target.slice(i,i+8));
const marker=i=>"ATHENAMARKER"+String(i).padStart(4,"0")+"END";
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function ask(items){
 const q=items.map((s,i)=>marker(i)+"\n"+s).join("\n");
 const url="https://translate.googleapis.com/translate_a/single?"+new URLSearchParams({client:"gtx",sl:"vi",tl:"en",dt:"t",q});
 for(let retry=0;retry<4;retry++)try{
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),16000);
  const resp=await fetch(url,{signal:controller.signal});clearTimeout(timer);
  if(!resp.ok)throw Error("HTTP "+resp.status);
  const txt=(await resp.json())[0].map(x=>x[0]||"").join("");
  const parts=txt.split(/ATHENAMARKER(\d{4})END\s*/);
  const out=[];for(let i=1;i<parts.length;i+=2)out[Number(parts[i])]=(parts[i+1]||"").trim();
  if(out.length!==items.length||out.some(x=>!x))throw Error("Bad segment count "+out.length);
  return out;
 }catch(e){if(retry===3)throw e;await delay(500*(retry+1))}
}
let cursor=0;const failed=[];
async function work(){while(cursor<groups.length){const at=cursor++,items=groups[at];
 try{const translations=await ask(items);for(let i=0;i<items.length;i++)generated[items[i]]=translations[i];}
 catch(e){for(const key of items)try{generated[key]=(await ask([key]))[0]}catch(err){failed.push({key,error:String(err)})}}
 console.log("REGISTRY_TRANSLATE",at+1,"/",groups.length);
}}
await Promise.all([work(),work()]);
const reviewed={
 "Thương mại điện tử":"E-commerce",
 "Chi tiết dự án":"Project Details",
 "Chuyên môn":"Expertise",
 "Bố cục dự án bất đối xứng":"Asymmetrical Project Layout",
 "Trang chi tiết có thông tin rõ":"Detailed Pages with Clear Information",
 "Website demo nhiều trang với điều hướng desktop/mobile":"Multipage Demo with Desktop and Mobile Navigation",
 "Trang chi tiết, biểu mẫu tương tác và footer đầy đủ":"Detailed Pages, Interactive Forms and Complete Footer",
 "Trải nghiệm trong popup hoặc mở toàn màn hình":"Explore in a Popup or Full Screen",
 "Trưng bày sản phẩm và dẫn tới nền tảng thanh toán":"Showcase Products and Direct Shoppers to Checkout",
 "Bố cục dự án bất đối xứng":"Asymmetrical Project Layout",
 "Lời kêu gọi tư vấn rõ ràng":"Clear Consultation Call to Action",
 "Có thể kết nối Shopify hoặc backend riêng sau khi chốt phạm vi":"Shopify or Custom Backend Integration Can Be Scoped",
 "Kể câu chuyện bộ sưu tập và bán sản phẩm":"Tell the Collection Story and Sell Products"
};
Object.assign(generated,reviewed);
for(const [k,v] of Object.entries(generated))if(!d[k])d[k]=v;
fs.writeFileSync("lib/aneslia-language-en.json",JSON.stringify(d,null,2)+"\n");
fs.writeFileSync(".qa/aneslia-i18n-audit/template-metadata.json",JSON.stringify({generated,failed},null,2));
console.log("TEMPLATE_DETAILS_TRANSLATED",JSON.stringify({keys:keys.length,generated:Object.keys(generated).length,failed:failed.length,totalDict:Object.keys(d).length}));
if(failed.length)process.exitCode=1;
