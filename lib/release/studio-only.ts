/** Foundation website-only policy, independent of Cloud and identity providers. */
export function studioOnlyRequest(path:string,method:string):"allow"|"private"|"unavailable"|"method"{
 let normalized:string;
 try{normalized=decodeURIComponent(path);}catch{return "unavailable";}
 if(/[\\%\u0000-\u001f]/.test(normalized)||normalized.includes("//")||normalized.split("/").some(v=>v==="."||v===".."))return "unavailable";
 const p=normalized.toLowerCase().replace(/\/+$/,"")||"/";
 if(/^\/(account|admin|profile|identity-lab|account-preview)(\/|$)/.test(p))return "private";
 if(/^\/auth(\/|$)/.test(p))return "unavailable";
 if(/^\/api(\/|$)/.test(p)){
  if(!["/api/health","/api/template-info","/api/readiness"].includes(p))return "unavailable";
 }
 if(method!=="GET"&&method!=="HEAD")return "method";
 return "allow";
}

/** Only local noindex candidates are currently authorized by the Foundation. */
export function studioOnlyBuildIssues(env:Readonly<Record<string,string|undefined>>):string[]{
 const issues:string[]=[];
 if(env.NEXT_PUBLIC_ATHENA_STUDIO_ONLY!=="true")return issues;
 if(env.NEXT_PUBLIC_ATHENA_READ_ONLY_PREVIEW!=="true")issues.push("Studio-only candidate must stay read-only/noindex");
 if(env.ATHENA_PUBLIC_SITE_RELEASE_APPROVED==="true"||env.ATHENA_OWNER_PRODUCTION_GO==="true")issues.push("Public release not authorized by this profile");
 try{const u=new URL(env.NEXT_PUBLIC_SITE_URL||"");if(u.protocol!=="http:"||!["127.0.0.1","localhost"].includes(u.hostname)||u.origin!==env.NEXT_PUBLIC_SITE_URL)throw Error()}catch{issues.push("Local canonical origin required")}
 const flags=["NEXT_PUBLIC_ATHENA_AUTH_ENABLED","NEXT_PUBLIC_ATHENA_GOOGLE_ENABLED","ATHENA_INDEPENDENT_AUTH_ENABLED","ATHENA_IDENTITY_LOCAL_ONLY","ATHENA_LOCAL_PASSWORD_AUTH_ENABLED","ATHENA_VPS_IDENTITY_ENABLED","ATHENA_VPS_RELEASE_APPROVED","ATHENA_GMAIL_SENDER_ENABLED","ATHENA_SMTP_ENABLED","ATHENA_OPERATIONS_ENABLED","ATHENA_SITEPULSE_ENABLED"];
 for(const k of flags)if(env[k]==="true")issues.push("Disabled feature flag: "+k);
 for(const [k,v] of Object.entries(env))if(v&&(/^(SUPABASE_|NEXT_PUBLIC_SUPABASE_|UPSTASH_|ATHENA_VPS_PG_|ATHENA_GOOGLE_OAUTH_|ATHENA_GITHUB_OAUTH_|PAYOS_)/.test(k)||["DATABASE_URL","BETTER_AUTH_SECRET","BETTER_AUTH_SECRET_FILE","RESEND_API_KEY","TURNSTILE_SECRET_KEY","ATHENA_GMAIL_REFRESH_TOKEN","ATHENA_GMAIL_CLIENT_SECRET","ATHENA_SMTP_PASSWORD"].includes(k)))issues.push("Unexpected provider setting: "+k);
 return issues;
}
