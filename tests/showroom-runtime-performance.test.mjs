import {test} from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import {batchShowroomMeshes,createShowroomBudget} from "../lib/showroom-performance.ts";
import {projectCarSilhouette} from "../lib/showroom-framing.ts";
function summary(root){
 root.updateWorldMatrix(true,true);
 const points=[];
 let triangles=0;
 root.traverse(o=>{if(!(o instanceof THREE.Mesh))return;
  const a=o.geometry.getAttribute("position");
  triangles+=(o.geometry.index?.count||a.count)/3;
  for(let i=0;i<a.count;i++){const v=new THREE.Vector3().fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);points.push(v);}
 });
 return {triangles,points};
}
test("Opaque batches retain vertices and triangles while leaving glass unmerged",()=>{
 const root=new THREE.Group();root.position.set(.2,.1,-.4);root.scale.set(1.1,1.1,1.1);
 const paint=new THREE.MeshStandardMaterial({color:0x111111});
 const glass=new THREE.MeshStandardMaterial({transparent:true,opacity:.4});
 for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,2,3),i<10?paint:glass);m.geometry.clearGroups();m.position.set(i*.3,0,i*.5);m.rotation.y=i*.12;root.add(m);}
 const old=summary(root);const result=batchShowroomMeshes(root);const next=summary(root);
 assert.equal(result.before,12);assert.equal(result.after,3);assert.equal(next.triangles,old.triangles);
 assert.equal(next.points.length,old.points.length); const remaining=next.points.slice(); for(const point of old.points){const index=remaining.findIndex(candidate=>candidate.distanceTo(point)<1e-5);assert.ok(index>=0,"Vertex differs beyond floating-point tolerance");remaining.splice(index,1);}
 assert.equal(root.children.filter(x=>x.material===glass).length,2);
});
test("Adaptive pixel budget resists isolated stalls and has a lower bound",()=>{
 const b=createShowroomBudget(true,false);assert.equal(b.pixels,240000);
 assert.equal(b.sample(90,0),false);for(let i=1;i<7;i++)b.sample(16,i*17);
 assert.equal(b.pixels,240000);
 for(let i=0;i<5;i++)b.sample(40,100+i*40);
 assert.equal(b.pixels,168000);
 for(let i=0;i<100;i++)b.sample(70,1000+i*70);
 assert.equal(b.pixels,90000);
 const sw=createShowroomBudget(true,true);for(let i=0;i<10;i++)sw.sample(80,i*80);assert.equal(sw.pixels,120000);
});
test("Combined projection matches original per-vertex camera projection",()=>{
 const pivot=new THREE.Group();pivot.position.set(.3,.4,-.2);pivot.rotation.y=.4;
 const camera=new THREE.OrthographicCamera(-3,3,2,-2,.1,50);camera.position.set(6,2,4);camera.lookAt(0,.7,0);camera.updateMatrixWorld(true);
 const points=[new THREE.Vector3(-2,.1,1),new THREE.Vector3(2,.3,-1),new THREE.Vector3(1,1.2,0)];
 pivot.updateMatrixWorld(true);
 const expected=points.map(p=>p.clone().applyMatrix4(pivot.matrixWorld).project(camera));
 const result=projectCarSilhouette(points,pivot,camera);
 assert.ok(Math.abs(result.left-Math.min(...expected.map(p=>p.x)))<1e-7);
 assert.ok(Math.abs(result.right-Math.max(...expected.map(p=>p.x)))<1e-7);
 assert.ok(Math.abs(result.top-Math.max(...expected.map(p=>p.y)))<1e-7);
});
