"use client";
import {MotionCount} from "@/components/experience/MotionCount";
import {useState} from "react";
import Link from "next/link";
import {getTemplate,templates} from "@/lib/templates";
import {LocalizedTemplateImage} from "@/components/templates/LocalizedTemplateImage";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";
const groups=[
 {id:"featured",label:"Nổi bật",slugs:["creative-studio","modern-corporate","commerce-standard","auto-showroom"]},
 {id:"business",label:"Doanh nghiệp",slugs:["modern-corporate","construction-firm","saas-product","architecture-studio"]},
 {id:"commerce",label:"Bán hàng",slugs:["commerce-standard","mellow-cafe","fashion-archive","pet-store"]},
 {id:"creative",label:"Sáng tạo",slugs:["creative-studio","campaign-landing","architecture-studio","digital-creators"]},
 {id:"lifestyle",label:"Đời sống",slugs:["hospitality-booking","wellness-clinic","property-showcase","education-platform"]}
] as const;
export function HomeTemplateShowcase(){
 const {language}=useAnesliaLanguage();
 const [category,setCategory]=useState<(typeof groups)[number]["id"]>("featured");
 const group=groups.find(item=>item.id===category)??groups[0];
 const items=group.slugs.map(slug=>getTemplate(slug)).filter((x):x is NonNullable<typeof x>=>Boolean(x));
 const href=(item:NonNullable<ReturnType<typeof getTemplate>>)=>{
  const path=item.slug==="saas-product"?"/immersive/qrio/index.html":item.demoPath;
  return path+(path.includes("?")?"&":"?")+"lang="+language;
 };
 return <section className="home-demo-section section-space" id="website-mau" aria-labelledby="home-demo-title">
  <div className="container home-demo-layout">
   <div className="home-demo-intro reveal">

    <h2 id="home-demo-title">Website mẫu</h2>
    <p className="home-demo-lede">Chọn theo ngành nghề, xem demo và ngân sách tham khảo.</p>
    <div className="home-demo-facts"><div><strong><MotionCount value={templates.length}/></strong><span>Mẫu đa ngành</span></div><div><strong><MotionCount value={groups.length}/></strong><span>Nhóm phong cách</span></div></div>
    <Link href="/services/web-development/templates" className="home-demo-all">Xem toàn bộ {templates.length} mẫu <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link>
   </div>
   <div className="home-demo-content">
    <div className="home-demo-filters" role="group" aria-label="Lọc mẫu website">
     {groups.map(g=><button type="button" key={g.id} aria-pressed={category===g.id} onClick={()=>setCategory(g.id)}>{g.label}</button>)}
    </div>
    <div className="home-demo-cards" aria-live="polite">{items.map(item=><article className="home-demo-card" key={item.slug}>
      <Link href={href(item)} className="home-demo-picture" aria-label={"Xem demo "+item.title}>
       <LocalizedTemplateImage slug={item.slug} altVi={"Xem trước website "+item.title} altEn={"Website preview: "+item.title} fill loading="eager" sizes="(max-width:600px) 100vw, (max-width:1100px) 50vw, 33vw" />

      </Link>

      <h3><Link href={href(item)}>{item.title}</Link></h3>
      <p className="athena-demo-estimate">{item.estimatedPrice} · <Link href={"/templates/"+item.slug}>Chi tiết</Link></p>
      <Link className="home-demo-visit" href={href(item)}>Trải nghiệm website <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></Link>
     </article>)}</div>
    <div className="home-demo-footer"><span>Muốn tạo một thiết kế riêng theo thương hiệu?</span><Link href="/contact">Thiết kế cho thương hiệu của bạn</Link></div>
   </div>
  </div>
 </section>;
}
