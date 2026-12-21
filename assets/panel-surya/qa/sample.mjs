// Gunakan transformasi kamera dan keadaan yang juga dipakai oleh renderer.
import {kondisi,pose} from '../src/status.mjs';
import {PerspectiveCamera,Vector3} from 'three';
import keys from '../src/kamera.json' with {type:'json'};
import actions from '../src/aksi.json' with {type:'json'};
import n from '../src/narasi.json' with {type:'json'};
const cam=new PerspectiveCamera(27,16/9,.01,200);
export function sample(f,fps){
 const t=f/fps,[x,y,z,s,e,a]=pose(t,keys);
 const E=e*Math.PI/180,A=a*Math.PI/180,d=360/Math.tan(13.5*Math.PI/180)/s;
 cam.position.set(x+d*Math.sin(A)*Math.cos(E),y+d*Math.sin(E),z+d*Math.cos(A)*Math.cos(E));
 cam.lookAt(x,y,z);cam.updateMatrixWorld();
 function box(cx,cy,cz,r){
  const q=new Vector3(cx,cy,cz).project(cam);
  if(Math.abs(q.z)>1)return null;
  return [(.5+.5*q.x)-s*r/1280,(357-360*q.y-s*r)/720,2*r*s/1280,2*r*s/720];
 }
 const {open,light,shade,split,serap}=kondisi(t,actions);
 const overlays=[{name:'judul',box:[0,0,1,.16]}];
 if(n.some(([a,b])=>t>=a&&t<b))overlays.push({name:'takarir',box:[0,591/720,1,129/720]});
 const facts={valid:[shade,open,split,light].every(v=>v>=0&&v<=1),menyala:light>.5,terbuka:open>.8,tertutup:shade>.98};
 const events={buka:open>0,serap:serap>0,pisah:split>0,pisahLagi:split>0&&t>=actions.ulangi[1],tudung:shade>0,bukaLagi:shade<1,soal:shade>0};
 return {facts,events:{...events,...facts},overlays,boxes:{
  panel:box(-2.6,.4,0,.38),lampu:open<.9?box(3.35,1.32,0,.35):null,
  sel:box(-2.6,.33+.52*open,1.8,.24),kabel:box(1.73,.12,-1.31,.15)
 }};
}
