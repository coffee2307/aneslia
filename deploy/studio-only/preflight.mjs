// Read-only validation of the exact local candidate rendered Compose JSON.
import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
const keys=o=>Object.keys(o||{}).sort().join(",");
export function issuesForStudioPlan(p){
 const issues=[],s=p?.services||{},web=s.studio||{},proxy=s.proxy||{};
 if(keys(s)!=="proxy,studio")issues.push("Expected exactly Studio and proxy");
 if(keys(p?.networks)!=="private"||p?.networks?.private?.internal!==true)issues.push("Expected private internal network");
 if(keys(p?.volumes)||keys(p?.secrets)||keys(p?.configs))issues.push("Persistent data or secret resources forbidden");
 if(!web.build||web.image||proxy.image!=="caddy:2"||proxy.build)issues.push("Unexpected image/build");
 const expected={NODE_ENV:"production",NEXT_PUBLIC_SITE_URL:"http://127.0.0.1:3189",NEXT_PUBLIC_ATHENA_STUDIO_ONLY:"true",NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW:"true",NEXT_PUBLIC_ATHENA_AUTH_ENABLED:"false",NEXT_PUBLIC_ATHENA_GOOGLE_ENABLED:"false"};
 if(keys(web.environment)!==keys(expected)||Object.entries(expected).some(([k,v])=>String(web.environment?.[k])!==v)||keys(proxy.environment))issues.push("Unexpected environment");
 if((web.ports||[]).length||(web.volumes||[]).length||keys(web.depends_on))issues.push("Unexpected Studio host exposure or dependency");
 const ports=proxy.ports||[];
 if(ports.length!==1||ports[0].host_ip!=="127.0.0.1"||String(ports[0].published)!=="3189"||ports[0].target!==8080||(ports[0].protocol||"tcp")!=="tcp")issues.push("Proxy must bind loopback only");
 const mounts=proxy.volumes||[];
 if(mounts.length!==1||mounts[0].type!=="bind"||mounts[0].target!=="/etc/caddy/Caddyfile"||mounts[0].read_only!==true||!String(mounts[0].source).replaceAll("\\","/").endsWith("/deploy/studio-only/Caddyfile"))issues.push("Unexpected proxy mount");
 if(keys(proxy.depends_on)!=="studio"||proxy.depends_on?.studio?.condition!=="service_healthy")issues.push("Unexpected proxy dependency");
 for(const v of Object.values(s)){
  if(keys(v.networks)!=="private"||v.privileged||v.network_mode||v.pid||v.ipc||v.devices?.length||v.gpus||v.cap_add?.length||v.command||v.entrypoint||v.secrets?.length||v.configs?.length||v.env_file||v.extra_hosts?.length)issues.push("Unexpected service override");
 }
 return [...new Set(issues)];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{const issues=issuesForStudioPlan(JSON.parse(readFileSync(0,"utf8")));console.log(JSON.stringify({profile:"STUDIO_ONLY",scope:"local-config-only",ok:!issues.length,issues}));if(issues.length)process.exitCode=1;}catch{console.error("Invalid Compose JSON");process.exitCode=1;}
}
