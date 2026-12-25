"use client";
import {useEffect} from "react";
import site from "../data/site.json";
type Section="home"|"work"|"services"|"about"|"contact"|"detail"|"pricing"|"process"|"journal"|"faq"|"booking"|"privacy"|"terms";
export function Site({section="home",basePath="",assetBase="",itemIndex,embedded}:{section?:Section;basePath?:string;assetBase?:string;itemIndex?:number;embedded?:boolean}){useEffect(()=>{const p=new URLSearchParams(location.search);if(!p.has("lang"))p.set("lang","vi");if(section!=="home")p.set("view",section);location.replace((basePath?"/immersive/sora/index.html":"/freight/index.html")+"?"+p.toString())},[section,basePath]);return <main><h1>{site.brand} Freight &amp; Logistics</h1><a href={basePath?"/immersive/sora/index.html":"/freight/index.html"}>Open freight experience</a></main>}
