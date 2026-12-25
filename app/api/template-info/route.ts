import {templates} from "@/lib/templates";
export const dynamic="force-static";
export function GET(){return Response.json(Object.fromEntries(templates.map(t=>[t.slug,{title:t.title,price:t.estimatedPrice}])),{headers:{"Cache-Control":"public, max-age=0, must-revalidate"}})}
