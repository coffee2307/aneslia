"use client";
import site from "../data/site.json";
import hiven from "./hiven.module.css";
import {HivenStory} from "./hiven/HivenStory";
import {HivenAbout,HivenContact} from "./hiven/HivenPages";
export type SiteProps={section?:string;itemIndex?:number;basePath?:string;assetBase?:string;embedded?:boolean};
/** Campaign landing template: SONIQ wireless audio story with full Home, About and Contact pages. */
export function Site({section="home",basePath="",assetBase=""}:SiteProps){
 const brand=site.brand;
 if(section==="about")return <HivenAbout brand={brand} basePath={basePath} assetBase={assetBase}/>;
 if(section==="contact")return <HivenContact brand={brand} basePath={basePath} assetBase={assetBase}/>;
 return <HivenStory brand={brand} basePath={basePath} assetBase={assetBase} className={hiven.root} marker="data-dna04-artifact"/>;
}
