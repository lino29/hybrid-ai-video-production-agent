import fs from 'node:fs';
import assert from 'node:assert/strict';
const data=name=>JSON.parse(fs.readFileSync('src/'+name+'.json','utf8'));
const teks=data('narasi'),cam=data('kamera'),events=data('aksi');
assert(teks.length && Object.keys(events).length && cam.length>=2);
let prev=0;
for(const [a,b,text] of teks){
 assert(a>=prev&&b>a&&b<=60&&text.trim(),'Waktu takarir tidak valid di '+a);
 prev=b;
}
prev=-1;
for(const [t,x,y,z,s,el,az,label] of cam){
 assert(t>prev&&[x,y,z,s,el,az].every(Number.isFinite)&&s>0&&label,'Titik kamera salah di '+t);
 prev=t;
}
assert(cam[0][0]===0&&prev===60,'Periksa batas gerak kamera');
for(const [k,[a,b]] of Object.entries(events))assert(a>=0&&b>a&&b<=60,k);
const plan=JSON.parse(fs.readFileSync('qa/plan.json','utf8'));
for(const scene of plan.shots)for(const c of scene.cues){
 assert(teks[c.line-1][2]===c.quote,'Isi narasi berubah '+c.id);
 if(events[c.action])assert(Math.abs(events[c.action][0]-c.at)<=c.tol,'Aksi tidak sinkron '+c.action);
}
if(process.argv.includes('--audio'))assert(fs.existsSync('public/narasi.wav') && fs.statSync('public/narasi.wav').size>44,'Tambahkan public/narasi.wav');
const stamp=n=>new Date(Math.round(n*1000)).toISOString().slice(11,23).replace('.',',');
if(process.argv.includes('--srt'))fs.writeFileSync('Narasi_Panel_Surya.srt',teks.map(([a,b,text],i)=>[i+1,stamp(a)+' --> '+stamp(b),text,''].join('\n')).join('\n'));
console.log('Urutan valid.',teks.length,'takarir,',cam.length,'titik kamera,',Object.keys(events).length,'aksi.');
