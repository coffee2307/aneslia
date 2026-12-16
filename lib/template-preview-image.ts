import versionMap from "@/data/template-preview-versions.json";
const versions=versionMap as Record<string,string>;
export function getTemplatePreviewSrc(slug:string,language:"vi"|"en"="vi"){
 const webp=versions[slug+"-"+language+"-webp"];
 if(webp)return "/template-previews/"+slug+"-"+language+".webp?v="+encodeURIComponent(webp);
 if(versions[slug+"-"+language]){
  const rev=versions[slug+"-"+language];
  return "/template-previews/"+slug+"-"+language+".jpg"+(rev?"?v="+encodeURIComponent(rev):"");
 }
 const ext=slug==="digital-creators"?".png":".jpg";
 const rev=versions[slug];
 return "/template-previews/"+slug+ext+(rev?"?v="+encodeURIComponent(rev):"");
}
