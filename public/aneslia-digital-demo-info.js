/* Aneslia overlay for Digital Creators' standalone static Vite demo.
 * Native site React components, menus, 3D and CSS remain untouched.
 */
(function(){
  if(window.self!==window.top || new URLSearchParams(window.location.search).get("embed")==="1")return;
  const key="aneslia-demo-info:digital-creators",legacyKey="athena-demo-info:digital-creators";
  const host=document.createElement("aside");
  host.className="aneslia-demo-float is-collapsed";
  host.dataset.anesliaDemoInfo="digital-creators";
  host.setAttribute("aria-label","Thông tin mẫu Digital Creators");
  const inquiry="/contact?service=web-development&template=digital-creators";
  const lens=(out)=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="7"/><path d="m16 16 5 5"/><path d="M7.8 10.8h6"/>'+(out?'':'<path d="M10.8 7.8v6"/>')+'</svg>';
  host.innerHTML='<div id="aneslia-dc-float-panel" class="aneslia-demo-float-panel">'+
   '<div class="aneslia-demo-float-header"><span>ANESLIA STUDIO · BẢN XEM TRƯỚC</span>'+
   '<button type="button" class="aneslia-demo-float-toggle" aria-label="Thu nhỏ bảng thông tin mẫu" aria-expanded="true" aria-controls="aneslia-dc-float-panel" title="Thu nhỏ">'+lens(true)+'</button></div>'+
   '<p class="aneslia-demo-float-brand">DIGITAL CREATORS</p>'+
   '<h2>Digital Creators — Không gian sáng tạo số</h2>'+
   '<p class="aneslia-demo-float-category">Sáng tạo &amp; giáo dục · Immersive 3D</p>'+
   '<div class="aneslia-demo-float-price"><span>Chi phí dự kiến</span><strong>Theo phạm vi tùy biến</strong></div>'+
   '<div class="aneslia-demo-float-links"><a href="'+inquiry+'">Tùy biến mẫu này</a>'+
   '<a href="/services/web-development/templates">Quay lại thư viện</a></div>'+
   '<p class="aneslia-demo-float-note">Bản trình diễn · Chưa phải báo giá chính thức</p></div>'+
   '<button type="button" class="aneslia-demo-float-handle" aria-controls="aneslia-dc-float-panel" aria-expanded="true" aria-label="Phóng to thông tin mẫu Digital Creators" title="Phóng to thông tin mẫu">'+lens(false)+'</button>';
  const panel=host.querySelector(".aneslia-demo-float-panel");
  const closeButton=host.querySelector(".aneslia-demo-float-toggle");
  const openButton=host.querySelector(".aneslia-demo-float-handle");
  function setExpanded(expanded){
    try{window.sessionStorage.setItem(key,expanded?"expanded":"collapsed");}catch{}
    host.classList.toggle("is-expanded",expanded);
    host.classList.toggle("is-collapsed",!expanded);
    panel.inert=!expanded;
    panel.setAttribute("aria-hidden",String(!expanded));
    closeButton.setAttribute("aria-expanded",String(expanded));
    openButton.setAttribute("aria-expanded",String(expanded));
    openButton.setAttribute("aria-hidden",String(expanded));
    openButton.tabIndex=expanded?-1:0;
  }
  function mount(){
    document.body.appendChild(host);
    try{let saved=window.sessionStorage.getItem(key);if(saved===null){saved=window.sessionStorage.getItem(legacyKey);if(saved!==null)window.sessionStorage.setItem(key,saved)}setExpanded(saved!=="collapsed");}catch{setExpanded(true);}
    closeButton.addEventListener("click",()=>setExpanded(false));
    openButton.addEventListener("click",()=>setExpanded(true));
    document.addEventListener("keydown",(event)=>{
      if(event.key==="Escape"&&host.classList.contains("is-expanded"))setExpanded(false);
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});
  else mount();
})();
