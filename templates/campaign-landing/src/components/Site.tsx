"use client";
import site from "../data/site.json";
import hiven from "./hiven.module.css";
import {HivenStory} from "./hiven/HivenStory";
export type SiteProps={section?:string;itemIndex?:number;basePath?:string;assetBase?:string;embedded?:boolean};
/** Campaign landing template: HIVEN raw honey four-scene product story (single page). */
export function Site(_props:SiteProps){
 return <HivenStory brand={site.brand} className={hiven.root} marker="data-dna04-artifact"/>;
}
