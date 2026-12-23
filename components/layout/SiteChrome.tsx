"use client";
import type {ReactNode} from "react";
import {usePathname} from "next/navigation";
import {Navbar} from "@/components/layout/Navbar";
import {AuthSessionProvider} from "@/components/auth/AuthSessionProvider";
import {Footer} from "@/components/layout/Footer";
import {ContactDock} from "@/components/layout/ContactDock";
import {ExperienceEffects} from "@/components/experience/ExperienceEffects";
import {PageTransition} from "@/components/experience/PageTransition";
import {AnesliaPointerResponse} from "@/components/experience/AnesliaPointerResponse";
import {TemplateLocaleBridge} from "@/components/templates/TemplateLocaleBridge";
import {TemplateExperienceInfo} from "@/components/templates/TemplateExperienceInfo";
import {AnesliaLanguageProvider} from "@/components/i18n/AnesliaLanguageProvider";

export function SiteChrome({children}:{children:ReactNode}){
 const pathname=usePathname();
 const isAuthenticationPage=pathname==="/login"||pathname==="/signup"||pathname==="/forgot-password";
 if(pathname.startsWith("/template-demos/")){
  return <TemplateLocaleBridge slug={pathname.split("/")[2]}><main id="main-content" className="template-demo-main">{children}<TemplateExperienceInfo slug={pathname.split("/")[2]}/></main></TemplateLocaleBridge>;
 }
 if(isAuthenticationPage){
  return <AnesliaLanguageProvider><AuthSessionProvider>
   <Navbar/>
   <main id="main-content" className="aneslia-auth-main">{children}</main>
  </AuthSessionProvider></AnesliaLanguageProvider>;
 }
 return <AnesliaLanguageProvider><AuthSessionProvider>
  <Navbar/>
  <main id="main-content"><PageTransition>{children}</PageTransition></main>
  <Footer/>
  <ContactDock/>
  <ExperienceEffects/>
  <AnesliaPointerResponse/>
 </AuthSessionProvider></AnesliaLanguageProvider>;
}
