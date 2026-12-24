/* HIVEN exact asset URLs (never re-hosted) and browser cutout clean-up. */
const HF="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F";
export const ASSETS={
 hero:HF+"hf_20261123_060932_bb1e06e4-8bd5-45a0-b4a4-24854cffb528.png&w=2048&q=85",
 video:"https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261123_070127_46bf2fe6-4037-462d-aa6a-55d52b357a2d.mp4",
 scene:HF+"hf_20261123_060933_bddedf90-ba56-477b-9c32-901bc025bdb0.png&w=2048&q=85",
 jar:HF+"hf_20261123_061027_50e61758-34cf-4e20-b115-380d40ae9a87.png&w=1024&q=85",
 hand:HF+"hf_20261123_061028_dd300bd1-4172-4809-abac-c1b9e7660381.png&w=1024&q=85",
 sheet1:HF+"hf_20261123_060932_f7a02a74-f897-4398-b9ab-96ef9898e8bc.png&w=1024&q=85",
 sheet2:HF+"hf_20261123_060932_90850cb3-1ec6-4622-b548-a8ca88dd30f0.png&w=1024&q=85"
};
export const FONT_CSS="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap";
export const JAR_CROP={x:214,y:158,w:592,h:680};
export const HAND_CROP={x:0,y:240,w:858,h:262};
export const JAR_R=680/592;
export const HAND_R=262/858;
export type Cutout={url:string;blobUrl:string|null};
function loadImage(url:string,cors:boolean):Promise<HTMLImageElement>{
 return new Promise((resolve,reject)=>{
  const img=new Image();
  if(cors)img.crossOrigin="anonymous";
  img.decoding="async";
  img.onload=()=>resolve(img);
  img.onerror=()=>reject(new Error("image load failed"));
  img.src=url;
 });
}
export async function processCutout(url:string,crop:{x:number;y:number;w:number;h:number}):Promise<Cutout>{
 try{
  const img=await loadImage(url,true);
  const w=crop.w,h=crop.h;
  const canvas=document.createElement("canvas"); canvas.width=w; canvas.height=h;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx)throw new Error("no 2d context");
  ctx.drawImage(img,crop.x,crop.y,w,h,0,0,w,h);
  const image=ctx.getImageData(0,0,w,h);
  const data=image.data,n=w*h;
  let alpha=new Float32Array(n);
  for(let i=0;i<n;i++)alpha[i]=data[i*4+3];
  const erode=(src:Float32Array)=>{
   const out=new Float32Array(n);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,c=src[i];
    const l=x>0?src[i-1]:c,r=x<w-1?src[i+1]:c,u=y>0?src[i-w]:c,d=y<h-1?src[i+w]:c;
    out[i]=Math.min(c,l,r,u,d);
   }
   return out;
  };
  alpha=erode(erode(alpha));
  const feather=(src:Float32Array)=>{
   const out=new Float32Array(n);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,c=src[i];
    let sum=4*c,count=4;
    if(x>0){sum+=src[i-1];count++;}
    if(x<w-1){sum+=src[i+1];count++;}
    if(y>0){sum+=src[i-w];count++;}
    if(y<h-1){sum+=src[i+w];count++;}
    out[i]=sum/count;
   }
   return out;
  };
  alpha=feather(alpha);
  for(let i=0;i<n;i++)data[i*4+3]=Math.max(0,Math.min(255,Math.round(alpha[i])));
  ctx.putImageData(image,0,0);
  const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/webp",0.92));
  if(!blob)throw new Error("webp encode failed");
  const blobUrl=URL.createObjectURL(blob);
  return {url:blobUrl,blobUrl};
 }catch{
  return {url,blobUrl:null};
 }
}
