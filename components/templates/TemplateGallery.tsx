"use client";
import {useCallback,useMemo,useState} from "react";
import Link from "next/link";
import translations from "@/lib/athena-language-en.json";
import type {Template} from "@/lib/templates";
import {TemplatePreview} from "@/components/templates/TemplatePreview";
import {TemplateDemoModal} from "@/components/templates/TemplateDemoModal";
import {useAnesliaLanguage} from "@/components/i18n/AnesliaLanguageProvider";

export function TemplateGallery({templates,industries,styles}:{templates:Template[];industries:string[];styles:string[]}){
 const {language}=useAnesliaLanguage();
 const [query,setQuery]=useState("");
 const [group,setGroup]=useState("all");
 const [advanced,setAdvanced]=useState(false);
 const t=(vi:string,en:string)=>language==="en"?en:vi;
 const groups=[["all","Tất cả","All"],["commerce","Cửa hàng & F&B","Stores & F&B"],["business","Doanh nghiệp","Business"],["creative","Sáng tạo & thương hiệu","Creative & brands"],["digital","Giáo dục & công nghệ","Education & tech"]] as const;
 const groupFor=(item:Template)=>["commerce","fashion","hospitality","petshop","automotive"].includes(item.variant)?"commerce":["corporate","architecture","wellness","property","construction","industrial"].includes(item.variant)?"business":["education","saas","immersive"].includes(item.variant)?"digital":"creative";

 const [industry,setIndustry]=useState("Tất cả ngành");
 const [style,setStyle]=useState("Tất cả phong cách");
 const [sort,setSort]=useState("recommended");
 const [selected,setSelected]=useState<Template|null>(null);
 const closeDemo=useCallback(()=>setSelected(null),[]);
 const visible=useMemo(()=>{
  const term=query.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d");
  const normalize=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d");
  const filtered=templates.filter(item=>
   (group==="all"||groupFor(item)===group)&&
   (industry==="Tất cả ngành"||item.industry===industry)&&
   (style==="Tất cả phong cách"||item.style===style)&&
   (!term||normalize([item.title,item.category,item.industry,item.style,item.purpose,...item.tags].flatMap(v=>[v,(translations as Record<string,string>)[v]||""]).join(" ")).includes(term))
  );
  return sort==="name"?[...filtered].sort((a,b)=>a.title.localeCompare(b.title,"vi")):filtered;
 },[templates,query,industry,style,sort,group]);
 const openExperience=(item:Template)=>{
  if(window.matchMedia("(max-width: 760px)").matches){
   const path=item.slug==="digital-creators"?"/immersive/digital-creators/index.html":item.slug==="saas-product"?"/immersive/qrio/index.html":item.demoPath;
   window.location.assign(path+(path.includes("?")?"&":"?")+"lang="+language);
   return;
  }
  setSelected(item);
 };
 const clear=()=>{setGroup("all");setQuery("");setIndustry("Tất cả ngành");setStyle("Tất cả phong cách");setSort("recommended");};
 return <section id="template-collection" className="templates-catalog library-v20" aria-label="Danh sách các mẫu website">
  <div className="templates-catalog-heading"><div><h2>{t("Khám phá các mẫu","Explore the collection")}</h2></div><p>{t("Chọn một mẫu để trải nghiệm trực tiếp. Mọi thiết kế đều có thể tùy chỉnh theo thương hiệu của bạn.","Explore a live demo. Every design can be tailored to your brand.")}</p></div>
  <div className="library-toolbar">
   <div className="library-groups" aria-label={t("Nhóm website","Website categories")}>{groups.map(([id,vi,en])=><button key={id} type="button" aria-pressed={group===id} onClick={()=>{setGroup(id);setIndustry("Tất cả ngành");setStyle("Tất cả phong cách");}}>{t(vi,en)}</button>)}</div>
   <div className="library-search-row"><label className="library-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input type="search" aria-label={t("Tìm kiếm mẫu","Search templates")} placeholder={t("Tìm theo tên, ngành nghề...","Search by name or industry...")} value={query} onChange={event=>setQuery(event.target.value)}/></label><button className="library-filter-toggle" type="button" aria-expanded={advanced} aria-controls="library-advanced" onClick={()=>setAdvanced(v=>!v)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="10" cy="18" r="2" fill="white"/></svg>{t("Bộ lọc","Filters")}</button></div>
   <div id="library-advanced" className="library-advanced" data-open={advanced} inert={!advanced}><div className="template-filters" aria-label={t("Lọc mẫu website","Filter templates")}>
    <label>{t("Ngành nghề","Industry")}<select value={industry} onChange={event=>setIndustry(event.target.value)}><option value="Tất cả ngành">{t("Tất cả ngành","All industries")}</option>{industries.map(item=><option key={item} value={item}>{item}</option>)}</select></label>
    <label>{t("Phong cách","Style")}<select value={style} onChange={event=>setStyle(event.target.value)}><option value="Tất cả phong cách">{t("Tất cả phong cách","All styles")}</option>{styles.map(item=><option key={item} value={item}>{item}</option>)}</select></label>
    <label>{t("Sắp xếp","Sort")}<select value={sort} onChange={event=>setSort(event.target.value)}><option value="recommended">{t("Đề xuất của Aneslia","Aneslia selection")}</option><option value="name">A–Z</option></select></label>
   </div></div>
  </div>
  <div className="templates-results"><p aria-live="polite"><strong>{visible.length}</strong> {t("mẫu website","website templates")}</p>{(group!=="all"||query||industry!=="Tất cả ngành"||style!=="Tất cả phong cách")&&<button type="button" onClick={clear}>Xóa bộ lọc ×</button>}</div>
  {visible.length?<div className="template-grid">{visible.map(item=><article className="template-card" key={item.slug} data-template={item.slug} data-presentation="standard">
   <button type="button" className="template-card-preview" aria-label={"Trải nghiệm website "+item.title} onClick={()=>openExperience(item)}><TemplatePreview template={item} language={language}/><span className="template-preview-badge">{t("XEM DEMO","VIEW DEMO")}</span></button>
   <div className="template-card-content"><div className="template-card-meta">{item.slug==="mellow-cafe"&&<span className="library-new">{t("Mới","New")}</span>}</div><h3>{item.title}</h3><p>{item.description}</p><div className="template-card-footer"><span className="library-card-price">{t("Chi phí tham khảo","Estimated cost")}: <strong>{language==="en"?item.estimatedPrice.replace(/,/g,".").replace(" triệu đồng"," million VND"):item.estimatedPrice}</strong></span><button type="button" onClick={()=>openExperience(item)}>{t("Xem website","View website")} <span aria-hidden="true"><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span></button></div></div>
  </article>)}</div>:<div className="template-empty"><h2>Không tìm thấy mẫu phù hợp.</h2><p>Thử một ngành khác hoặc xóa bộ lọc để xem toàn bộ thư viện.</p><button type="button" onClick={clear}>Hiển thị tất cả</button></div>}
  <div className="template-personalize-note"><div><strong>Điểm khởi đầu cho một website riêng.</strong><span>Aneslia điều chỉnh bố cục, nhận diện, nội dung và tính năng theo mục tiêu thực tế — không giao sản phẩm sao chép máy móc từ bản demo.</span></div><Link className="library-idea-cta" href="/contact?service=web-development">Trao đổi ý tưởng <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link></div>
  <TemplateDemoModal template={selected} onClose={closeDemo} language={language}/>
 </section>;
}
