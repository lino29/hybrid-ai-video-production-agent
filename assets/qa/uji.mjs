import {inspect,validate,evidence,active,ramp} from './kontrol.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
const n=[[0,1,'Putar video'],[1,2,'Buka berkas lokal']];
const p={frames:60,width:1920,height:1080,fps:30,voice:true,shots:['putar','lokal'].map((id,i)=>({
 id,from:i*30,to:(i+1)*30,goal:n[i][2],proof:'Hasil di ponsel',
 expect:{wall:false},joins:[{a:'ujung',b:'port',eps:.001}],
 cues:[{id:'K'+i,line:i+1,quote:n[i][2],word:n[i][2].split(' ')[0],at:i+.2,tol:.2,hold:20,action:id,target:'hp',minWidth:.12,state:{hp:id}}]
}))};
const sample=f=>({facts:{wall:false,hp:f<30?'putar':'lokal'},boxes:{hp:[.3,.3,.2,.3]},overlays:[],
 events:{putar:f===6,lokal:f===36},points:{ujung:[0,0,0],port:[0,0,0]}});
test('Sampel benar & batas waktu eksklusif',()=>{assert.deepEqual(inspect(p,n,sample),[]);assert.equal(active(2,[1,2]),false);assert.equal(ramp(2,[1,2]),1)});
for(const [name,mutate,why] of [
 ['Wi-Fi diagram menutup layar',v=>v.overlays.push({name:'diagram',box:[.1,.1,.8,.8]}),'tertutup'],
 ['Wi-Fi dinding tertinggal',v=>v.facts.wall=true,'wall'],
 ['Wi-Fi sukses hanya di laptop',v=>v.facts.hp='gagal','hp'],
 ['Port terlepas',v=>v.points.port[1]=.4,'sambungan'],
 ['Kamera memotong sasaran',v=>v.boxes.hp[0]=.9,'terpotong'],
 ['Zoom terlalu kecil',v=>v.boxes.hp[2]=.02,'kecil'],
 ['Aksi hilang',v=>v.events.lokal=false,'hilang'],
 ['Aksi terlambat', (v,f)=>v.events.lokal=f===44,'aktual 44']
])test(name,()=>assert.ok(inspect(p,n,f=>{const v=sample(f);mutate(v,f);return v}).some(r=>r.issue.includes(why))));
test('Celah antaradegan',()=>{let q=structuredClone(p);q.shots[1].from++;assert.throws(()=>validate(q,n),/Celah/)});
test('Narasi terkunci',()=>assert.throws(()=>validate(p,[[0,1,'Pindah'],n[1]]),/Narasi/));
test('Frasa tanpa aksi',()=>assert.throws(()=>validate(p,[[0,.5,'Putar video'],[1,1.4,'Buka berkas lokal'],[1.5,1.8,'Tambahan']]),/dipetakan/));
test('Atap PLTA dua bidang beda titik bubungan',()=>{const q=structuredClone(p);q.shots[0].joins=[{a:'kiri',b:'kanan',eps:.001}];assert.ok(inspect(q,n,f=>({...sample(f),points:{...sample(f).points,kiri:[0,1,2],kanan:[0,1.1,2]}})).some(r=>r.issue.includes('kiri')))});
test('Laporan ok ditolak',()=>assert.throws(()=>evidence(p,{revision:'r',reviewed:true,listened:true,material:true,shots:{putar:{status:'lulus',observed:'ok'}}},'r'),/Tinjau/));
test('Laporan usang ditolak',()=>assert.throws(()=>evidence(p,{revision:'lama'},'baru'),/revisi berbeda/));
test('Lompatan waktu panel surya 4 detik',()=>{const q=structuredClone(p);q.frames=180;q.shots[1].to=180;assert.ok(inspect(q,n,f=>{const v=sample(f);v.events.lokal=f===156;return v}).some(r=>r.issue.includes('aktual 156')))});
