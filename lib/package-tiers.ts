export function getPackageTier(id:string){
 if(["starter","care-basic","ai-widget"].includes(id))return "starter";
 if(["essential","care-plus","ai-knowledge"].includes(id))return "essential";
 if(id==="signature")return "signature";
 return "business";
}
