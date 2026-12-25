/* HIVEN media paths (local music assets) and typography. */
export function imagePath(assetBase:string|undefined,name:string){
 const base=(assetBase||"").replace(/\/+$/,"");
 return `${base}/images/${name}`;
}
export const FONT_CSS="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Playfair+Display:wght@400;500&display=swap";
export const DEVICE_R=1021/720;
