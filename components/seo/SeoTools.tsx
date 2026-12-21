"use client";
import {useEffect,useRef} from "react";
import {mountSeoToolkit} from "@/lib/seo-toolkit.js";
export function SeoTools(){const host=useRef<HTMLDivElement>(null);useEffect(()=>{if(host.current)return mountSeoToolkit(host.current)},[]);return <div ref={host}/>}
