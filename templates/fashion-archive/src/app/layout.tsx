import "./athena-template-motion.css";
import "./label-cleanup.css";
import Script from "next/script";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./atelier-foundation.css";
import type {Metadata} from "next";
import site from "../data/site.json";
export const metadata:Metadata={title:site.title,description:site.description};
export default function RootLayout({children}:{children:React.ReactNode}){return <html data-athena-standalone="true" lang="vi"><body style={{margin:0}}><Script src="/athena-template-motion.js" strategy="afterInteractive"/><Script src="/athena-label-cleanup.js" strategy="afterInteractive"/>{children}</body></html>;}
