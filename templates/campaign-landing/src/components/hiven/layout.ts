/* SONIQ layout: two units (s cover, c contain), desktop and portrait. */
import {DEVICE_R} from "./assets";
import type {IconName} from "./icons";
export type Key={x:number;y:number;w:number};
export type ChipSpec={name:string;benefit:string;icon:IconName};
export type RowSpec={title:string;text:string;icon:IconName};
export const CHIPS:ChipSpec[]=[
 {name:"40h Playtime",benefit:"A full week of listening",icon:"battery"},
 {name:"Adaptive ANC",benefit:"Silence on demand",icon:"anc"},
 {name:"Spatial Audio",benefit:"Sound that moves around you",icon:"spatial"},
 {name:"Hi-Res 24-bit",benefit:"Studio detail in every note",icon:"hires"},
 {name:"Fast Charge",benefit:"Ten minutes, five hours",icon:"charge"}
];
export const ROWS:RowSpec[]=[
 {title:"All-Day Comfort",text:"Memory-foam cushions and a light steel frame keep pressure off after hour ten.",icon:"comfort"},
 {title:"Focus On Demand",text:"Adaptive noise cancelling reads the room and softens the world around you.",icon:"focus"},
 {title:"Studio-Grade Drivers",text:"Hand-tuned 40 mm drivers keep vocals clear and bass tight at any volume.",icon:"driver"}
];
export type Layout={
 portrait:boolean;vw:number;vh:number;c:number;s:number;ul:number;ut:number;
 frame:{left:number;top:number;w:number;h:number};
 K0:Key;K1:Key;K2:Key;K4:Key;
 chips:{cx:number;cy:number}[];
 chip:{d:number;name:number;line:number;maxW:number};
 rows:{left:number;right:number;top:number;translateY:number;rt:number;rh:number;rp:number;rg:number;rw:number;gap:number};
 cta:{top:number;tagline:number;button:number;gap:number};
 wordmark:{fontSize:number;top:number;targetWidth:number};
 nav:{font:number};
 K0top:number;
};
export function computeLayout(vw:number,vh:number,navBottom:number,labelBottom:number,measureWord:(px:number)=>number):Layout{
 const portrait=vw/vh<0.9;
 const c=Math.min(vw/1440,vh/900),s=Math.max(vw/1440,vh/900);
 const fl=(vw-1440*s)/2,ft=(vh-900*s)/2;
 const ul=(vw-1440*c)/2,ut=(vh-900*c)/2;
 const F=(x:number,y:number,w:number):Key=>({x:fl+x*s,y:ft+y*s,w:w*s});
 const U=(x:number,y:number,w:number):Key=>({x:ul+x*c,y:ut+y*c,w:w*c});
 const frame={left:fl,top:ft,w:1440*s,h:900*s};
 let K0:Key,K1:Key,K2:Key,K4:Key;
 let chips:{cx:number;cy:number}[],chip:{d:number;name:number;line:number;maxW:number};
 let rows:Layout["rows"],cta:Layout["cta"];
 if(!portrait){
  const d=Math.max(44,116*c),name=Math.max(12,21*c),line=Math.max(11,17.5*c);
  const kx=Math.max(c,0.96*vw/1440);
  const dy=Math.max(0,navBottom+6-(ut+196*c-d/2));
  const pos:[number,number][]=[[230,421],[454,268],[720,196],[988,278],[1212,439]];
  chips=pos.map(([x,y])=>({cx:vw/2+(x-720)*kx,cy:ut+y*c+dy}));
  chip={d,name,line,maxW:2.3*d};
  K0=F(720,520,280);
  K1=U(720,1012,466); K1.y+=dy;
  K2=U(470,660,300);
  K4=F(720,765,160);
  const rt=Math.max(48,96*c),rh=Math.max(14,25*c),rp=Math.max(11,16.5*c),rg=Math.max(14,40*c),rw=Math.max(200,330*c);
  rows={left:ul+915*c,right:0,top:vh*0.5,translateY:-44,rt,rh,rp,rg,rw,gap:0.28*rt};
  cta={top:ut+90*c,tagline:Math.max(17,34*c),button:Math.max(12,16*c),gap:Math.max(16,30*c)};
 }else{
  const d=Math.min(Math.max(58,0.17*vw),96),name=Math.min(Math.max(12,0.034*vw),17),line=Math.min(Math.max(11,0.029*vw),15);
  const top=Math.max(64,0.06*vh)+d/2+8;
  const specRow2=top+d+Math.max(84,0.10*vh);
  // No-overlap guarantee for dense portrait tablets: lowest row-1 label stays clear of row-2 circles.
  const sideY=top+0.70*d;
  const labelH=0.2*d+name*1.2+2+line*1.3;
  const row2=Math.max(specRow2,sideY+1.05*d+labelH+14);
  const rel:[number,number][]=[[0.25,row2],[0.20,sideY],[0.50,top],[0.80,sideY],[0.75,row2]];
  chips=rel.map(([fx,y])=>({cx:fx*vw,cy:y+0.55*d}));
  chip={d,name,line,maxW:2.0*d};
  K0=F(720,490,290); K0.w=Math.min(K0.w,0.48*vw);
  const w1=Math.min(0.72*vw,0.42*vh);
  const y1=Math.max(vh+0.10*w1*DEVICE_R,labelBottom+10+w1*DEVICE_R);
  K1={x:vw/2,y:y1,w:w1};
  const w2=Math.min(0.36*vw,0.20*vh),y2=0.80*vh;
  K2={x:vw/2,y:y2,w:w2};
  K4=F(720,765,160);
  const rt=Math.min(Math.max(48,0.13*vw),76),rh=Math.min(Math.max(15,0.042*vw),22),rp=Math.min(Math.max(12,0.033*vw),16),rg=Math.min(Math.max(12,0.022*vh),26);
  const side=Math.max(18,0.06*vw);
  rows={left:side,right:side,top:Math.max(64,0.07*vh)+10,translateY:0,rt,rh,rp,rg,rw:0,gap:0.28*rt};
  cta={top:Math.max(84,0.13*vh),tagline:Math.min(Math.max(16,0.052*vw),34),button:14,gap:20};
 }
 const deviceH=K0.w*DEVICE_R, deviceTop=K0.y-deviceH;
 const target=portrait?0.92*vw:Math.min(880*s,0.84*vw);
 const w100=measureWord(100)||100;
 const fontSize=100*target/w100;
 // Wordmark sits on the water below the floating headphones, not behind the headband.
 const gap=portrait?Math.max(12,22*c):Math.max(20,34*c);
 let wTop=K0.y+gap;
 const maxTop=vh-fontSize-70*c;
 if(wTop>maxTop)wTop=Math.max(K0.y-deviceH*0.06,maxTop);
 return {portrait,vw,vh,c,s,ul,ut,frame,K0,K1,K2,K4,chips,chip,rows,cta,wordmark:{fontSize,top:wTop,targetWidth:target},nav:{font:Math.max(13,17*c)},K0top:deviceTop};
}
