import test from "node:test";
import assert from "node:assert/strict";
import {issuesForStudioPlan} from "../deploy/studio-only/preflight.mjs";
const plan=()=>({networks:{private:{internal:true}},services:{studio:{build:{context:"."},networks:{private:null},environment:{NODE_ENV:"production",NEXT_PUBLIC_SITE_URL:"http://127.0.0.1:3189",NEXT_PUBLIC_ATHENA_STUDIO_ONLY:"true",NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW:"true",NEXT_PUBLIC_ATHENA_AUTH_ENABLED:"false",NEXT_PUBLIC_ATHENA_GOOGLE_ENABLED:"false"}},proxy:{image:"caddy:2",networks:{private:null},ports:[{host_ip:"127.0.0.1",published:"3189",target:8080}],volumes:[{type:"bind",source:"/repo/deploy/studio-only/Caddyfile",target:"/etc/caddy/Caddyfile",read_only:true}],depends_on:{studio:{condition:"service_healthy"}}}}});
test("local Studio candidate only",()=>assert.deepEqual(issuesForStudioPlan(plan()),[]));
test("reject database, provider variables, external port, public network and write mounts",()=>{
 for(const patch of [
  p=>p.services.db={image:"postgres:17"},
  p=>p.services.studio.environment.NEXT_PUBLIC_ATHENA_AUTH_ENABLED="true",
  p=>p.services.studio.environment.DATABASE_URL="synthetic",
  p=>p.services.proxy.ports[0].host_ip="0.0.0.0",
  p=>p.networks.private.internal=false,
  p=>p.services.proxy.volumes[0].read_only=false,
  p=>p.services.studio.volumes=[{source:"/data"}],
  p=>p.services.studio.privileged=true,
  p=>p.secrets={test:{}}
 ]){const p=plan();patch(p);assert.ok(issuesForStudioPlan(p).length)}
});
