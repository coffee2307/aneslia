/** Canonical camera chapter angles and angular interpolation for BLACK VELOCITY.
 * Invariant: drag revolutions never enter scroll state. */
export const CHAPTER_YAWS=[.72,1.38,2.12,3.82,5.42] as const;
export const CHAPTER_ELEVATIONS=[2.35,1.98,2.48,2.18,2.55] as const;
export const CHAPTER_DISTANCES=[1,1.04,.99,1.02,1.08] as const;
export const clamp01=(x:number)=>Math.max(0,Math.min(1,x));
export const wrapOrbit=(angle:number)=>Math.atan2(Math.sin(angle),Math.cos(angle));
export const shortestOrbitDelta=(from:number,to:number)=>wrapOrbit(to-from);
export const smooth=(t:number)=>{const x=clamp01(t);return x*x*(3-2*x);};
export const interpolateOrbit=(from:number,to:number,t:number)=>
 wrapOrbit(from+shortestOrbitDelta(from,to)*smooth(t));
/** Monotone cubic shot path. Shared tangents keep angular speed continuous at
 * chapter boundaries, without overshoot or the stop/start of per-shot easing. */
export function narrativeOrbit(progress:number){
 const segment=clamp01(progress)*4;
 const i=Math.min(3,Math.floor(segment)),t=segment-i;
 const tangents=CHAPTER_YAWS.map((v,j)=>{
  if(j===0||j===4)return 0;
  const a=v-CHAPTER_YAWS[j-1],b=CHAPTER_YAWS[j+1]-v;
  return a*b<=0?0:2*a*b/(a+b);
 });
 const t2=t*t,t3=t2*t;
 const a=CHAPTER_YAWS[i],b=CHAPTER_YAWS[i+1];
 return wrapOrbit((2*t3-3*t2+1)*a+(t3-2*t2+t)*tangents[i]+(-2*t3+3*t2)*b+(t3-t2)*tangents[i+1]);
}
/** Fade the manual camera offset rather than jumping to a fixed chapter.
 * Remains continuous if the scroll direction reverses or skips a chapter. */
export function cinematicHandoff(elapsed:number){return smooth(clamp01(elapsed/680));}

export function nextScrollChapter(fromProgress:number,direction:1|-1){
 const p=clamp01(fromProgress)*4;
 return direction===1?Math.min(4,Math.floor(p+1e-5)+1):Math.max(0,Math.ceil(p-1e-5)-1);
}
export function scrollTransition(fromAngle:number,toAngle:number,startProgress:number,endProgress:number,currentProgress:number){
 if(Math.abs(endProgress-startProgress)<1e-5)return wrapOrbit(toAngle);
 return interpolateOrbit(fromAngle,toAngle,(currentProgress-startProgress)/(endProgress-startProgress));
}
