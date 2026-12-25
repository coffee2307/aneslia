import {rm,stat,readdir} from "node:fs/promises";
import {join} from "node:path";
if(process.env.RENDER==="true"||process.env.RENDER_SERVICE_ID){
 if(process.env.ATHENA_NEXT_DIST_DIR)console.log("Render cache cleanup skipped: custom dist directory");
 else{
 const dir=join(process.cwd(),".next","cache","webpack");
 async function size(p){try{const st=await stat(p);if(!st.isDirectory())return st.size;let n=0;for(const f of await readdir(p))n+=await size(join(p,f));return n}catch(e){if(e.code==="ENOENT")return 0;throw e}}
 try{const bytes=await size(dir);await rm(dir,{recursive:true,force:true});console.log("Removed build-only Webpack cache:",(bytes/1048576).toFixed(1),"MiB. Runtime and public assets preserved.");}catch(e){console.warn("Optional Render cache cleanup skipped:",e.code||e.name)}
 }
}
