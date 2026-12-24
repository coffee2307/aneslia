import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {resolve,join} from "node:path";
const root=resolve(import.meta.dirname,"..");
const config=JSON.parse(readFileSync(join(root,"src/data/site.json"),"utf8"));
test("HIVEN template has standalone metadata, routes and single-page story",()=>{
 assert.equal(config.slug,"campaign-landing");
 assert.equal(config.title,"Hiven — Raw Honey");
 assert.equal(config.brand,"HIVEN");
 assert.ok(existsSync(join(root,"src/app/page.tsx")));
 assert.ok(existsSync(join(root,"src/components/hiven/HivenStory.tsx")));
 const site=readFileSync(join(root,"src/components/Site.tsx"),"utf8");
 assert.match(site,/HivenStory/);
});
