import {packageIds} from "@/lib/package-details";
import {offerings} from "@/lib/offerings";
import {publicProjects} from "@/data/projects";
import {templates} from "@/lib/templates";
// Only published marketing routes. Never include application, API, preview or demo URLs.
export const publicSeoPaths=Object.freeze(Array.from(new Set(["/","/services",...offerings.map(x=>"/services/"+x.slug),"/services/web-development/templates",...templates.map(x=>"/templates/"+x.slug),"/projects",...publicProjects.map(x=>"/projects/"+x.slug),"/products","/products/sitepulse","/about","/process","/pricing",...packageIds.map(id=>"/pricing/"+id),"/start","/contact","/legal","/legal/privacy","/legal/terms","/legal/cookies","/legal/service-policy","/tools/seo"])));
