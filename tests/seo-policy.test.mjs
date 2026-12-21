import test from 'node:test';
import assert from 'node:assert/strict';
import {canonicalPage,brandText,safeJsonLd,seoGraph} from '../lib/seo-policy.ts';
test('canonical only for exact allowlisted public routes and approved origin',()=>{
 const paths=['/','/services','/tools/seo'];
 assert.equal(canonicalPage('https://aneslia.example','/services',paths),'https://aneslia.example/services');
 for(const p of [undefined,'/admin','/login','/template-demos/a','//evil.test','/services?utm=1','/services#x'])assert.equal(canonicalPage('https://aneslia.example',p,paths),undefined);
 assert.equal(canonicalPage(null,'/',paths),undefined);
});
test('brand normalization and safe JSON-LD serialization',()=>{
 assert.equal(brandText('Athena Studio và Athena Foundation'),'Aneslia Studio và Aneslia Cloud');
 assert.equal(JSON.parse(safeJsonLd({x:'</script>'})).x,'</script>');
 assert.ok(!safeJsonLd({x:'</script>'}).includes('<'));
 const g=seoGraph('https://aneslia.example')['@graph'];
 assert.equal(g[0].name,'Aneslia');assert.equal(g[1].publisher['@id'],g[0]['@id']);
});

import {metaTags,sitemapDraft} from '../lib/seo-toolkit.js';
test('SEO toolkit outputs safe metadata and only approved sitemap draft URLs',()=>{assert.match(metaTags({title:'<test>',description:'example',url:'https://example.com'}),/&lt;test&gt;/);assert.match(metaTags({title:'test',description:'example',url:'https://example.com'}),/noindex/);assert.ok(!sitemapDraft('https://example.com','/').xml.includes('<loc>'));assert.throws(()=>sitemapDraft('https://example.com','//evil.test',true));});
