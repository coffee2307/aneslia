import type {MetadataRoute} from "next";
import {publicSeoPaths} from "@/lib/public-seo-paths";
import {publicReleaseDecision} from "@/lib/release/public";
import {canonicalPage} from "@/lib/seo-policy";
export default function sitemap():MetadataRoute.Sitemap {
 const gate=publicReleaseDecision();
 if(!gate.approved||!gate.origin)return [];
 return publicSeoPaths.flatMap(path=>{const url=canonicalPage(gate.origin,path,publicSeoPaths);return url?[{url}]:[]});
}
