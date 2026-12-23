import {normalizeAnesliaEnv} from "../../env-compat.mjs";
/**
 * Phase 8C.4: provider-neutral, fail-closed VPS identity configuration.
 * This module never reads files or touches the network, so it can be audited offline.
 */
export type VpsOAuth={clientId:string;clientSecretFile:string};
export type VpsIdentityConfig={
 origin:string;
 database:{host:string;port:number;name:string;user:string;passwordFile:string};
 authSecretFile:string;
 google?:VpsOAuth;
 github?:VpsOAuth;
 gmail?:{
  sender:string;clientId:string;clientSecretFile:string;refreshTokenFile:string;
 };
 smtp?:{
  sender:string;host:string;port:465|587;username:string;passwordFile:string;
 };
};
const AUTH_SECRET="/run/secrets/athena_auth_secret";
const PG_SECRET="/run/secrets/athena_pg_password";
const SECRET_FILES={
 google:"/run/secrets/athena_google_secret",
 github:"/run/secrets/athena_github_secret",
 gmailClient:"/run/secrets/athena_gmail_secret",
 gmailRefresh:"/run/secrets/athena_gmail_refresh",
 smtpPassword:"/run/secrets/athena_smtp_password"
} as const;
function pair(env:NodeJS.ProcessEnv,which:"GOOGLE"|"GITHUB",path:string):VpsOAuth|null|undefined{
 const id=env["ANESLIA_"+which+"_OAUTH_CLIENT_ID"]||"";
 const file=env["ANESLIA_"+which+"_OAUTH_CLIENT_SECRET_FILE"]||"";
 if(!id&&!file)return undefined;
 if(id.length<6||id.length>250||file!==path)return null;
 return {clientId:id,clientSecretFile:file};
}
export function parseVpsIdentityConfig(env:NodeJS.ProcessEnv=process.env):VpsIdentityConfig|null{
 env=normalizeAnesliaEnv(env);
 if(env.ANESLIA_VPS_IDENTITY_ENABLED!=="true"||env.ANESLIA_VPS_RELEASE_APPROVED!=="true")return null;
 // The existing Supabase Auth and local-only proof-of-concept must stay separate.
 if(env.NEXT_PUBLIC_ANESLIA_AUTH_ENABLED!=="false"||
  env.ANESLIA_INDEPENDENT_AUTH_ENABLED==="true")return null;
 const origin=env.ANESLIA_VPS_AUTH_ORIGIN||"";
 if(!origin||origin!==env.NEXT_PUBLIC_SITE_URL)return null;
 let url:URL;
 try{url=new URL(origin);}catch{return null;}
 if(url.origin!==origin||url.username||url.password||url.pathname!=="/"||url.search||url.hash)
  return null;
 const local=env.NODE_ENV==="development"&&env.ANESLIA_VPS_LOCAL_TEST==="true"&&
  url.protocol==="http:"&&["localhost","127.0.0.1"].includes(url.hostname);
 if(!local&&!(env.NODE_ENV==="production"&&url.protocol==="https:"))return null;
 const dbHost=env.ANESLIA_VPS_PG_HOST||"";
 const dbName=env.ANESLIA_VPS_PG_DATABASE||"";
 const dbUser=env.ANESLIA_VPS_PG_USER||"";
 const port=Number(env.ANESLIA_VPS_PG_PORT||"");
 if(!["postgres","localhost","127.0.0.1"].includes(dbHost)||
  dbName!=="athena_identity"||dbUser!=="athena_app"||
  !Number.isInteger(port)||port<1||port>65535||
  env.ANESLIA_VPS_PG_PASSWORD_FILE!==PG_SECRET||
  env.BETTER_AUTH_SECRET_FILE!==AUTH_SECRET)return null;
 const google=pair(env,"GOOGLE",SECRET_FILES.google);
 const github=pair(env,"GITHUB",SECRET_FILES.github);
 if(google===null||github===null)return null;
 let gmail:VpsIdentityConfig["gmail"];
 if(env.ANESLIA_GMAIL_SENDER_ENABLED==="true"){
  const sender=env.ANESLIA_GMAIL_SENDER||"";
  const clientId=env.ANESLIA_GMAIL_CLIENT_ID||"";
  if(!/^[^\s@<>]+@[^\s@<>]+\.[A-Za-z]{2,}$/.test(sender)||sender.length>254||
   clientId.length<6||clientId.length>250||
   env.ANESLIA_GMAIL_CLIENT_SECRET_FILE!==SECRET_FILES.gmailClient||
   env.ANESLIA_GMAIL_REFRESH_TOKEN_FILE!==SECRET_FILES.gmailRefresh)return null;
  gmail={sender,clientId,clientSecretFile:SECRET_FILES.gmailClient,
   refreshTokenFile:SECRET_FILES.gmailRefresh};
 }
 let smtp:VpsIdentityConfig["smtp"];
 if(env.ANESLIA_SMTP_ENABLED==="true"){
  const host=(env.ANESLIA_SMTP_HOST||"").toLowerCase();
  const port=Number(env.ANESLIA_SMTP_PORT||"");
  const sender=env.ANESLIA_SMTP_SENDER||"";
  const username=env.ANESLIA_SMTP_USERNAME||"";
  if(!/^(?=.{4,253}$)[a-z0-9](?:[a-z0-9.-]*[a-z0-9])$/.test(host)||
   !host.includes(".")||host.includes("..")||
   /(?:\.internal|\.localhost|\.local)$/.test(host)||
   /^(?:localhost|127\.|10\.|192\.168\.|169\.254\.)/.test(host)||
   (port!==465&&port!==587)||
   !/^[^\s@<>]+@[^\s@<>]+\.[A-Za-z]{2,}$/.test(sender)||sender.length>254||
   username.length<3||username.length>254||
   env.ANESLIA_SMTP_PASSWORD_FILE!==SECRET_FILES.smtpPassword)return null;
  smtp={sender,host,port:port as 465|587,username,passwordFile:SECRET_FILES.smtpPassword};
 }
 // Failover must preserve the customer-visible sender identity.
 if(gmail&&smtp&&gmail.sender.toLowerCase()!==smtp.sender.toLowerCase())return null;
 // No active Google/GitHub/mail configuration = no login routes.
 if(!google&&!github&&!gmail&&!smtp)return null;
 return {
  origin,
  authSecretFile:AUTH_SECRET,
  database:{host:dbHost,port,name:dbName,user:dbUser,passwordFile:PG_SECRET},
  ...(google?{google}:{}),...(github?{github}:{}),...(gmail?{gmail}:{}),...(smtp?{smtp}:{})
 };
}
