(()=>{"use strict";
window.AnesliaMotionV2=function(canvas,site,onReady){
const sora=site==="sora",count=sora?97:250,ctx=canvas.getContext("2d",{alpha:false}),base=new URL("motion-v2/",location.href),sharpBase=new URL("motion-sharp/",location.href),pages=new Map(),sharpPages=new Map(),sharpBlobs=new Map(),sharpFailed=new Set(),prefetchFailed=new Set();
let m=null,sm=null,edges=null,overview=null,high=null,highPage=-1,highPending=-1,aim=0,drawn=-1,quality="",key="",timer=0,settled=false,loading=0,failed=false,sharpLoading=-1,sharpFetch=-1,dir=1,sourceWidth=0,sourceHeight=0,sharpHits=0,baseHits=0,highFailed=new Set();
async function blob(url){const r=await fetch(url,{cache:"force-cache"});if(!r.ok)throw Error(r.status);return r.blob()}
async function bitmap(b){if(window.createImageBitmap){try{return await createImageBitmap(b)}catch{}}const im=new Image(),u=URL.createObjectURL(b);try{im.src=u;await im.decode();return im}finally{URL.revokeObjectURL(u)}}
async function decode(url){return bitmap(await blob(url))}
decode(new URL("scrub/overview.webp",location.href)).then(im=>{overview=im;onReady()}).catch(()=>{});
if(sora)fetch(new URL("scrub-hd/manifest.json",location.href)).then(r=>r.json()).then(v=>{edges=v.edges;onReady()}).catch(()=>{});
const idx=(i,t)=>Math.min(t.count-1,Math.round(i/t.step)),page=(i,t)=>Math.floor(idx(i,t)/t.per);
const compact=matchMedia("(max-width: 700px)").matches||(navigator.deviceMemory||8)<=4,baseLimit=compact?3:4,sharpLimit=compact?3:4;
function order(t,limit){const p=page(aim,t),n=Math.ceil(t.count/t.per),out=[p];for(let d=1;out.length<Math.min(n,limit)&&d<n;d++){for(const i of [p+dir*d,p-dir*d])if(i>=0&&i<n&&!out.includes(i))out.push(i)}return out.slice(0,limit)}
function trimMap(map,keep){for(const [p,im] of map)if(!keep.has(p)){if(im.close)im.close();map.delete(p)}}
function next(){if(!m||loading||failed||document.hidden)return;const keep=order(m,baseLimit);let i=keep.find(i=>!pages.has(i));if(i===undefined)return;loading=1;decode(new URL("sheet-"+i+".webp",base)).then(im=>{pages.set(i,im);trimMap(pages,new Set(order(m,baseLimit)));onReady()}).catch(()=>{failed=true}).finally(()=>{loading=0;setTimeout(next,30)})}
function sharpOrder(){return sm?order(sm,Math.max(4,sharpLimit)):[]}
function trim(){const keep=new Set(sharpOrder().slice(0,sharpLimit));trimMap(sharpPages,keep);trimMap(sharpBlobs,new Set(order(sm,6)))}
function sharpNext(){if(!sm||sharpLoading!==-1||document.hidden)return;const i=sharpOrder().slice(0,sharpLimit).find(p=>!sharpPages.has(p)&&!sharpFailed.has(p));if(i===undefined)return;sharpLoading=i;
const url=new URL("sheet-"+i+".webp",sharpBase);(sharpBlobs.has(i)?Promise.resolve(sharpBlobs.get(i)):blob(url).then(b=>{sharpBlobs.set(i,b);return b})).then(bitmap).then(im=>{sharpPages.set(i,im);trim();onReady()}).catch(()=>sharpFailed.add(i)).finally(()=>{sharpLoading=-1;setTimeout(sharpNext,12)})}
function prefetch(){if(!sm||sharpFetch!==-1||document.hidden||navigator.connection?.saveData)return;const keep=order(sm,6);const i=keep.find(i=>i!==sharpLoading&&!sharpBlobs.has(i)&&!sharpPages.has(i)&&!sharpFailed.has(i)&&!prefetchFailed.has(i));if(i===undefined)return;sharpFetch=i;blob(new URL("sheet-"+i+".webp",sharpBase)).then(b=>{sharpBlobs.set(i,b);trimMap(sharpBlobs,new Set(order(sm,6))) }).catch(()=>prefetchFailed.add(i)).finally(()=>{sharpFetch=-1;setTimeout(prefetch,120)})}
fetch(new URL("manifest.json",base)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(v=>{m=v;next()}).catch(()=>{failed=true});
fetch(new URL("manifest.json",sharpBase)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(v=>{sm=v;sharpNext();setTimeout(prefetch,300)}).catch(()=>{});
function loadHigh(){const i=aim;if(highPage===i||highPending!==-1||highFailed.has(i)||document.hidden)return;highPending=i;decode(new URL("motion-hd/"+String(i).padStart(3,"0")+".webp",location.href)).then(im=>{if(i!==aim){if(im.close)im.close();return}if(high?.close)high.close();high=im;highPage=i}).catch(()=>{highFailed.add(i)}).finally(()=>{highPending=-1;onReady()})}
function draw(frame,rect){const i=Math.max(0,Math.min(count-1,Math.round(frame)));if(i!==aim||!timer&&!settled){if(i!==aim)dir=i>aim?1:-1;aim=i;settled=false;clearTimeout(timer);timer=setTimeout(()=>{timer=0;settled=true;loadHigh();onReady()},220)}next();sharpNext();if(i!==drawn&&!settled)prefetch();
let im,sw,sh,cols,index,q;if(settled&&highPage!==i)loadHigh();if(settled&&high&&highPage===i){im=high;sw=1920;sh=1080;cols=1;index=0;q="FHD"}
else if(sm){const j=idx(i,sm),p=page(i,sm);im=sharpPages.get(p);if(im){sw=sm.w;sh=sm.h;cols=sm.cols;index=j%sm.per;q="HD"}}
if(!im&&m){const j=idx(i,m),p=page(i,m);im=pages.get(p);if(im){sw=m.w;sh=m.h;cols=m.cols;index=j%m.per;q="M"}}
if(!im&&overview){im=overview;sw=256;sh=144;cols=12;index=i;q="L"}if(!im)return drawn>=0;
const targetW=q==="FHD"?1920:1280,targetH=q==="FHD"?1080:720;let w=targetW,h=targetH;if(!sora&&rect?.width&&rect?.height){const dpr=Math.min(devicePixelRatio||1,2),scale=Math.min(dpr,Math.max(targetW/rect.width,targetH/rect.height),targetW/Math.min(rect.width,rect.height*16/9),targetH/Math.min(rect.height,rect.width*9/16));w=Math.max(1,Math.round(rect.width*scale));h=Math.max(1,Math.round(rect.height*scale));const cap=Math.min(1,targetW/w,targetH/h);w=Math.round(w*cap);h=Math.round(h*cap)}
const k=q+":"+index+":"+i+":"+w+":"+h;if(k===key)return true;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
const sx=(index%cols)*sw,sy=Math.floor(index/cols)*sh,scale=Math.max(w/sw,h/sh),cw=w/scale,ch=h/scale;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(im,sx+(sw-cw)/2,sy+(sh-ch)/2,cw,ch,0,0,w,h);key=k;drawn=i;quality=q;sourceWidth=sw;sourceHeight=sh;if(q==="HD")sharpHits++;else if(q==="M"||q==="L")baseHits++;return true}
return{draw,prime(){next();sharpNext()},invalidate(){key=""},edge(i){return edges?.[Math.max(0,Math.min(96,Math.round(i)))]},stats(){return{ready:drawn>=0||!!overview||pages.size>0,drawn,pages:pages.size,pending:loading+Number(highPending!==-1),quality,width:canvas.width,height:canvas.height,sourceWidth,sourceHeight,sharpHits,baseHits,sharpPages:sharpPages.size,sharpFetched:sharpBlobs.size,buffered:!!m&&pages.size>=Math.min(baseLimit,Math.ceil(m.count/m.per))&&(!sm||sharpPages.size>=Math.min(3,sharpOrder().length))}}}
};
})();