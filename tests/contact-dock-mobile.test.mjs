import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const component=readFileSync("components/layout/ContactDock.tsx","utf8");
const css=readFileSync("app/athena-unified-theme.css","utf8");
test("Contact dialog retains all original contact destinations",()=>{
 for(const channel of ['id:"phone"','id:"zalo"','id:"whatsapp"','id:"email"'])assert.ok(component.includes(channel));
 assert.match(component,/className="athena-contact-single"/);
 assert.match(component,/aria-modal="true"/);
 assert.match(component,/previous.current\?\.focus\(\)/);
});
test("Mobile contact buttons float independently on the right",()=>{
 assert.match(css,/\.agency-contact-dock\{position:fixed;inset:auto max\(12px/);
 assert.match(css,/\.agency-contact-shortcuts\{display:flex;flex-direction:column/);
 assert.match(css,/\.agency-contact-action\{[^}]*width:48px;min-width:48px;height:48px/);
 assert.match(component,/max-width: 760px/);
 assert.doesNotMatch(css,/\.agency-contact-shortcuts\{[^}]*grid-template-columns:/);
});

test("Menu transitions stagger separate buttons, suppress interaction, and respect reduced motion",()=>{
 assert.match(css,/--dock-delay:260ms/);
 assert.match(css,/--dock-delay:180ms/);
 assert.match(css,/--dock-exit-delay:150ms/);
 assert.match(css,/visibility 0s calc\(320ms \+ var\(--dock-exit-delay\)\)/);
 assert.match(css,/\.agency-mobile-panel\.is-open\) \.agency-contact-dock\{pointer-events:none!important\}/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});

test("Dock is above the menu stacking context while animating",()=>{assert.match(css,/auto;z-index:140;width:auto/);assert.match(css,/translate3d\(64px,8px,0\) scale\(\.62\)/);});
