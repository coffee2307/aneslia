import {readFileSync} from "node:fs";
import {test} from "node:test";
import assert from "node:assert/strict";
const read=(name)=>readFileSync(new URL("../"+name,import.meta.url),"utf8");
test("mobile gallery navigates straight to real demo, desktop retains modal",()=>{
 const source=read("components/templates/TemplateGallery.tsx");
 assert.match(source,/matchMedia\("\(max-width: 760px\)"\)/);
 assert.match(source,/window\.location\.assign\(path/);
 assert.match(source,/"lang="\+language/);
 assert.match(source,/setSelected\(item\)/);
 assert.match(source,/openExperience\(item\)/);
 assert.match(source,/TemplateDemoModal template=\{selected\}/);
});
test("Every standalone Next demo restores the floating information card",()=>{
 const site=read("components/layout/SiteChrome.tsx");
 assert.match(site,/TemplateExperienceInfo slug=\{pathname\.split/);
 assert.match(site,/TemplateLocaleBridge/);
 assert.match(site,/className="template-demo-main athena-route-enter"/);
 const gallery=read("components/templates/TemplateGallery.tsx");
 assert.match(gallery,/TemplateDemoModal template=\{selected\}/);
 assert.match(gallery,/template-card-content/);
});
test("desktop modal controls and sidebar remain unchanged",()=>{
 const modal=read("components/templates/TemplateDemoModal.tsx");
 assert.match(modal,/dialogRef\.current/);
 assert.match(modal,/setDevice\("desktop"\)/);
 assert.match(modal,/setDevice\("mobile"\)/);
 assert.match(modal,/template-demo-info/);
});
test("Digital Creators standalone demo restores information overlay, excluding iframe previews",()=>{
 const html=read("public/immersive/digital-creators/index.html");
 const js=read("public/athena-demo-info.js");
 const css=read("public/athena-demo-info.css");
 assert.match(js,/style.href="\/athena-demo-info\.css(?:\?v=\d+)?"/);
 assert.match(html,/athena-demo-info\.js/);
 assert.match(js,/window\.self!==window\.top/);
 assert.doesNotMatch(js,/get\("athenaInfo"\)/);
 assert.match(js,/sessionStorage\.getItem\(key\)/);
 assert.match(js,/update\(saved!=="collapsed",false,false\)/);
 assert.match(js,/sessionStorage/);
 assert.match(css,/safe-area-inset-bottom/);
 assert.match(css,/min-width:44px/);
});

test("Zoom controls and CSS animation replace three dots on all demos",()=>{
 const widget=read("components/templates/TemplateExperienceInfo.tsx");
 const digital=read("public/athena-demo-info.js");
 const css=read("public/athena-demo-info.css");
 assert.match(widget,/AthenaDemoInfo\?\.mount/);
 assert.match(digital,/asi-handle/);
 assert.doesNotMatch(widget,/•••/);
 assert.match(digital,/panel\.inert=!next/);
 assert.match(digital,/asi-toggle/);
 assert.doesNotMatch(digital,/•••/);
 assert.match(css,/transition:opacity/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
test("SORA removes redundant instruction and arrows, keeps page picker",()=>{
 const src=read("templates/creative-studio/src/components/SoraLivingCover.tsx");
 assert.doesNotMatch(src,/KÉO ẢNH ĐỂ ĐỔI TRANG/);
 assert.doesNotMatch(src,/livingArtworkControls|livingArrows/);
 assert.match(src,/livingPagePicker/);
});
test("Template gallery uses the shared responsive campaign banner and equal cards",()=>{
 const page=read("app/services/web-development/templates/page.tsx");
 const gallery=read("components/templates/TemplateGallery.tsx");
 assert.match(page,/<StudioCampaigns inLibrary\/>/);
 assert.match(gallery,/data-presentation="standard"/);
 assert.match(read("app/athena-interaction-v21.css"),/repeat\(2,minmax\(0,1fr\)\)/);
});
