import CloudAnalytics from "../components/CloudAnalytics";
import type {Metadata, Viewport} from "next";
export const metadata:Metadata={
 title:"Hiven — Raw Honey",
 description:"HIVEN raw honey: a four-scene pinned product story — misty lake hero, ingredients ring, hand presenting the jar and a dark kitchen pedestal."
};
export const viewport:Viewport={width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en">
  <head>
   <link rel="preconnect" href="https://images.higgs.ai" crossOrigin="anonymous"/>
   <link rel="preconnect" href="https://fonts.googleapis.com"/>
   <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap"/>
  </head>
  <body style={{margin:0}}>{children}<CloudAnalytics/></body>
 </html>;
}
