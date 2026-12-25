import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
test("Homepage restores the original ticker with all three promises",()=>{
 const home=readFileSync("app/page.tsx","utf8");
 const ticker=readFileSync("components/experience/ServiceTicker.tsx","utf8");
 const css=readFileSync("app/athena-unified-theme.css","utf8");
 assert.match(home,/<ServiceTicker\/>/);
 for(const item of ["Hiển thị tốt trên điện thoại","Kiểm thử trước bàn giao","Hỗ trợ theo thỏa thuận"])assert.ok(ticker.includes(item));
 assert.match(ticker,/\[0,1\]\.map/);
 assert.match(css,/animation:athena-marquee-forward 36s linear infinite/);
 assert.match(css,/animation-play-state:paused/);
 assert.doesNotMatch(ticker,/athena-ticker-toggle|setPaused/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
