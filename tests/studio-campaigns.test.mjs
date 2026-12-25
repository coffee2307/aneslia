import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
test("Four complete poster images link to actual routes",()=>{
 const source=read("components/home/StudioCampaigns.tsx");
 assert.match(read("app/page.tsx"),/<StudioCampaigns\/>/);
 for(const id of ["opening","commerce","experience","ai"])for(const layout of ["full","wide"])for(const ext of ["webp","jpg"])assert.ok(existsSync("public/campaigns/"+id+"-"+layout+"-"+(id==="experience"?"v6":id==="ai"?(layout==="wide"?"v18":"v16"):layout==="wide"?"v7":"v3")+"."+ext));
 for(const path of ["/pricing/starter","/pricing/signature","/projects/pham","/services/web-development/templates"])assert.ok(source.includes(path));
 assert.match(source,/prefers-reduced-motion/);assert.match(source,/IntersectionObserver/);assert.match(source,/clearInterval/);
 assert.match(source,/onTouchEnd=/);assert.match(source,/setFailedImages/);
 assert.doesNotMatch(source,/studio-campaign-copy|<CampaignArt|<CampaignChatPreview|<h2>|campaign-price|campaign-ai-offer/);
});
test("Public service pages no longer use numbered decorative labels",()=>{
 assert.doesNotMatch(read("app/services/[slug]/page.tsx"),/DỊCH VỤ ATHENA \/|index-circle|\/ ATHENA/);
 assert.doesNotMatch(read("components/home/HomeTemplateShowcase.tsx"),/padStart\(2,"0"\)/);
 assert.doesNotMatch(read("app/about/page.tsx"),/PROJECT \/ 00|01 \/ THE WAY/);
 assert.match(read("app/layout.tsx"),/athena-shared-ui.css/);
});

test("Library billboard has both arrow controls and spans the available viewport",()=>{
 const source=read("components/home/StudioCampaigns.tsx"),css=read("app/athena-shared-ui.css");
 assert.match(source,/inLibrary\?" campaign-billboard":""/);
 assert.match(source,/inLibrary\?"campaign-billboard-inner":"container"/);
 assert.equal((source.match(/<button type="button" aria-label="Banner /g)||[]).length,2);
 assert.match(read("app/services/web-development/templates/page.tsx"),/<StudioCampaigns inLibrary\/>/);
 assert.match(source,/onPointerMove=/);assert.match(source,/},5000\)/);
 assert.match(css,/\.campaign-billboard>\.campaign-billboard-inner\{width:100%;max-width:none;margin:0;padding:0/);
 assert.match(css,/\.campaign-billboard \.studio-campaign-viewport\{border-radius:0/);
});

test("Campaign chatbot is an interactive, clearly labelled local sample",()=>{
 const chat=read("components/home/CampaignChatPreview.tsx");
 assert.match(chat,/Bản demo · Phản hồi mẫu/);
 assert.match(chat,/onSubmit=/);
 assert.match(chat,/onClick=\{\(\)=>setSample\(item\)\}/);
 assert.doesNotMatch(chat,/fetch\(|localStorage|sessionStorage/);
});

test("Image-only advertisements have identical proportions and no rounded corners",()=>{
 const css=read("app/athena-campaigns.css");
 assert.match(css,/aspect-ratio:14\/5/);
 assert.match(css,/aspect-ratio:4\/5/);
 assert.match(css,/border-radius:0!important/);
 assert.match(css,/object-fit:contain/);
 assert.match(read("app/layout.tsx"),/athena-campaigns.css/);
 assert.ok(existsSync("public/campaigns/pham-logo.svg"));
});

test("PHAM uses its own updated mobile and desktop artwork",()=>{const source=read("components/home/StudioCampaigns.tsx");assert.ok(source.includes('language==="en"?(s.id==="opening"?"en-v17":"en-v16"):s.id==="experience"?"v6":s.id==="ai"?"v16":"v3"'));for(const variant of ["full","wide"])for(const format of ["webp","jpg"])assert.ok(existsSync("public/campaigns/experience-"+variant+"-v6."+format));});

test("All eight English posters exist with separate language-aware fallbacks",()=>{
 const source=read("components/home/StudioCampaigns.tsx");
 assert.match(source,/useAnesliaLanguage/);
 assert.equal((source.match(/s\.id==="opening"\?"en-v17":"en-v16"/g)||[]).length,1);
 assert.ok(source.includes('language==="en"?"en-v18"'));
 for(const id of ["opening","commerce","experience","ai"])for(const layout of ["full","wide"])for(const ext of ["webp","jpg"])assert.ok(existsSync("public/campaigns/"+id+"-"+layout+"-"+(layout==="wide"?"en-v18":id==="opening"?"en-v17":"en-v16")+"."+ext));
 assert.ok(source.includes('language+":"+s.id'));
});

test("Both languages share desktop and mobile sizing without cropping",()=>{
 const source=read("components/home/StudioCampaigns.tsx");
 const css=read("app/athena-campaigns.css");
 assert.ok(source.includes('data-campaign-language={language}'));
 assert.ok(!css.includes('object-fit:cover'));
 assert.ok(css.includes('aspect-ratio:14/5'));
 assert.ok(css.includes('aspect-ratio:4/5'));
 assert.ok(existsSync("public/campaigns/ai-full-v16.webp"));
});

 test("All five updated wide banners have WebP and JPG fallbacks",()=>{for(const stem of ["opening-wide-en-v18","commerce-wide-en-v18","experience-wide-en-v18","ai-wide-en-v18","ai-wide-v18"])for(const ext of ["webp","jpg"])assert.ok(existsSync("public/campaigns/"+stem+"."+ext));});
