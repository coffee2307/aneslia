import type {Metadata} from "next";
import {siteConfig} from "@/lib/constants";
import {publicReleaseDecision} from "@/lib/release/public";
import {publicSeoPaths} from "@/lib/public-seo-paths";
import {brandText,canonicalPage} from "@/lib/seo-policy";
export function createMetadata(title?:string,description=siteConfig.description,path?:string):Metadata{
 const release=publicReleaseDecision();
 const canonical=release.approved?canonicalPage(release.origin,path,publicSeoPaths):undefined;
 const name="Aneslia Studio",fullTitle=title?brandText(title)+" — "+name:name,summary=brandText(description);
 let base:URL;try{base=new URL(release.origin||siteConfig.url);if(!["http:","https:"].includes(base.protocol)||base.username||base.password)throw Error("invalid origin")}catch{base=new URL("http://localhost:3000")}
 const image={url:"/og-aneslia.png",width:1200,height:630,alt:"Aneslia Studio"};
 return {title:fullTitle,description:summary,metadataBase:base,
  alternates:canonical?{canonical}:undefined,
  robots:canonical?{index:true,follow:true}:{index:false,follow:false,noarchive:true},
  openGraph:{title:fullTitle,description:summary,siteName:name,locale:"vi_VN",type:"website",...(canonical?{url:canonical}:{}),images:[image]},
  twitter:{card:"summary_large_image",title:fullTitle,description:summary,images:[image.url]}};
}
