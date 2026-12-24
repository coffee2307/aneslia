/* HIVEN motion engine: measured channels with per-axis segments and bezier eases. */
export type EaseName="EJ"|"EP"|"EF"|"EY"|"INTRO";
export type EaseFn=(x:number)=>number;
const CURVES:Record<EaseName,[number,number,number,number]>={
 EJ:[.3,0,.05,1],EP:[.3,0,.15,1],EF:[.25,.1,.25,1],EY:[.5,0,.1,1],INTRO:[.5,0,0,1]
};
function makeBezier(x1:number,y1:number,x2:number,y2:number):EaseFn{
 const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx;
 const cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
 const sx=(t:number)=>((ax*t+bx)*t+cx)*t;
 const sy=(t:number)=>((ay*t+by)*t+cy)*t;
 const dx=(t:number)=>(3*ax*t+2*bx)*t+cx;
 return (x:number)=>{
  if(x<=0)return 0; if(x>=1)return 1;
  let t=x;
  for(let i=0;i<8;i++){const e=sx(t)-x; if(Math.abs(e)<1e-6)break; const d=dx(t); if(Math.abs(d)<1e-6)break; t-=e/d; t=Math.max(0,Math.min(1,t));}
  let lo=0,hi=1; t=Math.max(0,Math.min(1,t));
  for(let i=0;i<20&&Math.abs(sx(t)-x)>1e-6;i++){ if(sx(t)<x)lo=t; else hi=t; t=(lo+hi)/2; }
  return sy(t);
 };
}
const cache=new Map<EaseName,EaseFn>();
export function ease(name:EaseName):EaseFn{
 let fn=cache.get(name);
 if(!fn){const c=CURVES[name]; fn=makeBezier(c[0],c[1],c[2],c[3]); cache.set(name,fn);}
 return fn;
}
class Axis{
 value:number;
 private from:number; private to:number; private delay=0; private dur=0; private t=0; private fn:EaseFn;
 constructor(v:number){this.value=v;this.from=v;this.to=v;this.fn=(x)=>x;}
 set(to:number,delay:number,dur:number,fn:EaseFn){
  this.from=this.value; this.to=to; this.delay=Math.max(0,delay); this.dur=Math.max(1,dur); this.t=0; this.fn=fn;
 }
 snap(to:number){this.value=to;this.from=to;this.to=to;this.delay=0;this.dur=0;this.t=0;}
 get moving(){return this.delay>0||(this.dur>0&&this.t<this.dur);}
 advance(dt:number):boolean{
  if(this.delay>0){const use=Math.min(this.delay,dt); this.delay-=use; dt-=use;}
  if(this.delay>0)return true;
  if(this.dur<=0||this.t>=this.dur){this.value=this.to; return false;}
  this.t=Math.min(this.dur,this.t+dt);
  this.value=this.from+(this.to-this.from)*this.fn(this.t/this.dur);
  return this.t<this.dur;
 }
}
export class Scalar{
 private axis:Axis;
 constructor(v:number){this.axis=new Axis(v);}
 get value(){return this.axis.value;}
 get moving(){return this.axis.moving;}
 set(to:number,delay:number,dur:number,e:EaseName){this.axis.set(to,delay,dur,ease(e));}
 snap(to:number){this.axis.snap(to);}
 advance(dt:number){return this.axis.advance(dt);}
}
export class Vec{
 private axes:Axis[];
 constructor(values:number[]){this.axes=values.map(v=>new Axis(v));}
 get value(){return this.axes.map(a=>a.value);}
 get moving(){return this.axes.some(a=>a.moving);}
 set(to:number[],delay:number|number[],dur:number|number[],e:EaseName|EaseName[]){
  this.axes.forEach((a,i)=>{
   const dl=typeof delay==="number"?delay:(delay[i]??0);
   const du=typeof dur==="number"?dur:(dur[i]??dur[0]);
   const en=typeof e==="string"?e:(e[i]??e[0]);
   a.set(to[i],dl,du,ease(en));
  });
 }
 snap(to:number[]){this.axes.forEach((a,i)=>a.snap(to[i]));}
 advance(dt:number){let m=false; for(const a of this.axes){if(a.advance(dt))m=true;} return m;}
}
