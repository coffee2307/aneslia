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
test("Mobile contact strip has direct links, safe area and reserved scroll space",()=>{
 assert.match(css,/padding-bottom:calc\(62px \+ env/);
 assert.match(css,/\.agency-contact-dock\{position:fixed;inset:auto 0 0/);
 assert.match(css,/\.agency-contact-action\{[^}]*min-height:44px/);
 assert.match(component,/max-width: 760px/);
});
