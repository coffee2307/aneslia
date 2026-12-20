export function canonicalPage(origin:string|null,path:string|undefined,publicPaths:readonly string[]):string|undefined{
 if(!origin||!path||!publicPaths.includes(path)||!path.startsWith("/")||path.startsWith("//")||/[?#\\]/.test(path))return;
 return new URL(path,origin).href;
}
export function brandText(value:string):string{return value.replace(/\bAthena(?=\s+Studio\b|\s+Cloud\b|\s+Foundation\b|\b)/gi,"Aneslia").replace(/Aneslia Foundation/g,"Aneslia Cloud");}
export function safeJsonLd(data:unknown):string{return JSON.stringify(data).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");}
export function seoGraph(origin:string){
 const home=new URL("/",origin).href,organization=home+"#organization",site=home+"#website";
 return {"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":organization,name:"Aneslia",url:home,logo:new URL("/branding/logo-symbol-black.svg",origin).href},{"@type":"WebSite","@id":site,name:"Aneslia Studio",alternateName:"Aneslia",url:home,inLanguage:"vi",publisher:{"@id":organization}}]};
}
