"use client";
import Image,{type ImageProps} from "next/image";
import {useState} from "react";
/** Screenshots are already compressed and versioned. Serve directly instead of
 * generating resized copies at request time on the small staging server. */
export function PreviewImage({src,fallbackSrc,alt,priority=false,loading,...props}:Omit<ImageProps,"src"|"alt">&{src:string;fallbackSrc:string;alt:string}){
 const [failed,setFailed]=useState(false);
 const [unavailable,setUnavailable]=useState(false);
 if(unavailable)return <span className="athena-preview-unavailable" role="img" aria-label={alt}>Xem giao diện trực tiếp</span>;
 return <Image {...props} src={failed?fallbackSrc:src} alt={alt} unoptimized priority={priority}
 loading={priority?undefined:loading||"lazy"} decoding="async"
 onError={()=>{if(failed||src===fallbackSrc)setUnavailable(true);else setFailed(true);}}/>;
}
