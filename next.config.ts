import type {NextConfig} from "next";

const site=process.env.NEXT_PUBLIC_SITE_URL||"";
const httpsOrigin=/^https:\/\//i.test(site);
const supabaseOrigin=(()=>{
 try{
  if(process.env.NEXT_PUBLIC_ATHENA_AUTH_ENABLED!=="true")return "";
  const origin=new URL(process.env.NEXT_PUBLIC_SUPABASE_URL||"");
  return origin.protocol==="https:"?origin.origin:"";
 }catch{return "";}
})();
const policy=[
 "default-src 'self'",
 "base-uri 'self'",
 "object-src 'none'",
 "frame-ancestors 'none'",
 "form-action 'self'",
 "img-src 'self' data:",
 "font-src 'self' data:",
 "style-src 'self' 'unsafe-inline'",
 // Next.js static hydration uses framework inline scripts; strict nonces are
 // deferred until the verified hosting model supports per-request nonce SSR.
 ["script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",...(process.env.NODE_ENV==="development"?["'unsafe-eval'"]:[])].join(" "),
 ["connect-src 'self' https://challenges.cloudflare.com",supabaseOrigin,...(process.env.NODE_ENV==="development"?["ws://127.0.0.1:*","ws://localhost:*"]:[])].filter(Boolean).join(" "),
 "frame-src 'self' https://challenges.cloudflare.com",
 ...(httpsOrigin?["upgrade-insecure-requests"]:[])
].join("; ");
const headers=[
 {key:"X-Content-Type-Options",value:"nosniff"},
 {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
 {key:"X-Frame-Options",value:"DENY"},
 {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=(), payment=(), usb=()"},
 {key:"Cross-Origin-Opener-Policy",value:"same-origin"},
 {key:"Content-Security-Policy",value:policy},
 ...(httpsOrigin?[{key:"Strict-Transport-Security",value:"max-age=31536000"}]:[])
];
const nextConfig:NextConfig={
 // Dedicated, isolated Next.js build directory for authenticated local preview.
 ...(process.env.ATHENA_NEXT_DIST_DIR?{distDir:process.env.ATHENA_NEXT_DIST_DIR}:{}),
 // Build a minimal single-process image for small VPS hosts only when requested.
 ...(process.env.ATHENA_VPS_STANDALONE_BUILD==="true"?{output:"standalone" as const}:{}),
 poweredByHeader:false,
 devIndicators:false,
 // Private project documents allow up to 8 MiB; request envelope has bounded overhead.
 experimental:{serverActions:{bodySizeLimit:"9mb"},...(process.env.ATHENA_LOW_MEMORY_BUILD==="1"?{cpus:1}:{})},
 async redirects(){return [
  {source:"/templates",destination:"/services/web-development/templates",permanent:true},
  {source:"/dich-vu/:path*",destination:"/services/:path*",permanent:true},
  {source:"/du-an/:path*",destination:"/projects/:path*",permanent:true},
  {source:"/quy-trinh",destination:"/process",permanent:true},
  {source:"/ve-athena",destination:"/about",permanent:true},
  {source:"/san-pham/:path*",destination:"/products/:path*",permanent:true},
  {source:"/bao-gia",destination:"/pricing",permanent:true},
  {source:"/lien-he",destination:"/contact",permanent:true},
  {source:"/phap-ly/quyen-rieng-tu",destination:"/legal/privacy",permanent:true},
  {source:"/phap-ly/dieu-khoan",destination:"/legal/terms",permanent:true},
  {source:"/phap-ly/chinh-sach-dich-vu",destination:"/legal/service-policy",permanent:true},
  {source:"/phap-ly/cookie",destination:"/legal/cookies",permanent:true},
  {source:"/phap-ly",destination:"/legal",permanent:true},
  {source:"/dang-nhap",destination:"/login",permanent:true},
  {source:"/dang-ky",destination:"/signup",permanent:true},
  {source:"/quen-mat-khau",destination:"/forgot-password",permanent:true},
  {source:"/tai-khoan/doi-mat-khau",destination:"/account/change-password",permanent:true},
  {source:"/tai-khoan/du-an/:path*",destination:"/account/projects/:path*",permanent:true},
  {source:"/tai-khoan/ho-tro/:path*",destination:"/account/support/:path*",permanent:true},
  {source:"/tai-khoan",destination:"/account",permanent:true},
  {source:"/quan-tri/du-an/:path*",destination:"/admin/projects/:path*",permanent:true},
  {source:"/quan-tri/ho-tro/:path*",destination:"/admin/support/:path*",permanent:true},
  {source:"/quan-tri",destination:"/admin",permanent:true},
  {source:"/work/:path*",destination:"/projects/:path*",permanent:true},
  {source:"/studio",destination:"/about",permanent:true},
  {source:"/account/du-an/:path*",destination:"/account/projects/:path*",permanent:true},
  {source:"/account/ho-tro/:path*",destination:"/account/support/:path*",permanent:true},
  {source:"/account/doi-mat-khau",destination:"/account/change-password",permanent:true},
  {source:"/admin/du-an/:path*",destination:"/admin/projects/:path*",permanent:true},
  {source:"/admin/ho-tro/:path*",destination:"/admin/support/:path*",permanent:true},
  {source:"/legal/quyen-rieng-tu",destination:"/legal/privacy",permanent:true},
  {source:"/legal/dieu-khoan",destination:"/legal/terms",permanent:true},
  {source:"/legal/chinh-sach-dich-vu",destination:"/legal/service-policy",permanent:true},
  {source:"/legal/cookie",destination:"/legal/cookies",permanent:true},
 ];},
 async headers(){return [
  {source:"/:path*",headers},
  // Browser/CDN caching for immutable-in-session media, with bounded revalidation.
  ...["/immersive/:site/motion-v2/:path*","/immersive/:site/motion-sharp/:path*","/immersive/:site/motion-hd/:path*","/immersive/:site/scrub/:path*","/template-previews/:path*"].map(source=>({source,headers:[{key:"Cache-Control",value:"public, max-age=86400, stale-while-revalidate=604800"}]})),
  // The model URL is versioned; avoid a 3.6 MB re-download or revalidation on every visit.
  {source:"/models/mclaren.glb",headers:[{key:"Cache-Control",value:"public, max-age=31536000, immutable"}]},
  {source:"/models/mclaren-poster.webp",headers:[{key:"Cache-Control",value:"public, max-age=31536000, immutable"}]},
  {source:"/draco/:path*",headers:[{key:"Cache-Control",value:"public, max-age=31536000, immutable"}]},
  // Only interactive demo routes may be embedded by the same Athena origin.
  {source:"/template-demos/:path*",headers:[
   {key:"X-Frame-Options",value:"SAMEORIGIN"},
   {key:"Content-Security-Policy",value:policy
    .replace("frame-ancestors 'none'","frame-ancestors 'self'")
    .replace("img-src 'self' data:","img-src 'self' data: blob:")
    // Embedded WebP glTF textures are decoded through fetch(blob:...) by ImageBitmapLoader.
    // img-src alone is insufficient: the loader also needs this connect-src permission.
    .replace("connect-src 'self'","connect-src 'self' blob:")
    .replace("script-src 'self' 'unsafe-inline'","script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'")
    + "; worker-src 'self' blob:"}
  ]},
  {source:"/template-demos/fashion-archive/:path*",headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'").replace("img-src 'self' data:","img-src 'self' data: blob: https://images.higgs.ai").replace("font-src 'self' data:","font-src 'self' data: https://fonts.gstatic.com").replace("connect-src 'self'","connect-src 'self' blob: https://images.higgs.ai").replace("script-src 'self' 'unsafe-inline'","script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'")+"; worker-src 'self' blob:"}]},
  // Poppy uses local pet photos, Pexels product photography and Google Fonts; same-origin preview only.
  {source:"/template-demos/pet-store/:path*",headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'").replace("img-src 'self' data:","img-src 'self' data: https://images.pexels.com").replace("font-src 'self' data:","font-src 'self' data: https://fonts.gstatic.com").replace("style-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com")}]},
  // HIVEN campaign landing loads its owner-supplied remote media and Google Fonts (exact URLs, not re-hosted).
  {source:"/template-demos/campaign-landing/:path*",headers:[
   {key:"X-Frame-Options",value:"SAMEORIGIN"},
   {key:"Content-Security-Policy",value:policy
    .replace("frame-ancestors 'none'","frame-ancestors 'self'")
    .replace("img-src 'self' data:","img-src 'self' data: blob: https://images.higgs.ai https://d8j0ntlcm91z4.cloudfront.net")
    .replace("font-src 'self' data:","font-src 'self' data: https://fonts.gstatic.com")
    .replace("style-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com")
    .replace("connect-src 'self'","connect-src 'self' blob:")
    .replace("script-src 'self' 'unsafe-inline'","script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'")
    .replace("frame-src 'self' https://challenges.cloudflare.com","frame-src 'self' https://challenges.cloudflare.com; media-src https://d8j0ntlcm91z4.cloudfront.net")
    + "; worker-src 'self' blob:"}
  ]},
  {source:'/immersive/bep-chuyen/:path*',headers:[{key:'X-Frame-Options',value:'SAMEORIGIN'},{key:'Content-Security-Policy',value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'")}]},
  {source:'/immersive/meridian/:path*',headers:[{key:'X-Frame-Options',value:'SAMEORIGIN'},{key:'Content-Security-Policy',value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'")}]},
  {source:"/immersive/my-kayyy/:path*",headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'")+"; media-src 'self'"}]},
  {source:"/immersive/an-nhien/:path*",headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'").replace("img-src 'self' data:","img-src 'self' data: https://images.higgs.ai")}]},
  {source:"/immersive/velar/:path*",headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'").replace("img-src 'self' data:","img-src 'self' data: blob: https://images.higgs.ai")}]},
  {source:"/immersive/mellow/:path*",headers:[{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Content-Security-Policy",value:policy.replace("frame-ancestors 'none'","frame-ancestors 'self'")+"; media-src 'self' https://d8j0ntlcm91z4.cloudfront.net"}]},
  // SORA static freight demo: allow only same-origin Athena previews.
  {source:"/immersive/sora/:path*",headers:[
   {key:"X-Frame-Options",value:"SAMEORIGIN"},
   {key:"Content-Security-Policy",value:policy
    .replace("frame-ancestors 'none'","frame-ancestors 'self'")
    + "; media-src 'self' https://d8j0ntlcm91z4.cloudfront.net"}
  ]},
  // Qrio public showcase can be framed by Athena only; its private backend is never exposed.
  {source:"/immersive/qrio/:path*",headers:[
   {key:"X-Frame-Options",value:"SAMEORIGIN"},
   {key:"Content-Security-Policy",value:policy
    .replace("frame-ancestors 'none'","frame-ancestors 'self'")
    .replace("font-src 'self' data:","font-src 'self' data: https://fonts.gstatic.com https://cdnjs.cloudflare.com")
    .replace("style-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com")
    .replace("script-src 'self' 'unsafe-inline'","script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://unpkg.com")
    .replace("img-src 'self' data:","img-src 'self' data: blob:")
    .replace("connect-src 'self'","connect-src 'self' blob:")}
  ]},
  // Independently compiled Digital Creators must be frameable only by Athena's own gallery.
  // The original site's self-hosted assets and font links require route-specific policy.
  {source:"/immersive/digital-creators/:path*",headers:[
   {key:"X-Frame-Options",value:"SAMEORIGIN"},
   {key:"Content-Security-Policy",value:policy
    .replace("frame-ancestors 'none'","frame-ancestors 'self'")
    .replace("font-src 'self' data:","font-src 'self' data: https://fonts.gstatic.com")
    .replace("style-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline' https://fonts.googleapis.com")}
  ]}
 ];}
};
export default nextConfig;
