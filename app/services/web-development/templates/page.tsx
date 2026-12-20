import {StudioCampaigns} from "@/components/home/StudioCampaigns";
import Link from "next/link";
import {TemplateGallery} from "@/components/templates/TemplateGallery";
import {templates,templateIndustries,templateStyles} from "@/lib/templates";

import {createMetadata} from "@/lib/metadata";
export const metadata=createMetadata(
 "Thư viện mẫu website",
 "Khám phá các website mẫu tương tác theo ngành nghề, phong cách và trải nghiệm. Xem trước trực tiếp trước khi thiết kế riêng.",
 "/services/web-development/templates");

export default function TemplatesPage(){
 return <div className="templates-page dna-library-page library-redesign-v20">
  <StudioCampaigns inLibrary/>
  <section className="library-intro-v20"><div className="container"><div className="library-intro-copy"><h1>Thư viện website mẫu</h1><p>Khám phá các website demo theo ngành nghề. Chọn một hướng thiết kế, sau đó tùy chỉnh theo bản sắc và nhu cầu của bạn.</p></div><div className="library-intro-aside"><strong>{templates.length.toString().padStart(2,"0")}</strong><span>Website demo tương tác</span><Link href="/contact?service=web-development">Trao đổi ý tưởng <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link></div></div></section>
  <TemplateGallery templates={templates} industries={templateIndustries} styles={templateStyles}/>
 </div>;
}
