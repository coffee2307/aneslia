import test from "node:test";
import assert from "node:assert/strict";
import {authSettings} from "../lib/auth/config.ts";
import {standaloneIdentityConfig} from "../lib/identity/gate.ts";
import {parseVpsIdentityConfig} from "../lib/identity/vps/config.ts";
import {studioOnlyRequest,studioOnlyBuildIssues} from "../lib/release/studio-only.ts";
test("studio public reads and public informational APIs",()=>{
 for(const p of ["/","/services","/pricing","/contact","/login","/immersive/sora/index.html","/_next/static/chunk.js","/api/health","/api/template-info","/api/readiness"]){
  assert.equal(studioOnlyRequest(p,"GET"),"allow",p);
  assert.equal(studioOnlyRequest(p,"HEAD"),"allow",p);
 }
});
test("all other APIs, callback routes and private pages denied",()=>{
 for(const p of ["/api/identity/get-session","/api/inquiry","/api/athena/workspaces","/api/github/callback","/api/future","/auth/callback","/api/HEALTH/not-allowed"])assert.equal(studioOnlyRequest(p,"GET"),"unavailable",p);
 for(const p of ["/account","/account/projects/1","/admin","/profile","/identity-lab","/account-preview"])assert.equal(studioOnlyRequest(p,"GET"),"private",p);
});
test("no mutation or server action on public routes",()=>{
 for(const m of ["POST","PATCH","PUT","DELETE","OPTIONS"])for(const p of ["/","/contact","/login","/api/health","/api/template-info"])assert.equal(studioOnlyRequest(p,m),"method",p);
 assert.equal(studioOnlyRequest("/api/inquiry","POST"),"unavailable");
});

test("encoded private routes and malformed path fail closed",()=>{
 assert.equal(studioOnlyRequest("/%61pi/identity/get-session","GET"),"unavailable");
 assert.equal(studioOnlyRequest("/%61ccount","GET"),"private");
 for(const p of ["/api/%ZZ","/api/%252fhealth","/api//health","/api/../health","/api/%5cidentity"])assert.equal(studioOnlyRequest(p,"GET"),"unavailable",p);
});
test("candidate build refuses enabled features, secrets and public origins",()=>{
 const e={NEXT_PUBLIC_ATHENA_STUDIO_ONLY:"true",NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW:"true",NEXT_PUBLIC_SITE_URL:"http://127.0.0.1:3189"};
 assert.deepEqual(studioOnlyBuildIssues(e),[]);
 assert.deepEqual(studioOnlyBuildIssues({NEXT_PUBLIC_SITE_URL:"https://athena.test"}),[]);
 for(const patch of [{NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW:"false"},{ATHENA_OWNER_PRODUCTION_GO:"true"},{NEXT_PUBLIC_SITE_URL:"https://athena.test"},{ATHENA_VPS_IDENTITY_ENABLED:"true"},{NEXT_PUBLIC_ATHENA_AUTH_ENABLED:"true"},{DATABASE_URL:"synthetic"},{SUPABASE_SERVICE_ROLE_KEY:"synthetic"}])assert.ok(studioOnlyBuildIssues({...e,...patch}).length);
});

test("Studio-only blocks previously valid legacy and independent identity settings",()=>{
 const e={NODE_ENV:"development",ATHENA_INDEPENDENT_AUTH_ENABLED:"true",ATHENA_IDENTITY_LOCAL_ONLY:"true",ATHENA_LOCAL_PASSWORD_AUTH_ENABLED:"true",NEXT_PUBLIC_SITE_URL:"http://127.0.0.1:3182",BETTER_AUTH_SECRET:"synthetic-only-test-secret-0123456789",ATHENA_IDENTITY_DB_PATH:".qa/fixture.sqlite"};
 assert.ok(standaloneIdentityConfig(e));
 assert.equal(standaloneIdentityConfig({...e,NEXT_PUBLIC_ATHENA_STUDIO_ONLY:"true"}),null);
 const v={NODE_ENV:"production",ATHENA_VPS_IDENTITY_ENABLED:"true",ATHENA_VPS_RELEASE_APPROVED:"true",NEXT_PUBLIC_SITE_URL:"https://athena.test",NEXT_PUBLIC_ATHENA_AUTH_ENABLED:"false",ATHENA_INDEPENDENT_AUTH_ENABLED:"false",ATHENA_VPS_AUTH_ORIGIN:"https://athena.test",ATHENA_VPS_PG_HOST:"postgres",ATHENA_VPS_PG_PORT:"5432",ATHENA_VPS_PG_DATABASE:"athena_identity",ATHENA_VPS_PG_USER:"athena_app",ATHENA_VPS_PG_PASSWORD_FILE:"/run/secrets/athena_pg_password",BETTER_AUTH_SECRET_FILE:"/run/secrets/athena_auth_secret",ATHENA_GOOGLE_OAUTH_CLIENT_ID:"google-client-qa",ATHENA_GOOGLE_OAUTH_CLIENT_SECRET_FILE:"/run/secrets/athena_google_secret"};
 assert.ok(parseVpsIdentityConfig(v));
 assert.equal(parseVpsIdentityConfig({...v,NEXT_PUBLIC_ATHENA_STUDIO_ONLY:"true"}),null);
 const f={NEXT_PUBLIC_ATHENA_STUDIO_ONLY:"false",NEXT_PUBLIC_ATHENA_AUTH_ENABLED:"true",NEXT_PUBLIC_SUPABASE_URL:"https://synthetic.invalid",NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"synthetic-only-test-key-123456789",NEXT_PUBLIC_SITE_URL:"https://athena.test"};
 const before=Object.fromEntries(Object.keys(f).map(k=>[k,process.env[k]]));
 try{Object.assign(process.env,f);assert.equal(authSettings().enabled,true);process.env.NEXT_PUBLIC_ATHENA_STUDIO_ONLY="true";assert.equal(authSettings().enabled,false);}
 finally{for(const [k,v] of Object.entries(before)){if(v===undefined)delete process.env[k];else process.env[k]=v;}}
});
