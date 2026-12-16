import "./athena-template-motion.css";
import "./label-cleanup.css";
import Script from "next/script";
import type {Metadata} from "next";
import site from "../data/site.json";
export const metadata:Metadata={title:"FORMA — Spatial Atelier",description:site.description};
export default function RootLayout({children}:{children:React.ReactNode}){return <html data-athena-standalone="true" lang="vi"><body style={{margin:0}}><Script src="/athena-template-motion.js" strategy="afterInteractive"/><Script src="/athena-label-cleanup.js" strategy="afterInteractive"/>{children}</body></html>;}
