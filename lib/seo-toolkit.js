// Local-only, no network, no storage; pasted HTML stays in an inert template.
export function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
export function webUrl(value){try{const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.hash)return null;return u.href;}catch{return null}}
export function metaTags({title,description,url,image='',index=false}){
 const canonical=webUrl(url),picture=image?webUrl(image):null;
 if(!title.trim()||!description.trim()||!canonical||image&&!picture)throw Error('Nhập tiêu đề, mô tả và URL HTTP(S) hợp lệ.');
 const e=escapeHtml;
 return ['<title>'+e(title.trim())+'</title>','<meta name="description" content="'+e(description.trim())+'">','<link rel="canonical" href="'+e(canonical)+'">','<meta name="robots" content="'+(index?'index, follow':'noindex, nofollow')+'">','<meta property="og:title" content="'+e(title.trim())+'">','<meta property="og:description" content="'+e(description.trim())+'">','<meta property="og:url" content="'+e(canonical)+'">',...(picture?['<meta property="og:image" content="'+e(picture)+'">']:[]),'<meta name="twitter:card" content="'+(picture?'summary_large_image':'summary')+'">'].join('\n');
}
export function inspectHtml(html,doc=document){
 if(typeof html!=='string'||!html.trim()||html.length>200000)throw Error('Nhập mã HTML, tối đa 200.000 ký tự.');
 const template=doc.createElement('template');template.innerHTML=html;const root=template.content;
 const checks=[],add=(label,ok,detail)=>checks.push({label,ok,detail});
 const all=s=>Array.from(root.querySelectorAll(s));
 const meta=(name)=>all('meta').filter(x=>(x.getAttribute('name')||'').toLowerCase()===name);
 const og=(name)=>all('meta').some(x=>x.getAttribute('property')===name&&x.getAttribute('content')?.trim());
 const titles=all('title'),title=titles[0]?.textContent?.trim()||'',descs=meta('description'),desc=descs[0]?.getAttribute('content')?.trim()||'';
 const canon=all('link').filter(x=>(x.getAttribute('rel')||'').toLowerCase().split(/\s+/).includes('canonical'));
 const robots=meta('robots').map(x=>x.getAttribute('content')||'').join(', ');
 const h1=all('h1'),images=all('img'),missingAlt=images.filter(x=>!x.hasAttribute('alt')).length;
 const json=all('script').filter(x=>x.getAttribute('type')==='application/ld+json');let valid=0;for(const x of json)try{const v=JSON.parse(x.textContent||'');if(v&&typeof v==='object')valid++}catch{}
 add('Tiêu đề',titles.length===1&&!!title,title?title.length+' ký tự; '+titles.length+' thẻ':'Thiếu tiêu đề');
 add('Mô tả',descs.length===1&&!!desc,desc?desc.length+' ký tự; '+descs.length+' thẻ':'Thiếu mô tả');
 add('Canonical',canon.length===1&&!!webUrl(canon[0]?.getAttribute('href')||''),canon.length+' thẻ; cần URL tuyệt đối hợp lệ');
 add('Robots',!/\b(noindex|none)\b/i.test(robots),robots||'Không có robots meta; chưa kiểm tra header HTTP');
 add('Tiêu đề H1',h1.length===1&&!!h1[0]?.textContent?.trim(),h1.length+' H1; đây là khuyến nghị cấu trúc, không phải điều kiện xếp hạng');
 add('Alt hình ảnh',missingAlt===0,missingAlt+' / '+images.length+' ảnh thiếu thuộc tính alt');
 add('Viewport',meta('viewport').some(x=>x.getAttribute('content')?.includes('width=device-width')),'Kiểm tra cấu hình viewport trong HTML');
 add('Open Graph',og('og:title')&&og('og:description')&&og('og:image'),'Kiểm tra tiêu đề, mô tả và hình chia sẻ');
 add('JSON-LD',json.length>0&&valid===json.length,valid+' / '+json.length+' khối JSON hợp lệ; chưa xác minh ngữ nghĩa schema');
 return {checks,links:all('a[href]').length,title,description:desc};
}
export function sitemapDraft(origin,lines,approved=false){
 const u=webUrl(origin);if(!u)throw Error('Nhập origin HTTPS hợp lệ.');const base=new URL(u);if(base.protocol!=='https:'||base.pathname!=='/'||base.search)throw Error('Chỉ dùng origin HTTPS, không kèm đường dẫn.');
 const paths=lines.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!paths.length||paths.length>500)throw Error('Nhập 1–500 đường dẫn.');
 const urls=new Set();for(const p of paths){if(!p.startsWith('/')||p.startsWith('//')||/[?#\\\s]/.test(p)||/%(?:2f|5c)/i.test(p))throw Error('Đường dẫn không hợp lệ: '+p);const target=new URL(p,base);if(target.origin!==base.origin||target.pathname!==p)throw Error('Đường dẫn không chuẩn: '+p);urls.add(target.href);}
 return {count:urls.size,xml:'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+(approved?[...urls].map(url=>'  <url><loc>'+escapeHtml(url)+'</loc></url>').join('\n'):'')+'\n</urlset>',robots:approved?'User-agent: *\nAllow: /\nSitemap: '+base.origin+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n'};
}

export function mountSeoToolkit(host){
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
 const section=(title)=>{const n=el('section',undefined,'seo-tool-panel');n.append(el('h2',title));return n};
 const field=(label,tag='input',type='text')=>{const l=el('label',label),f=el(tag);if(tag==='input')f.type=type;l.append(f);return [l,f]};
 const button=(text)=>{const b=el('button',text);b.type='button';return b};
 const audit=section('Kiểm tra mã HTML'),[htmlLabel,html]=field('Dán mã nguồn HTML','textarea'),run=button('Kiểm tra'),result=el('div'),status=el('p');html.rows=8;html.maxLength=200000;status.setAttribute('role','status');audit.append(el('p','Chỉ phân tích mã đã dán trên thiết bị. Không truy cập URL, không lưu dữ liệu, không đo thứ hạng hay tốc độ.'),htmlLabel,run,status,result);
 run.onclick=()=>{result.replaceChildren();try{const report=inspectHtml(html.value);status.textContent=report.checks.filter(x=>x.ok).length+'/'+report.checks.length+' tiêu chí kiểm tra đạt; '+report.links+' liên kết. Đây không phải điểm xếp hạng.';const list=el('ul',undefined,'seo-result');for(const c of report.checks){const li=el('li');li.append(el('strong',(c.ok?'Đạt: ':'Cần xem lại: ')+c.label),el('p',c.detail));list.append(li)}result.append(list)}catch(e){status.textContent=e.message}};
 const gen=section('Tạo metadata'),[tl,t]=field('Tiêu đề'),[dl,d]=field('Mô tả','textarea'),[ul,u]=field('URL chính thức','input','url'),[il,i]=field('URL ảnh chia sẻ (không bắt buộc)','input','url'),[cl,c]=field('Cho phép lập chỉ mục trong đoạn mã','input','checkbox'),make=button('Tạo mã'),out=el('textarea'),msg=el('p'),copy=button('Sao chép mã');out.rows=8;out.readOnly=true;out.setAttribute('aria-label','Metadata HTML');msg.setAttribute('role','status');copy.disabled=true;t.maxLength=200;d.maxLength=1000;u.maxLength=2048;i.maxLength=2048;gen.append(el('p','Tạo đoạn mã để tự tích hợp. Không thay đổi website hoặc gửi Google. Mặc định noindex.'),tl,dl,ul,il,cl,make,msg,out,copy);
 make.onclick=()=>{try{out.value=metaTags({title:t.value,description:d.value,url:u.value,image:i.value,index:c.checked});copy.disabled=false;msg.textContent='Đã tạo đoạn mã.'}catch(e){out.value='';copy.disabled=true;msg.textContent=e.message}};
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(out.value);msg.textContent='Đã sao chép.'}catch{out.focus();out.select();msg.textContent='Hãy sao chép phần mã đã chọn.'}};
 const crawl=section('Tạo sitemap và robots.txt'),[ol,origin]=field('Origin HTTPS','input','url'),[pl,paths]=field('Đường dẫn công khai, mỗi dòng một URL','textarea'),[al,approved]=field('Tạo bản nháp cho website đã được phép index','input','checkbox'),generate=button('Tạo bản nháp'),xml=el('textarea'),robotsOut=el('textarea'),crawlMsg=el('p');paths.rows=6;paths.maxLength=200000;xml.rows=8;robotsOut.rows=4;xml.readOnly=robotsOut.readOnly=true;xml.setAttribute('aria-label','Sitemap XML');robotsOut.setAttribute('aria-label','Robots TXT');crawlMsg.setAttribute('role','status');
 crawl.append(el('p','Bản nháp chỉ dành cho các trang đã được duyệt công khai. Mặc định sitemap rỗng và chặn thu thập. Không gửi công cụ tìm kiếm.'),ol,pl,al,generate,crawlMsg,el('h3','sitemap.xml'),xml,el('h3','robots.txt'),robotsOut);
 generate.onclick=()=>{try{const x=sitemapDraft(origin.value,paths.value,approved.checked);xml.value=x.xml;robotsOut.value=x.robots;crawlMsg.textContent=approved.checked?'Đã tạo bản nháp '+x.count+' URL, chưa xuất bản.':'Đã tạo bản nháp chặn lập chỉ mục.'}catch(e){xml.value=robotsOut.value='';crawlMsg.textContent=e.message}};
 host.classList.add('seo-toolkit');host.replaceChildren(audit,gen,crawl);
 return ()=>{host.replaceChildren();host.classList.remove('seo-toolkit')};
}
