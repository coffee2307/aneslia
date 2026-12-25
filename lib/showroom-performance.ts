import * as THREE from "three";
import {mergeGeometries} from "three/addons/utils/BufferGeometryUtils.js";

/** Batch only static opaque leaf meshes with identical draw state. Preserve
 * transparent sorting, exact vertex data, materials and original file bytes. */
export function batchShowroomMeshes(root:THREE.Object3D){
 root.updateWorldMatrix(true,true);
 const inverse=root.matrixWorld.clone().invert();
 const groups=new Map<string,THREE.Mesh[]>();
 let before=0,after=0,mergedTriangles=0;
 root.traverse(object=>{
  if(!(object instanceof THREE.Mesh))return;
  before++;
  const g=object.geometry;
  if(object instanceof THREE.SkinnedMesh||object instanceof THREE.InstancedMesh||
    object.children.length||!object.visible||Array.isArray(object.material)||
    object.material.transparent||Object.keys(g.morphAttributes).length||
    !g.index||g.groups.length||g.drawRange.start!==0||g.drawRange.count!==Infinity||
    object.matrixWorld.determinant()<=0)return;
  const attrs=Object.keys(g.attributes).sort();
  if(attrs.some(name=>!(g.attributes[name] instanceof THREE.BufferAttribute)))return;
  const signature=attrs.map(name=>{
   const a=g.attributes[name] as THREE.BufferAttribute;
   return [name,a.itemSize,a.normalized,a.array.constructor.name].join(":");
  }).join("|");
  // All meshes in this group must share effective visibility and rendering state.
  let ancestor=object.parent;
  while(ancestor&&ancestor!==root){if(!ancestor.visible)return;ancestor=ancestor.parent;}
  const key=[object.material.uuid,signature,object.renderOrder,object.layers.mask,object.castShadow,object.receiveShadow,object.frustumCulled].join("/");
  const list=groups.get(key)||[];list.push(object);groups.set(key,list);
 });
 const originals=new Set<THREE.BufferGeometry>();
 const matrix=new THREE.Matrix4();
 for(const meshes of groups.values()){
  if(meshes.length<2)continue;
  const baked=meshes.map(mesh=>mesh.geometry.clone().applyMatrix4(matrix.multiplyMatrices(inverse,mesh.matrixWorld)));
  const geometry=mergeGeometries(baked,false);
  baked.forEach(g=>g.dispose());
  if(!geometry)continue;
  const first=meshes[0];
  geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const batch=new THREE.Mesh(geometry,first.material);
  batch.name="showroom-batch-"+(first.material as THREE.Material).name;
  batch.renderOrder=first.renderOrder;batch.layers.mask=first.layers.mask;
  batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;batch.frustumCulled=first.frustumCulled;
  root.add(batch);
  for(const mesh of meshes){originals.add(mesh.geometry);mesh.removeFromParent();}
  mergedTriangles+=(geometry.index?.count||0)/3;
 }
 const retained=new Set<THREE.BufferGeometry>();
 root.traverse(o=>{if(o instanceof THREE.Mesh){after++;retained.add(o.geometry);}});
 for(const g of originals)if(!retained.has(g))g.dispose();
 return {before,after,mergedTriangles};
}

/** A render-time controller: no quality changes from a single slow frame,
 * never jump the camera to its target simply because the GPU is busy. */
export function createShowroomBudget(mobile:boolean,software:boolean,highQuality=false){
 let pixels=software?(mobile?120000:240000):mobile?(highQuality?1000000:240000):(highQuality?3200000:1800000);
 const minimum=software?90000:mobile?(highQuality?400000:90000):(highQuality?1450000:350000);
 let slow=0,lastChange=-Infinity;
 return {get pixels(){return pixels;},sample(ms:number,now:number){
  slow=ms>28?slow+1:Math.max(0,slow-1);
  if(software||slow<5||now-lastChange<500||pixels<=minimum)return false;
  pixels=Math.max(minimum,Math.round(pixels*.70));
  slow=0;lastChange=now;return true;
 }};
}
