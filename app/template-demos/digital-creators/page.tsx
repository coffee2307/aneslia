import {redirect} from "next/navigation";

/** The original Vite/React/Three.js website is hosted verbatim under /immersive.
 * No Aneslia chrome, no nested iframe, no reconstruction of the upstream UI.
 * The gallery iframe points directly to the same static website. */
export default async function DigitalCreatorsDemo({searchParams}:{searchParams:Promise<{lang?:string;embed?:string}>}){
 const {lang,embed}=await searchParams;const q=new URLSearchParams();if(lang==="en"||lang==="vi")q.set("lang",lang);if(embed==="1")q.set("embed","1");redirect("/immersive/digital-creators/index.html"+(q.size?"?"+q.toString():""));
}
