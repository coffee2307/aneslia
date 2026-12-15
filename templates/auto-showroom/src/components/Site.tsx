"use client";
import {useEffect} from "react";
type Props={section?:"home"|"work"|"services"|"about"|"contact"|"detail";itemIndex?:number;basePath?:string;embedded?:boolean;assetBase?:string};
export function Site({section="home",itemIndex=1,basePath="",embedded}:Props){useEffect(()=>{const p=new URLSearchParams(location.search);if(!p.has("lang"))p.set("lang","vi");if(section!=="home")p.set("view",section);if(section==="detail")p.set("item",String(itemIndex));if(embedded)p.set("embed","1");location.replace((basePath?"/immersive/velar/index.html":"/velar/index.html")+"?"+p.toString())},[section,itemIndex,basePath,embedded]);return <main><h1>VELAR R</h1><a href={basePath?"/immersive/velar/index.html":"/velar/index.html"}>Open configurator</a></main>}
