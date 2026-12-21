/** Node 22+, satuan waktu detik absolut. Semua rentang [awal, akhir). */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const must=(ok,why)=>{if(!ok)throw Error(why)};
const finite=Number.isFinite, arr=Array.isArray;
const vector=(v,n)=>arr(v)&&v.length===n&&v.every(finite);
const text=s=>typeof s==='string'&&!!s.trim();
const rect=b=>vector(b,4)&&b[2]>0&&b[3]>0;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const digest=b=>createHash('sha256').update(b).digest('hex');
export const active=(t,[a,b])=>t>=a&&t<b;
export const ramp=(t,[a,b])=>Math.min(1,Math.max(0,(t-a)/(b-a)));
export function validate(p,n){
 const {fps,frames,width,height,shots,voice}=p;
 must([frames,width,height].every(x=>Number.isSafeInteger(x)&&x>0)&&finite(fps)&&fps>0,'Ukuran/fps/durasi salah');
 must(typeof voice==='boolean'&&arr(n)&&(!voice||n.length),'Isi voice dan data narasi');
 let prev=0;
 for(const [a,b,s] of n){
  must(finite(a)&&finite(b)&&a>=prev&&a<b&&b<=frames/fps&&text(s),'Waktu atau isi narasi tidak valid');prev=b;
 }
 must(typeof p.approval==='boolean'||p.approval===undefined,'approval harus boolean');
 must(arr(shots)&&shots.length,'Isi shots');
 let end=0,ids=new Set(),covered=new Set();
 for (const s of shots){
  must(text(s.id)&&/^[\w-]+$/.test(s.id)&&!ids.has(s.id),'ID adegan ganda/kosong');ids.add(s.id);
  must(Number.isInteger(s.from)&&s.from===end&&Number.isInteger(s.to)&&s.to>s.from&&s.to<=frames,'Celah/tumpang tindih '+s.id);end=s.to;
  must(text(s.goal)&&text(s.proof)&&s.expect&&Object.keys(s.expect).length,'Tujuan/bukti/kondisi kosong '+s.id);
  must(arr(s.cues)&&s.cues.length,'Isi minimal satu uji per adegan '+s.id);
  for(const c of s.cues){
   must(text(c.id)&&/^[\w-]+$/.test(c.id)&&!ids.has(c.id),'ID pemicu tidak unik');ids.add(c.id);
   must(text(c.target)&&finite(c.minWidth)&&c.minWidth>0&&c.minWidth<=1&&text(c.action),'Isi sasaran, ukuran, aksi '+c.id);
   must(Number.isInteger(c.hold)&&c.hold>0&&finite(c.at)&&finite(c.tol)&&c.tol>=0,'Periksa waktu/toleransi '+c.id);
   must(c.at>=0&&c.at<frames/fps,'Waktu di luar proyek');
   const f=Math.round(c.at*fps);
   must(f>=s.from&&f+c.hold<=s.to,'Fokus keluar adegan '+c.id);
   if(c.line!=null){
    const r=n[c.line-1];
    must(Number.isInteger(c.line)&&r&&r[2]===c.quote&&text(c.word)&&r[2].includes(c.word),'Narasi berubah '+c.id);
    must(c.at>=r[0]&&c.at<r[1],'Pemicu di luar frasa '+c.id);
    covered.add(c.line);
   }else must(!voice||c.silent===true,'Nomor frasa hilang '+c.id);
   must(c.state&&typeof c.state==='object'&&!arr(c.state)&&Object.keys(c.state).length,'Isi hasil aksi '+c.id);
  }
 }
 must(end===frames,'Ada bagian akhir tanpa adegan');
 must(covered.size===n.length,'Frasa belum dipetakan '+n.map((_,i)=>i+1).filter(x=>!covered.has(x)));
}
export function inspect(p,n,sample){
 validate(p,n);
 const failures=new Map();
 const fail=(s,f,msg)=>{const k=s+' / '+msg;const r=failures.get(k)??{issue:k,first:f,count:0};r.last=f;r.count++;failures.set(k,r)};
 for(const s of p.shots){
  const starts=new Map();
  for(let f=s.from;f<s.to;f++){
   const v=sample(f,p.fps);
   must(v?.facts&&v.boxes&&arr(v.overlays)&&v.events,'Pengukuran kurang di frame '+f);
   const check=(items,id)=>{for(const [key,want] of Object.entries(items)){
    if(!(key in v.facts)||!same(v.facts[key],want))fail(id,f,key+' harus '+JSON.stringify(want));
   }};
   check(s.expect,s.id);
   for(const pair of s.joins??[]){
    const a=v.points?.[pair.a],b=v.points?.[pair.b];
    if(!vector(a,3)||!vector(b,3)||!finite(pair.eps)||pair.eps<0||Math.hypot(...a.map((x,i)=>x-b[i]))>pair.eps)
     fail(s.id,f,'sambungan '+pair.a+' / '+pair.b);
   }
   for(const c of s.cues){
    const fire=v.events[c.action];
    if(c.ongoing===true&&fire===true&&f===Math.round(c.at*p.fps))starts.set(c.id,f);
    if(c.ongoing!==true&&fire===true&&!starts.has(c.id))starts.set(c.id,f);
    const at=Math.round(c.at*p.fps);
    if(f<at||f>=at+c.hold)continue;
    check(c.state,c.id);
    const b=v.boxes[c.target];
    if(!rect(b)) {fail(c.id,f,'target tidak terukur '+c.target);continue}
    const [x,y,w,h]=b;
    if(x<0||y<0||x+w>1||y+h>1||w<c.minWidth)fail(c.id,f,'sasaran kecil/terpotong '+c.target);
    for(const o of v.overlays){
     must(rect(o.box)&&text(o.name),'Kotak lapisan tidak valid');
     const [u,z,m,k]=o.box;
     if(Math.min(x+w,u+m)>Math.max(x,u)&&Math.min(y+h,z+k)>Math.max(y,z))
      fail(c.id,f,'tertutup '+o.name);
    }
   }
  }
  for(const c of s.cues){
   const actual=starts.get(c.id);
   if(actual==null||Math.abs(actual-Math.round(c.at*p.fps))>Math.round(c.tol*p.fps))
    fail(c.id,actual??Math.round(c.at*p.fps),'waktu aksi '+c.action+' target '+Math.round(c.at*p.fps)+' aktual '+(actual??'hilang'));
  }
 }
 return [...failures.values()];
}
export function fingerprint(){
 const h=createHash('sha256');
 function scan(f){
  const s=fs.lstatSync(f);must(!s.isSymbolicLink(),'Gunakan salinan lokal '+f);
  if(s.isDirectory()){for(const x of fs.readdirSync(f).sort())scan(path.join(f,x));return}
  must(s.isFile(),'Input bukan berkas '+f);
  h.update(JSON.stringify([f,s.size]));
  const fd=fs.openSync(f,'r'),buf=Buffer.alloc(1024*1024);
  try{let count;while((count=fs.readSync(fd,buf))>0)h.update(buf.subarray(0,count))}finally{fs.closeSync(fd)}
 }
 for(const f of fs.readdirSync('.').sort()){
  if(['src','public','qa','package.json','package-lock.json'].includes(f)||/\.(js|jsx|ts|mjs|cjs|tsx)$/.test(f))scan(f);
 }
 return h.digest('hex');
}
export function evidence(p,report,stamp){
 must(report.revision===stamp,'Bukti dari revisi berbeda');
 must(report.material===true&&report.reviewed===true&&(!p.voice||report.listened===true),'Materi, visual atau audio belum diverifikasi');
 if(p.approval)must(report.approved===true&&text(report.approvalNote),'Tunggu persetujuan pengguna');
 const files=new Set();
 for(const s of p.shots){
  const r=report.shots?.[s.id];
  must(r?.status==='lulus'&&text(r.observed)&&r.observed.trim().length>=20&&text(r.reviewer),'Tinjau ulang '+s.id);
  must(Number.isInteger(r.start)&&Number.isInteger(r.end)&&r.start===s.from&&r.end===s.to,'Cakupan klip '+s.id);
  for(const c of s.cues){
   const mark=r.cues?.[c.id];
   must(Number.isInteger(mark?.frame)&&mark.frame>=s.from&&mark.frame<s.to&&Math.abs(mark.frame-Math.round(c.at*p.fps))<=Math.round(c.tol*p.fps)&&text(mark.seen)&&mark.seen.trim().length>=12,'Aksi belum terbukti '+c.id);
   if(p.voice&&c.line!=null)must(finite(mark.heard)&&Math.abs(mark.heard-c.at)<=c.tol+1e-6&&Math.abs(mark.frame/p.fps-mark.heard)<=c.tol+0.5/p.fps,'Ucapan tidak cocok '+c.id);
  }
  const file='bukti/'+s.id+'.mp4';
  must(fs.existsSync(file)&&fs.lstatSync(file).isFile(),'Klip tidak ada '+file);
  const sha=digest(fs.readFileSync(file));
  const receipt=read('bukti/'+s.id+'.json');
  must(receipt.revision===stamp&&receipt.sha256===sha,'Klip usang '+s.id);
  must(sha===r.sha256&&!files.has(sha),'Klip berubah atau ganda '+file);files.add(sha);
  const probe=spawnSync('ffprobe',['-v','error','-show_streams','-of','json',file],{encoding:'utf8'});
  must(probe.status===0,'ffprobe gagal '+file);
  const media=JSON.parse(probe.stdout).streams,v=media.find(x=>x.codec_type==='video'),a=media.find(x=>x.codec_type==='audio');
  const [num,den]=(v?.avg_frame_rate??'').split('/').map(Number);
  must(v&&v.width===p.width&&v.height===p.height&&Math.abs(num/den-p.fps)<.01&&Number(v.nb_frames)===r.end-r.start,'Ukuran/fps/panjang klip '+file);
  if(p.voice)must(a&&Math.abs(Number(a.duration)-(r.end-r.start)/p.fps)<.15,'Audio klip '+file);
  must(spawnSync('ffmpeg',['-v','error','-xerror','-nostdin','-i',file,'-f','null','-']).status===0,'Dekode gagal '+file);
 }
}
export async function run(mode){
 must(['plan','check','prepare','final'].includes(mode),'Pilih plan, check, prepare atau final');
 must(fs.existsSync('qa/plan.json'),'Buat qa/plan.json dari storyboard aktif sesuai panduan kontrol.');
 const p=read('qa/plan.json'),n=read('src/narasi.json');
 validate(p,n);
 if(mode==='plan'){console.log('Struktur rencana valid. Gambar belum diuji.');return}
 must(fs.existsSync('qa/sample.mjs'),'Hubungkan qa/sample.mjs ke fungsi gambar proyek.');
 const {sample}=await import(pathToFileURL(path.resolve('qa/sample.mjs')));
 const issues=inspect(p,n,sample);
 if(issues.length){console.error(JSON.stringify(issues,null,2));throw Error('Revisi adegan sebelum ekspor')}
 console.log('Kondisi terukur sesuai pada '+p.frames+' frame. Tinjau piksel dan suara secara terpisah.');
 if(mode==='check')return;
 const revision=fingerprint();
 if(mode==='prepare'){
  fs.mkdirSync('bukti',{recursive:true});
  const shots={};
  for(const s of p.shots){
   const file='bukti/'+s.id+'.mp4';
   must(fs.existsSync(file),'Render dahulu '+file+' pada frame '+s.from+'–'+(s.to-1));
   const receipt=read('bukti/'+s.id+'.json');
   must(receipt.revision===revision&&receipt.sha256===digest(fs.readFileSync(file)),'Klip usang '+s.id);
   shots[s.id]={start:s.from,end:s.to,sha256:digest(fs.readFileSync(file)),status:'belum',reviewer:'',observed:'',cues:Object.fromEntries(s.cues.map(c=>[c.id,{frame:null,heard:null,seen:''}]))};
  }
  fs.writeFileSync('bukti/review.json',JSON.stringify({revision,material:false,reviewed:false,listened:false,approved:false,approvalNote:'',shots},null,2),{flag:'wx'});
  console.log('Isi bukti/review.json sesudah memeriksa klip.');return;
 }
 must(fs.existsSync('bukti/review.json'),'Belum ada bukti/review.json. Siapkan dan tinjau klip dahulu.');
 evidence(p,read('bukti/review.json'),revision);
 console.log('Kelengkapan bukti dan pengukuran lulus. Penilaian isi tetap milik peninjau.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)
 run(process.argv[2]).catch(e=>{console.error('TAHAN:',e.message);process.exitCode=1});
