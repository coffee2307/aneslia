(()=>{"use strict";
if(window.AnesliaDemoInfo)return;
let active=null,request=null,serial=0;
const preferences=new Map();
function readPreference(key){if(preferences.has(key))return preferences.get(key);try{const v=sessionStorage.getItem(key);if(v==="expanded"||v==="collapsed"){preferences.set(key,v);return v}}catch{}return null}
function savePreference(key,expanded){const v=expanded?"expanded":"collapsed";preferences.set(key,v);try{sessionStorage.setItem(key,v)}catch{}}
function unmount(){serial++;if(active){active.abort.abort();active.root.remove();active=null}}
function catalog(){return request??=(fetch("/api/template-info",{credentials:"same-origin",cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Template catalog unavailable");return r.json()}).catch(e=>{request=null;throw e}))}
async function mount(slug){unmount();const token=serial,q=new URLSearchParams(location.search);
if(!slug||window.self!==window.top||q.get("embed")==="1"||q.get("rec")==="1")return;
let entry;try{entry=(await catalog())[slug]}catch(e){console.warn("Aneslia template information:",e);return}if(token!==serial||!entry)return;
const en=q.get("lang")==="en",t=(vi,english)=>en?english:vi,key="athena-demo-info:"+slug;
const root=document.createElement("aside");root.className="athena-static-info";root.dataset.athenaDemoInfo=slug;root.dataset.athenaNoTranslate="true";root.setAttribute("aria-label",t("Thông tin mẫu","Template information"));
const shadow=root.attachShadow({mode:"open"});const style=document.createElement("link");style.rel="stylesheet";style.href="/athena-demo-info.css?v=5";shadow.append(style);
const panel=document.createElement("div");panel.className="asi-panel";panel.id="athena-static-info-panel";
const head=document.createElement("div");head.className="asi-head";const label=document.createElement("span");label.textContent="ANESLIA STUDIO";head.append(label);
const button=(cls,aria,minus)=>{const b=document.createElement("button");b.type="button";b.className=cls;b.setAttribute("aria-label",aria);b.setAttribute("aria-controls",panel.id);b.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5M7 10h6"/>'+(minus?"":'<path d="M10 7v6"/>')+'</svg>';return b};
const close=button("asi-toggle",t("Thu nhỏ thông tin mẫu","Minimize template information"),true);head.append(close);
const title=document.createElement("h2");title.textContent=entry.title;
const price=document.createElement("div");price.className="asi-price";const cap=document.createElement("span");cap.textContent=t("Chi phí dự kiến","Estimated cost");const amount=document.createElement("strong");amount.textContent=en?entry.price.replace(/,/g,".").replace(" triệu đồng"," million VND"):entry.price;price.append(cap,amount);
const links=document.createElement("div");links.className="asi-links";for(const [url,label] of [["/contact?service=web-development&template="+encodeURIComponent(slug),t("Tùy biến mẫu này","Customize this template")],["/services/web-development/templates",t("Quay lại thư viện","Back to library")]]){const a=document.createElement("a");a.href=url;a.textContent=label;links.append(a)}
const note=document.createElement("p");note.className="asi-note";note.textContent=t("Giá tham khảo khi tùy biến mẫu; chưa gồm hosting, tên miền, tích hợp ngoài phạm vi.","Indicative customization price; hosting, domain and out-of-scope integrations excluded.");
panel.append(head,title,price,links,note);const handle=button("asi-handle",t("Mở rộng thông tin mẫu","Expand template information"),false);shadow.append(panel,handle);
const abort=new AbortController();active={root,abort};const saved=readPreference(key);let expanded=false,entrance=null;
function update(next,focus=false,persist=true){if(entrance){entrance.cancel();entrance=null;root.classList.remove("asi-initial")}expanded=next;root.classList.toggle("is-expanded",next);panel.inert=!next;panel.setAttribute("aria-hidden",String(!next));handle.inert=next;handle.setAttribute("aria-hidden",String(next));close.setAttribute("aria-expanded",String(next));handle.setAttribute("aria-expanded",String(next));if(persist)savePreference(key,next);if(focus)requestAnimationFrame(()=>{if(root.isConnected)(next?close:handle).focus({preventScroll:true})})}
close.onclick=()=>update(false,true);handle.onclick=()=>update(true,true);document.addEventListener("keydown",e=>{if(e.key==="Escape"&&expanded&&!document.querySelector("dialog[open]"))update(false,shadow.activeElement!==null)},{signal:abort.signal});
update(saved!=="collapsed",false,false);root.style.visibility="hidden";const reveal=()=>{if(!root.isConnected)return;root.classList.add("asi-initial");update(saved!=="collapsed",false,false);if(saved===null)savePreference(key,true);root.style.removeProperty("visibility");root.classList.add("asi-ready");if(saved===null&&expanded&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&panel.animate){entrance=panel.animate([{opacity:0,transform:"translate3d(0,18px,0) scale(.98)"},{opacity:1,transform:"translate3d(0,0,0) scale(1)"}],{duration:420,easing:"cubic-bezier(.16,1,.3,1)"});entrance.onfinish=()=>{entrance=null;root.classList.remove("asi-initial")}}else{requestAnimationFrame(()=>root.classList.remove("asi-initial"))}};style.addEventListener("load",reveal,{once:true});style.addEventListener("error",()=>{root.remove()},{once:true});document.body.append(root);
}
window.AnesliaDemoInfo={mount,unmount};const slug=document.currentScript?.dataset.slug;if(slug){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>mount(slug),{once:true});else mount(slug)}
})();