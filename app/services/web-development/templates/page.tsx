import {StudioCampaigns} from "@/components/home/StudioCampaigns";
import Link from "next/link";
import {TemplateGallery} from "@/components/templates/TemplateGallery";
import {templates,templateIndustries,templateStyles} from "@/lib/templates";

export const metadata={
 title:"Thư viện mẫu website | Athena Studio",
 description:"Khám phá các website mẫu tương tác theo ngành nghề, phong cách và trải nghiệm. Xem trước trực tiếp trước khi thiết kế riêng."
};

export default function TemplatesPage(){
 return <div className="templates-page dna-library-page library-redesign-v20">
  <StudioCampaigns inLibrary/>
  <section className="library-intro-v20"><div className="container"><div className="library-intro-copy"><span className="library-kicker">ATHENA STUDIO / DESIGN LIBRARY</span><h1>Thư viện website mẫu</h1><p>Khám phá các website demo theo ngành nghề. Chọn một hướng thiết kế, sau đó tùy chỉnh theo bản sắc và nhu cầu của bạn.</p></div><div className="library-intro-aside"><strong>{templates.length.toString().padStart(2,"0")}</strong><span>Website demo tương tác</span><Link href="/contact?service=web-development">Trao đổi ý tưởng →</Link></div></div></section>
  <TemplateGallery templates={templates} industries={templateIndustries} styles={templateStyles}/>
 </div>;
}
