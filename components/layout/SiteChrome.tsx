"use client";
import type {ReactNode} from "react";
import {usePathname} from "next/navigation";
import {MotionIntro} from "@/components/experience/MotionIntro";
import {CinematicMotion} from "@/components/experience/CinematicMotion";
import {AdvancedMotion} from "@/components/experience/AdvancedMotion";
import {StudioScrollEffects} from "@/components/experience/StudioScrollEffects";
import {Navbar} from "@/components/layout/Navbar";
import {AuthSessionProvider} from "@/components/auth/AuthSessionProvider";
import {Footer} from "@/components/layout/Footer";
import {ContactDock} from "@/components/layout/ContactDock";
import {TemplateLocaleBridge} from "@/components/templates/TemplateLocaleBridge";
import {TemplateExperienceInfo} from "@/components/templates/TemplateExperienceInfo";
import {AthenaLanguageProvider} from "@/components/i18n/AthenaLanguageProvider";

export function SiteChrome({children}:{children:ReactNode}){
 const pathname=usePathname();
 const isAuthenticationPage=pathname==="/login"||pathname==="/signup"||pathname==="/forgot-password";
 if(pathname.startsWith("/template-demos/")){
  return <TemplateLocaleBridge key={pathname} slug={pathname.split("/")[2]}><main key={pathname} id="main-content" className="template-demo-main athena-route-enter">{children}<TemplateExperienceInfo slug={pathname.split("/")[2]}/></main></TemplateLocaleBridge>;
 }
 if(isAuthenticationPage){
  return <AthenaLanguageProvider><AuthSessionProvider>
   <div className="athena-site-shell"><Navbar/>
   <main key={pathname} id="main-content" className="athena-auth-main athena-route-enter">{children}</main></div>
  </AuthSessionProvider></AthenaLanguageProvider>;
 }
 return <AthenaLanguageProvider><AuthSessionProvider>
  <div className="athena-site-shell"><Navbar/>
  <main key={pathname} id="main-content" className="athena-route-enter">{children}</main>
  <ContactDock/>
  <Footer/>
  <StudioScrollEffects/><AdvancedMotion/><CinematicMotion/><MotionIntro/>
  </div>
 </AuthSessionProvider></AthenaLanguageProvider>;
}
