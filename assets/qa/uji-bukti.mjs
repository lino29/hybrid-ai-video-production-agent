// Integrasi lokal dengan satu klip sintetis. Tidak menulis dalam proyek pengguna.
import {mkdtempSync,writeFileSync,readFileSync,mkdirSync,rmSync,copyFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fingerprint} from './kontrol.mjs';
import assert from 'node:assert/strict';
const dir=mkdtempSync(join(tmpdir(),'bukti-uji-')),old=process.cwd();
const write=(f,o)=>writeFileSync(f,JSON.stringify(o));
try{
 process.chdir(dir);
 for(const d of ['src','qa','bukti'])mkdirSync(d);
 copyFileSync(new URL('./kontrol.mjs',import.meta.url),'qa/kontrol.mjs');
 write('qa/plan.json',{width:320,height:180,frames:30,fps:30,voice:true,approval:true,shots:[
  {id:'X',from:0,to:30,goal:'Simulasi',proof:'Warna uji',expect:{on:true},cues:[
   {id:'ketuk',line:1,quote:'Uji',word:'Uji',action:'on',at:0,hold:10,tol:.2,target:'kotak',minWidth:.1,state:{on:true}}]}]});
 write('src/narasi.json',[[0,1,'Uji']]);
 writeFileSync('qa/sample.mjs','export const sample=()=>({events:{on:true},facts:{on:true},overlays:[],boxes:{kotak:[0,0,1,1]}});');
 const ff=spawnSync('ffmpeg',['-v','error','-f','lavfi','-i','color=blue:size=320x180:rate=30:duration=1','-f','lavfi','-i','sine=frequency=440:duration=1','-c:v','libx264','-c:a','aac','bukti/X.mp4']);
 assert.equal(ff.status,0,'Periksa FFmpeg dengan libx264 dan AAC');
 write('bukti/X.json',{revision:fingerprint(),sha256:createHash('sha256').update(readFileSync('bukti/X.mp4')).digest('hex')});
 const call=(mode,expected,msg='')=>{
  const r=spawnSync(process.execPath,['qa/kontrol.mjs',mode],{encoding:'utf8'});
  assert.equal(r.status,expected,r.stderr);
  assert.ok(r.stderr.includes(msg),r.stderr);
 };
 call('prepare',0);
 call('final',1,'belum diverifikasi');
 const f='bukti/review.json',r=JSON.parse(readFileSync(f));
 Object.assign(r,{material:true,reviewed:true,listened:true});
 Object.assign(r.shots.X,{status:'lulus',reviewer:'Uji sintetis',observed:'Data buatan untuk uji integrasi.',cues:{ketuk:{frame:0,heard:0,seen:'Biru pada kotak uji'}}});
 write(f,r);call('final',1,'persetujuan');
 r.approved=true;r.approvalNote='simulasi saja';write(f,r);call('final',0);
 write('src/perubahan.json',{edited:true});call('final',1,'revisi berbeda');
 console.log('Lulus 5 tahap bukti sintetis termasuk persetujuan dan perubahan berkas.');
}finally{process.chdir(old);rmSync(dir,{recursive:true,force:true})}
