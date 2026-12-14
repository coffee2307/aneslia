import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const component=readFileSync("components/layout/ContactDock.tsx","utf8");
const css=readFileSync("app/athena-studio-editorial.css","utf8");
test("Contact dialog retains all original contact destinations",()=>{
 for(const channel of ['id:"phone"','id:"zalo"','id:"whatsapp"','id:"email"'])assert.ok(component.includes(channel));
 assert.match(component,/className="athena-contact-single"/);
 assert.match(component,/aria-modal="true"/);
 assert.match(component,/previous.current\?\.focus\(\)/);
});
test("Mobile contact entry is in-flow and does not overlay content",()=>{
 assert.match(css,/\.agency-contact-dock\{position:static;display:flex/);
 assert.match(css,/\.athena-contact-single\{[^}]*min-height:44px/);
});
