import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve('.next/server/app');
async function scan(dir){const out=[];for(const entry of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())out.push(...await scan(p));else if(entry.name.endsWith('.html'))out.push(p)}return out}
const robots=await fs.readFile(path.join(root,'robots.txt.body'),'utf8'),sitemap=await fs.readFile(path.join(root,'sitemap.xml.body'),'utf8');
assert.match(robots,/Disallow:\s*\//);assert.doesNotMatch(sitemap,/<loc>/);
const pages=await scan(root),fail=[];
for(const file of pages){const html=await fs.readFile(file,'utf8'),head=html.split('</head>')[0];const metas=[...head.matchAll(/<meta\b[^>]*>/gi)].map(x=>x[0]);const tags=metas.filter(x=>/\bname=["']robots["']/i.test(x));if(!tags.some(x=>/\bnoindex\b/i.test(x)))fail.push(path.relative(root,file));}
const home=await fs.readFile(path.join(root,'index.html'),'utf8');assert.match(home,/<title>Aneslia Studio<\/title>/i);assert.match(home,/og-aneslia\.png/);
if(fail.length)throw Error('Pages missing explicit noindex: '+fail.join(', '));console.log('PASS '+pages.length+' prerendered HTML pages noindex; empty sitemap; robots deny; brand metadata');
