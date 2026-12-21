import {kondisi,pose} from './status.mjs';
// Koordinat 3D. X ke kanan, Y ke atas, Z mendekati penonton.
import {PerspectiveCamera,Vector3} from 'three';
import keys from './kamera.json';
import aksi from './aksi.json';
const TAU=Math.PI*2, rad=TAU/360, clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t;
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const grad=(g,cs)=>{cs.forEach((v,i)=>g.addColorStop(i/(cs.length-1),v));return g};
export function draw(canvas,t){
 const c=canvas.getContext('2d'),[cx,cy,cz,scale,el,az]=pose(t,keys);
 c.setTransform(canvas.width/1280,0,0,canvas.width/1280,0,0);
 const cam=new PerspectiveCamera(27,16/9,.01,200);
 const dist=360/Math.tan(13.5*rad)/scale,E=el*rad,A=az*rad;
 cam.position.set(cx+dist*Math.sin(A)*Math.cos(E),cy+dist*Math.sin(E),cz+dist*Math.cos(A)*Math.cos(E));
 cam.lookAt(cx,cy,cz);cam.updateMatrixWorld();
 const vec=new Vector3();
 function p(x,y,z){vec.set(x,y,z).project(cam);return [640+640*vec.x,357-360*vec.y]}
 const step=(a,b)=>ease((t-a)/(b-a)),window=(a,b,d=.26)=>step(a,a+d)*(1-step(b-d,b));
 const {open,shade,light,split,serap}=kondisi(t,aksi);
 const neg='#63f2ed',pos='#ff927a',sun='#ffd369',ice='#e5f5ff';
 function alpha(op,fn){if(op<=0)return;c.save();c.globalAlpha*=op;fn();c.restore()}
 function line(pts,col,w=1,fill=false){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke()}}
 const tube=(pts,col,w)=>line(pts.map(a=>p(...a)),col,w);
 function poly(pts,colors,side=false){let vs=pts.map(v=>p(...v)),a=vs[0],b=vs[side?1:2];line(vs,Array.isArray(colors)?grad(c.createLinearGradient(...a,...b),colors):colors,1,true)}
 function circle([x,y],r,col){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fillStyle=col;c.fill()}
 function glow([x,y],r,color){circle([x,y],r,grad(c.createRadialGradient(x,y,0,x,y,r),[color+'8a',color+'26',color+'00']))}
 function text([x,y],str,size,color){c.font='700 '+size+'px "Plus Jakarta Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y)}
 function label(target,str,col,dx,dy,opacity=1){
  alpha(opacity,()=>{const [a,b]=p(...target);c.font='700 19px "Plus Jakarta Sans",sans-serif';const w=c.measureText(str).width+30;
   const x=Math.max(w/2+44,Math.min(1236-w/2,a+dx)),y=Math.max(154,Math.min(550,b+dy));
   line([[a,b],[a+(x-a)*.38,y],[x,y]],col,1.6);circle([a,b],4,col);
   c.beginPath();c.roundRect(x-w/2,y-20,w,40,10);c.fillStyle='#071926f5';c.fill();c.strokeStyle=col;c.lineWidth=1.2;c.stroke();text([x,y],str,19,col)
  });
 }
 function slab(x,y,z,w,d,h,top,front,side){
  const l=x-w/2,r=x+w/2,u=z-d/2,v=z+d/2,b=y-h;
  if(cam.position.x>r||cam.position.x<l){
   const q=cam.position.x>r?r:l;poly([[q,y,u],[q,y,v],[q,b,v],[q,b,u]],side,true)
  }
  poly([[l,y,v],[r,y,v],[r,b,v],[l,b,v]],front,true);
  if(cam.position.y>y)poly([[l,y,u],[r,y,u],[r,y,v],[l,y,v]],top);
  tube([[l,y,v],[r,y,v]],'#c1e6ff66',1.4);
 }
 function orb(at,r,color,symbol=''){
  const [x,y]=p(...at);glow([x,y],r*2.1,color);
  circle([x,y],r,grad(c.createRadialGradient(x-r*.25,y-r*.45,0,x,y,r*1.07),['#fff',color,color,'#112842']));
  if(symbol)text([x,y-r*.04],symbol,r*1.3,'#071932');
 }
 c.fillStyle=grad(c.createRadialGradient(550,300,0,650,330,850),['#1c4058','#102b42','#061323']);c.fillRect(0,0,1280,720);
 // Garis referensi bidang perspektif
 alpha(1-open,()=>{for(let i=-9;i<=9;i++){
  tube([[i,-.22,-8],[i,-.22,3.8]],'#7fb0d214',1);
  tube([[-12,-.22,i*.6],[12,-.22,i*.6]],'#7fb0d214',1);
 }});
 const x=-2.6,L=3.35,Z=1.8;
 // Sirkuit tertutup, terminal negatif belakang ke lampu, kembali ke terminal positif.
 const wire=[[-.24,.48,-1.31],[.29,.48,-1.31],[.66,.12,-1.31],[L,.12,-1.31],[L,.12,0],[L,.12,1.35],[.65,.12,1.35],[.27,.18,1.35],[-.22,.18,1.35]];
 const lengths=wire.slice(1).map((b,i)=>Math.hypot(...b.map((v,j)=>v-wire[i][j])));
 const total=lengths.reduce((a,b)=>a+b,0);
 alpha(1-open,()=>{
  tube(wire,'#061321',scale*.117);tube(wire,'#447a94',scale*.075);tube(wire,'#a4c5d3',scale*.022);
  alpha(light,()=>{tube(wire,'#32b9c8',scale*.052);
   for(let i=0;i<15;i++){let d=((t*1.72+i*total/15)%total);
    for(let j=0;j<lengths.length;j++){
     if(d<=lengths[j]){const v=wire[j].map((n,k)=>mix(n,wire[j+1][k],d/lengths[j]));orb(v,scale*.051,neg);break}
     d-=lengths[j]
    }
   }
  })
 });
 // Sel dan penampang aktif
 const mid=.33+.52*open, thick=.14+.58*open;
 alpha(1-open*.9,()=>slab(x,.10,0,5.18,3.70,.17,['#a1bcc8','#374d69'],['#4d6680','#8ca6b6','#334760'],['#1f3850','#5c7796']));
 slab(x,mid,0,5,3.6,thick,['#fa9f81','#a65159'],['#73323f','#c35457','#9f4355','#76394e'],['#ad4d56','#5c303a']);
 slab(x,mid+thick,0,5,3.6,thick,['#397fba','#195788','#3289b2'],['#124f7e','#257eab','#165283','#204d75'],['#22567f','#0e3354']);
 alpha(open,()=>{
  tube([[x-2.5,mid,1.811],[x+2.5,mid,1.811]],'#fff3bb',3);
  for(let i=0;i<6;i++)for(let k of [-1,1])tube([[x-2.49,mid+k*thick*i/6,Z],[x+2.49,mid+k*thick*i/6,Z]],'#cdefef20',1)
 });
 const top=mid+thick+.105;
 alpha(1-open,()=>{
  slab(x,top,0,5.12,3.67,.11,['#dee8ef','#5e849f','#dcf1fc'],['#8299ab','#c5dded','#63829c'],['#3a5163','#a9c2cd']);
  const yy=top+.008;
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
   const l=x-2.47+i*.826,r=l+.807,u=-1.73+j*.87,v=u+.848;
   poly([[l,yy,u],[r,yy,u],[r,yy,v],[l,yy,v]],['#19368b','#195fa0','#101f54']);
   for(let n=1;n<8;n++)tube([[l,yy,u+.106*n],[r,yy,u+.106*n]],'#a6cfff66',.78);
   for(let n=1;n<3;n++)tube([[l+.269*n,yy,u],[l+.269*n,yy,v]],'#e1f4ff98',1.4)
  }
  poly([[x-2.48,yy,-1.74],[x-.5,yy,-1.74],[x+1.2,yy,1.74],[x-.18,yy,1.74]],'#a4d9ff1f')
 });
 const base=mid+thick+.1*(1-open);
 alpha(light*(1-step(13.45,14.18)+step(28.65,29.95)),()=>{
  for(let i=0;i<7;i++){
   const a=x-1.93+i*.64,z=-1.18+(i*5%7)*.34;
   const b=[a,base+.03,z],s=[a-1.15,base+3,z-.4],v=(t*.74+.31*i)%1;
   tube([s,b],'#ffd95324',6);tube([s,b],'#ffe79095',1.8);
   orb(s.map((q,j)=>mix(q,b[j],v)),scale*.041,sun);
   alpha(v**4,()=>glow(p(...b),scale*.26,sun));
  }
 });
 if(shade>0){
  const h=1.25+(1-shade)*3.8;
  slab(x,h,0,5.33,3.97,.105,['#8298a7','#435b74','#273f56'],['#8da9bb','#4f6576'],['#3f5264','#8699ad']);
  for(let i=-2;i<=2;i++)tube([[x-2.29,h+.01,i*.6],[x+2.29,h+.01,i*.6]],'#11273988',2);
 }
 // Model pasangan pembawa muatan

 alpha(window(13.77,15.73,.16),()=>{
  const v=serap,end=[x,mid,1.852],start=[x-.87,mid+1.14,1.852];
  const q=start.map((n,j)=>mix(n,end[j],v));
  tube([start,q],sun,3);orb(q,15,sun);
  label(q,'Foton',sun,-180,-48,window(13.98,15.43,.15));
 });
 alpha(window(15.33,16.2,.28),()=>glow(p(x,mid,1.86),95,sun));
 alpha(window(15.45,28,.35)*(1-window(22.25,23.24,.42)),()=>{
  for(let i=-2;i<=2;i++){
   const xx=x+i*.84;
   alpha(i===0?1:step(16.53,17.65),()=>{
    for(let k of [-1,1]){
     const y=mid+k*(.123+split*.353);
     orb([xx+.022*Math.sin(t*4+i),y+.014*Math.sin(t*5+i),1.848],scale*.095,k===1?neg:pos,k===1?'−':'+')
    }
   });
   alpha(window(18.66,22.23)*step(19.78,20.6)+window(24.99,27.4)*step(25,25.92),()=>{
    for(let k of [-1,1]){
     const q=mid+k*.285;
     tube([[xx,mid+k*.045,1.85],[xx,q,1.85]],ice,2.6);
     tube([[xx-.03,q-k*.043,1.85],[xx,q,1.85],[xx+.03,q-k*.043,1.85]],ice,2.6)
    }
   });
  }
 });
 // Lampu pijar, alas keramik dan ulir logam
 alpha(1-open,()=>{
  slab(L,.23,0,1.23,1.12,.23,['#f0f6fa','#799db4'],['#9eb9d1','#cfdfef','#648097'],['#627e99','#bad5ed']);
  const [bx,by]=p(L,1.32,0),r=scale*.577;
  function ring(y,w,h,colors){
   let [a,b]=p(L,y,0);
   const rx=w*scale,ry=rx*Math.sin(E)*.78;
   let g=grad(c.createLinearGradient(a-rx,b,a+rx,b),colors);
   c.fillStyle=g;c.beginPath();c.ellipse(a,b+h*scale,rx,ry,0,0,TAU);c.fill();c.fillRect(a-rx,b,2*rx,h*scale);
   c.beginPath();c.ellipse(a,b,rx,ry,0,0,TAU);c.fillStyle=colors[1];c.fill()
  }
  ring(.46,.371,.22,['#1e354a','#577282','#162535']);
  for(let i=0;i<5;i++)ring(.522+i*.065,.25,.06,['#324455','#a7bbc5','#fff','#687684','#192835']);
  const ball=[bx,by];
  alpha(light,()=>{glow(ball,r*3.3,'#ffb129');glow(ball,r*1.87,'#ffb932')});
  let g=grad(c.createRadialGradient(bx-r*.16,by-r*.16,0,bx,by,r),['#6f889433','#83bed84d','#7ab6d54a','#b1ebffa6']);
  circle(ball,r,g);
  alpha(light,()=>{circle(ball,r,grad(c.createRadialGradient(bx,by,1,bx,by,r),['#fffde2','#fff19e','#ffb736dd','#ffdb67aa']));glow(ball,r*1.33,'#ffec82')});
  for(let k of [-1,1])line([[bx+k*.12*r,by+.91*r],[bx+k*.32*r,by+.05*r]],'#755d44',scale*.021);
  const filament=Array.from({length:11},(_,i)=>[bx+(-.32+i*.064)*r,by+(i%2?-.09:.05)*r]);
  line(filament,'#835f37',4);alpha(light,()=>line(filament,'#fffefa',4));
  c.strokeStyle='#ffffffc7';c.lineWidth=r*.061;c.beginPath();c.arc(bx,by,r*.84,3.67,4.46);c.stroke();
  c.strokeStyle='#fffc';c.lineWidth=1.65;c.beginPath();c.arc(bx,by,r,0,TAU);c.stroke();
 });
 // Keterangan tetap tajam di ruang layar, ujung garis mengikuti objek.
 label([L+.35,1.5,0],'Lampu DC',sun,205,-65,window(2.64,4.51)+window(33.81,35.2));
 label([x+.46,base,.16],'Sel surya',ice,222,-124,window(5.46,9.36));
 label([x+.56,mid+.28,1.8],'Silikon',ice,222,-94,window(10.15,13.26));
 label([x+.073,mid+.177,1.85],'Elektron (−)',neg,214,-115,window(15.68,18.23));
 label([x+.42,mid,1.85],'Medan listrik internal',sun,207,-142,window(18.41,22.17));
 label([x+1.77,mid+.123+split*.353,1.85],'Elektron (−)',neg,144,-62,window(22.98,27.86));
 label([x+1.77,mid-.123-split*.353,1.85],'Lubang (+)',pos,144,61,window(23.73,27.86));
 label([1.73,.12,-1.31],'Aliran elektron',neg,67,-88,window(31.76,33.42)+window(36.28,39.75));
 label([x+.51,1.25+(1-shade)*3.8,0],'Penghalang cahaya',ice,200,-88,window(41.80,43.94));
 label([L+.36,1.54,0],'Lampu padam',ice,201,-65,window(46.92,48.8));
 label([x+.5,.65,0],'Energi cahaya',sun,188,-121,window(50.43,54.87));
 label([1.7,.12,1.35],'Energi listrik',neg,-164,81,window(51.98,54.87));
}
