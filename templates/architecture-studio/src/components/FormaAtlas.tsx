"use client";
import Link from "next/link";
import {useState} from "react";
import {projects,services,stages,imagePath} from "./FormaContent";
import s from "./FormaAtlas.module.css";
type Section="work"|"services"|"about"|"contact"|"detail";
const palette=[
 {name:"Limestone",material:"#d0c8b5",texture:"A softly textured mineral surface, bringing a sense of permanence to a room.",index:"01 / STONE",image:3},
 {name:"Oak",material:"#9c7856",texture:"Natural grain and warmth soften the meeting of architectural planes.",index:"02 / TIMBER",image:1},
 {name:"Concrete",material:"#a9a9a0",texture:"A restrained material that gives clarity to structure, form and light.",index:"03 / MINERAL",image:10},
 {name:"Glass",material:"#adbfbc",texture:"Transparency creates a visual connection between the interior and landscape.",index:"04 / LIGHT",image:8}
];
export function FormaAtlas({section,itemIndex=1,basePath,assetBase}:{section:Section;itemIndex?:number;basePath:string;assetBase:string;images:string[]}){
 const [material,setMaterial]=useState(0);
 const [filter,setFilter]=useState("All");
 const [brief,setBrief]=useState({type:"Private residence",size:"",goal:""});
 const [review,setReview]=useState(false);
 const img=(i:number)=>imagePath(assetBase,i);
 const to=(p:string)=>basePath+p;
 const chosen=projects[Math.max(0,Math.min(projects.length-1,itemIndex-1))];
 if(section==="work")return <section className={s.atlas}>

  <div className={s.intro}><h1>Selected<br/>works.</h1><p>A collection of spatial ideas, from private residences to intimate interiors. Each study considers the relationship between material, light and everyday life.</p></div>
  <div className={s.filters} role="group" aria-label="Filter projects">{["All","Private residence","Interior architecture"].map(x=><button key={x} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div>
  <div className={s.projects}>{projects.filter(x=>filter==="All"||x.category===filter).map(x=><Link key={x.name} className={s.project} href={to("/work/"+(projects.indexOf(x)+1))}><figure><img src={img(x.image)} alt={x.name+" architectural reference"}/></figure><div><h2>{x.name}</h2><p>{x.caption}</p><p>{x.category}</p><b>View project <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></b></div></Link>)}</div>
  <p className={s.disclaimer}>Concept studies illustrated with independent reference photography; not completed commissions.</p>
 </section>;
 if(section==="detail")return <article className={s.caseStudy}>
  <div className={s.topline}><Link href={to("/work")}><svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M19 12H5m6-6-6 6 6 6"/></svg> All projects</Link></div>
  <div className={s.caseIntro}><div><small>{chosen.category}</small><h1>{chosen.name}</h1><p>{chosen.caption}</p></div><aside><b>DESIGN INTENT</b><p>{chosen.idea}</p><span>Concept study, not a completed commission.</span></aside></div>
  <figure className={s.caseImage}><img src={img(chosen.image)} alt={chosen.name+" architectural reference"}/></figure>
  <div className={s.caseBottom}><div><h2>Light, material<br/>and proportion.</h2></div><p>{chosen.idea}</p></div>
  <div className={s.detailGallery}><figure><img src={img(chosen.detail)} alt="Architectural reference" loading="lazy"/></figure><figure><img src={img(chosen.interior)} alt="Interior reference" loading="lazy"/></figure></div>
  <div className={s.nextProject}><Link href={to("/work/"+(itemIndex%projects.length+1))}>Next project <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link><Link href={to("/contact")}>Start a project</Link></div>
  <p className={s.disclaimer}>Reference photographs illustrate the design direction; they do not depict an executed FORMA project.</p>
 </article>;
 if(section==="services")return <section className={s.lab}>

  <div className={s.labHead}><h1>Form follows<br/>feeling.</h1><p>We approach each brief as a unique relationship between place, people and materials.</p></div>
  <div className={s.serviceGrid}>{services.map((x,i)=><article key={x.name}><img src={img(x.image)} alt="" loading="lazy"/><h2>{x.name}</h2><p>{x.desc}</p></article>)}</div>
  <div className={s.labHead}><h1>Material<br/>language.</h1><p>Explore a conceptual palette and how different finishes influence the character of a space.</p></div>
  <div className={s.labStage}><div className={s.materialPhoto}><img src={img(palette[material].image)} alt={palette[material].name+" design reference"}/><div className={s.swatch} style={{background:palette[material].material}}><strong>{palette[material].name}</strong></div></div><div className={s.materialControl}><p>MATERIAL PALETTE</p>{palette.map((x,i)=><button key={x.name} onClick={()=>setMaterial(i)} aria-pressed={material===i}><span style={{background:x.material}}/><strong>{x.name}</strong></button>)}<blockquote>{palette[material].texture}</blockquote></div></div>
 </section>;
 if(section==="about")return <section className={s.studio}>

  <div className={s.studioTitle}><h1>Thoughtful spaces.<br/>Enduring forms.</h1><div><p>We are interested in the quiet details that shape the experience of architecture: the movement of light, the texture of a wall, the moment of transition between inside and out.</p><p>FORMA is an illustrative studio concept within the Athena Studio template collection.</p></div></div>
  <img className={s.aboutImage} src={img(10)} alt="Contemporary architectural reference"/>
  <div className={s.thesis}>{stages.map(([n,name,desc])=><div key={n}><h2>{name}</h2><p>{desc}</p></div>)}</div>
  <Link className={s.studioCta} href={to("/contact")}>Start a project <svg className="athena-arrow-icon" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",verticalAlign:"-.16em",flexShrink:0}}><path d="M5 12h14m-6-6 6 6-6 6"/></svg></Link>
 </section>;
 return <section className={s.brief}>

  <div className={s.briefGrid}><div><h1>Let us begin.</h1><p>Tell us a little about the space you imagine. This demonstration prepares a project summary in your browser and does not submit it to a real studio.</p><img className={s.contactImage} src={img(6)} alt="Interior architecture reference"/></div><form onSubmit={e=>{e.preventDefault();setReview(true)}}><label>Project type<select value={brief.type} onChange={e=>{setBrief({...brief,type:e.target.value});setReview(false)}}><option>Private residence</option><option>Commercial space</option><option>Interior architecture</option></select></label><label>Approximate scale<input required maxLength={80} placeholder="e.g. 180 m², two floors" value={brief.size} onChange={e=>{setBrief({...brief,size:e.target.value});setReview(false)}}/></label><label>Tell us about your project<textarea required minLength={12} maxLength={500} placeholder="Location, aspirations, materials, atmosphere…" value={brief.goal} onChange={e=>{setBrief({...brief,goal:e.target.value});setReview(false)}}/></label><button type="submit">Review project brief</button>{review&&<div role="status" className={s.briefSummary}><b>PROJECT SUMMARY / NOT SENT</b><p>{brief.type} · {brief.size}</p><p>{brief.goal}</p><small>This is a local demonstration. No information has been submitted.</small></div>}</form></div>
 </section>
}
