import fs from "node:fs";
import {createRequire} from "node:module";
const require=createRequire(process.cwd()+"/package.json"),postcss=require("postcss");
const read=p=>fs.readFileSync(p,"utf8").replace(/\r\n/g,"\n");
const write=(p,s)=>fs.writeFileSync(p,s,"utf8");
function edit(p,a,b){let s=read(p);if(!s.includes(a))throw Error(p+" missing "+a);write(p,s.replace(a,b))}
const files=["globals.css","agency-relaunch.css","contact-experience.css","athena-refinement.css","auth-profile.css","auth-pages-redesign.css","athena-monochrome.css","production-a.css","templates.css","products-projects.css","template-revamp.css","athena-home-showcase-and-navigation.css","athena-products-fix.css","athena-soft-launch.css","project-editorial-v2.css","project-article-v3.css","template-compact-v3.css","project-layout-v4.css","athena-dna02.css","athena-dna03.css","athena-dna04.css","athena-language.css","template-editorial-gallery.css","athena-customer-sales.css","athena-studio-editorial.css"];
// One colour scale, preserving tonal contrast rather than tinting rendered images.
const stops=[[0,[32,25,37]],[30,[45,36,51]],[75,[78,62,87]],[115,[113,88,122]],[155,[151,131,158]],[195,[190,174,197]],[220,[216,204,221]],[240,[234,225,235]],[255,[244,237,244]]];
function tone(r,g,b){const y=.2126*r+.7152*g+.0722*b;let i=1;while(i<stops.length-1&&y>stops[i][0])i++;const [a,c]=stops[i-1],[z,d]=stops[i],t=(y-a)/(z-a);return c.map((v,j)=>Math.round(v+(d[j]-v)*t))}
function hex(h){let v=h.slice(1);if(v.length<=4)v=v.split("").map(c=>c+c).join("");return "#"+tone(...[0,2,4].map(i=>parseInt(v.slice(i,i+2),16))).map(x=>x.toString(16).padStart(2,"0")).join("")+v.slice(6)}
function paint(v){return v.replace(/#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{4}\b|#[0-9a-fA-F]{3}\b/g,hex).replace(/\brgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(\s*,\s*[^)]+)?\)/gi,(_,r,g,b,a)=>"rgb"+(a?"a":"")+"("+tone(+r,+g,+b).join(",")+(a||"")+")").replace(/\bwhite\b/g,"#f4edf4").replace(/\bblack\b/g,"#201925")}
function split(s){let out=[],cur="",depth=0,quote="";for(const c of s){if(quote){cur+=c;if(c===quote)quote="";continue}if(c==="'"||c==='"')quote=c;if(c==="("||c==="[")depth++;if(c===")"||c==="]")depth--;if(c===","&&depth===0){out.push(cur.trim());cur=""}else cur+=c}if(cur.trim())out.push(cur.trim());return out}
let out=postcss.root();
out.append(postcss.comment({text:"Athena shared visual identity. Scoped palette generated from marketing styles; standalone demos excluded."}));
for(const f of files){const root=postcss.parse(read("app/"+f),{from:f});root.walkRules(rule=>{
 if(rule.parent?.type==="atrule"&&/keyframes/i.test(rule.parent.name))return;
 if(/(?:\.form-error|\.turnstile|\.status-error|\.status-success|\.is-error|\.is-success|\.agency-contact-action-zalo|\.agency-contact-action-whatsapp)/.test(rule.selector))return;
 const selectors=split(rule.selector).filter(s=>!s.includes("::selection")&&!/^(html|body)\b/.test(s)&&!s.includes(":root")&&!s.startsWith("@")).map(s=>":where(.athena-site-shell) "+s);
 if(!selectors.length)return;const clone=postcss.rule({selector:selectors.join(",")});
 rule.nodes?.forEach(d=>{if(d.type!=="decl"||!/^--|color|background|border|shadow|fill|stroke|outline|accent-color/i.test(d.prop)||d.value.includes("url("))return;const value=paint(d.value);if(value!==d.value)clone.append(d.clone({value}));});
 if(!clone.nodes.length)return;let node=clone;let parent=rule.parent;while(parent?.type==="atrule"){const wrapper=postcss.atRule({name:parent.name,params:parent.params});wrapper.append(node);node=wrapper;parent=parent.parent}out.append(node);
});}
write("app/athena-unified-palette.css",out.toString()+"\n");
