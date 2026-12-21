import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
export const staticTemplates={
 'creative-studio':{entry:'freight',live:'sora',markers:['handlingFilm','servicesBtn','prefers-reduced-motion']},
 'modern-corporate':{entry:'restaurant',live:'my-kayyy',markers:['foodGrid','bookingForm','data-sauce','prefers-reduced-motion']},
 'wellness-clinic':{entry:'jewellery',live:'an-nhien',markers:['drawer','filter','search','prefers-reduced-motion']},
 'auto-showroom':{entry:'velar',live:'velar',markers:['setupInlineModel','waitForModel','data-step','prefers-reduced-motion']}
};
export function verifyStaticTemplate(root,slug){
 const spec=staticTemplates[slug];assert.ok(spec,slug);
 const base=join(root,'templates',slug,'public',spec.entry),live=join(root,'public','immersive',spec.live);
 const read=p=>readFileSync(p,'utf8');
 const html=read(join(base,'index.html')),publicHtml=read(join(live,'index.html'));
 const entrySource=read(join(root,'templates',slug,'src/components/Site.tsx'));
 assert.ok(entrySource.includes('/'+spec.entry+'/index.html')&&entrySource.includes('/immersive/'+spec.live+'/index.html')&&entrySource.includes('location.replace'),slug+' standalone and hosted dispatch');
 assert.match(html,/<meta[^>]+name=["']robots["'][^>]+noindex/i);
 assert.match(publicHtml,/<meta[^>]+name=["']robots["'][^>]+noindex/i);
 let content=html,rendered=publicHtml,css=html;
 for(const match of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+)["'][^>]*>/gi)){
  const ref=match[1].split('?')[0];if(!ref||ref.startsWith('/')||ref.startsWith('../')||/^[a-z]+:/i.test(ref))continue;
  assert.ok(existsSync(join(base,ref)),slug+' missing '+ref);
  assert.ok(existsSync(join(live,ref)),slug+' missing hosted '+ref);
  if(/\.js$/.test(ref)){content+=read(join(base,ref));rendered+=read(join(live,ref));}
  if(/\.css$/.test(ref))css+=read(join(base,ref));
 }
 for(const marker of spec.markers){assert.ok(content.includes(marker),slug+' standalone: '+marker);assert.ok(rendered.includes(marker),slug+' hosted: '+marker)}
 assert.doesNotMatch(content,/dna04Pointer|onPointerMove=\{dna04Pointer\}|--dna04-(?:shift|tilt)/);
 return {source:content,css};
}
