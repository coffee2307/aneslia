import CloudAnalytics from "../components/CloudAnalytics";
import type {Metadata, Viewport} from "next";
export const metadata:Metadata={
 title:"Soniq — Wireless Audio",
 description:"SONIQ wireless headphones: a four-scene pinned product story for a music brand, with full About and Contact pages and rich motion effects."
};
export const viewport:Viewport={width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en">
  <head>
   <link rel="preconnect" href="https://fonts.googleapis.com"/>
   <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap"/>
  </head>
  <body style={{margin:0}}>{children}<CloudAnalytics/></body>
 </html>;
}
