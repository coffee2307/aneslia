import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
test("Homepage campaigns use actual screenshots and link to real routes",()=>{
 const source=read("components/home/StudioCampaigns.tsx");
 assert.match(read("app/page.tsx"),/<StudioCampaigns\/>/);
 for(const slug of ["modern-corporate","pet-store","auto-showroom","creative-studio","commerce-standard"])assert.ok(existsSync("public/template-previews/"+slug+".jpg"));
 for(const path of ["/pricing/starter","/pricing/signature","/projects/pham","/services/web-development/templates"])assert.ok(source.includes(path));
 assert.match(source,/prefers-reduced-motion/);assert.match(source,/IntersectionObserver/);assert.match(source,/clearInterval/);
 assert.doesNotMatch(source,/Tạm dừng chuyển banner|setPaused/);assert.match(read("app/services/web-development/templates/page.tsx"),/<StudioCampaigns inLibrary\/>/);assert.doesNotMatch(source,/mclaren-poster.webp/);assert.match(source,/pham-product-hires.webp/);assert.match(source,/<CampaignChatPreview\/>/);assert.match(source,/setActive\(\(index\+slides.length\)%slides.length\)/);assert.match(source,/onTouchEnd=/);assert.match(source,/getPackagePromotion/);assert.ok(existsSync("public/portfolio/pham-product-hires.webp"));assert.ok(existsSync("public/portfolio/pham-campaign-object.webp"));
});
test("Public service pages no longer use numbered decorative labels",()=>{
 assert.doesNotMatch(read("app/services/[slug]/page.tsx"),/DỊCH VỤ ATHENA \/|index-circle|\/ ATHENA/);
 assert.doesNotMatch(read("components/home/HomeTemplateShowcase.tsx"),/padStart\(2,"0"\)/);
 assert.doesNotMatch(read("app/about/page.tsx"),/PROJECT \/ 00|01 \/ THE WAY/);
 assert.match(read("app/layout.tsx"),/athena-shared-ui.css/);
});

test("Library billboard removes arrow controls only in the library and spans the available viewport",()=>{
 const source=read("components/home/StudioCampaigns.tsx"),css=read("app/athena-shared-ui.css");
 assert.match(source,/inLibrary\?" campaign-billboard":""/);
 assert.match(source,/inLibrary\?"campaign-billboard-inner":"container"/);
 assert.equal((source.match(/!inLibrary&&<button type="button" aria-label="Banner /g)||[]).length,2);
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

test("Campaign posters use actual art and consistent Athena branding",()=>{
 const source=read("components/home/StudioCampaigns.tsx"),chat=read("components/home/CampaignChatPreview.tsx");
 assert.match(source,/campaign-real-edition/);
 assert.match(source,/campaign-retail-photo/);
 for(const asset of ["public/template-demos/commerce-standard/image-1.jpg","public/portfolio/pham-home-hires.webp","public/branding/logo-symbol-black.svg","public/branding/logo-symbol-white.svg"])assert.ok(existsSync(asset),asset);
 assert.match(chat,/logo-symbol-black.svg/);
});

test("Campaign artwork uses existing project and product imagery rather than fabricated proof",()=>{
 const source=read("components/home/StudioCampaigns.tsx"),css=read("app/athena-campaigns.css");
 assert.match(source,/pham-campaign-object.webp/);
 assert.match(source,/template-demos\/commerce-standard\/image-2.jpg/);
 assert.match(read("app/layout.tsx"),/athena-campaigns.css/);
 assert.match(read("components/home/CampaignChatPreview.tsx"),/logo-symbol-white.svg/);
 assert.match(css,/campaign-billboard/);
 assert.match(source,/closest\("\.campaign-chat-preview"\)/);
});

test("All campaigns share a square-corner canvas with live text and the original PHAM logo",()=>{
 const source=read("components/home/StudioCampaigns.tsx"),css=read("app/athena-campaigns.css");
 assert.ok(existsSync("public/campaigns/pham-logo.svg"));
 assert.match(source,/campaign-pham-logo/);
 assert.match(source,/campaign-real-edition/);
 assert.match(source,/<CampaignArt id=\{s.id\}\/>/);
 assert.doesNotMatch(source,/posterAllowed|setHeight\(/);
 assert.match(css,/height:var\(--campaign-height\)/);
 assert.match(css,/border-radius:0!important/);
 assert.match(source,/fallbackSrc=/);
});

test("Approved artwork is shown without using baked-in text or replacing the authentic PHAM logo",()=>{const source=read("components/home/StudioCampaigns.tsx");for(const id of ["opening","commerce"]){assert.ok(existsSync("public/campaigns/"+id+"-art.webp"));assert.ok(source.includes("/campaigns/"+id+"-art.webp"));}assert.match(source,/campaign-pham-logo/);assert.match(source,/<CampaignChatPreview\/>/);});
