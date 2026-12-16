"use client";
import {useCallback,useState} from "react";
import {WorldScene} from "@/components/immersive/WorldScene";
export function VelarInlineModel(){
 const [fallback,setFallback]=useState(false);
 const onFallback=useCallback(()=>setFallback(true),[]);
 return <div className="velar-inline-model" data-model-status={fallback?"fallback":"active"} aria-label="McLaren P1 model">{!fallback&&<WorldScene slug="auto-showroom" preset={0} scrollRootId="velar-inline-track" onRequestFallback={onFallback}/>}</div>;
}
