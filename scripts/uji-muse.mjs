/** Diagnosis baca-saja untuk revisi Wi-Fi Muse 02. Tidak mengubah atau mengekspor proyek. */
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]??'.');
const load=f=>read(resolve(root,'src',f),'utf8');
const source=load('dunia.js');
if(createHash('sha256').update(source).digest('hex')!=='5385fd1b1dda0e45bbb92109688ebd74fe7509bbb1f6fffa18c7df117a62ac62'){
 console.error('Versi dunia.js berbeda. Gunakan kontrol.mjs dengan pengukuran dari sumber terkini.');process.exit(2);
}
const json=f=>JSON.parse(load(f+'.json'));
const nar=json('narasi'),keys=json('kamera'),aksi=json('aksi');
if(!nar[17]?.[2]?.includes('mulai diputar')||!nar[23]?.[2]?.includes('Berkas'))throw Error('Susunan frasa berubah');
const three=pathToFileURL(createRequire(resolve(root,'package.json')).resolve('three')).href;
// Kode renderer yang dikenal, data JSON dimasukkan sebagai literal. Tanpa menulis ke proyek.
const code=source.replace("from 'three'",'from '+JSON.stringify(three))
 .replace("import keys from './kamera.json';",()=> 'const keys='+JSON.stringify(keys)+';')
 .replace("import aksi from './aksi.json';",()=> 'const aksi='+JSON.stringify(aksi)+';')
 .replace(/}\s*$/, 'return {phoneMode,weak,wallUp,diagOp,center:p(-3.3,.42,.885),portY: -.2+cut*1.05-.14,cableY:eth[0][1]}\n}');
const {draw}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const grad=()=>({addColorStop(){}});
const ctx=new Proxy({globalAlpha:1,measureText:()=>({width:100}),createLinearGradient:grad,createRadialGradient:grad},{get:(o,k)=>o[k]??(()=>{})});
const issues={};
function record(name,f){
 const r=issues[name]??={first:f,count:0};r.last=f;r.count++;
}
for(let f=0;f<2700;f++){
 const t=f/30,{phoneMode,weak,wallUp,diagOp,center:[x,y],portY,cableY}=draw({width:1920,getContext:()=>ctx},t);
 if(t>=nar[17][0]&&t<nar[17][1]&&diagOp>.01&&x>=70&&x<=1210&&y>=150&&y<=510)record('diagram_di_depan_pusat_layar',f);
 if(t>=aksi.dinding[1]&&wallUp>0&&weak>0)record('dinding_setelah_batas',f);
 if(t>=nar[23][0]&&t<nar[23][1]&&phoneMode===3)record('ponsel_masih_gagal_saat_berkas_lokal',f);
 if(t>=aksi.cutaway[0]&&t<aksi.cutaway[1]&&portY>cableY+.001)record('ujung_kabel_di_bawah_port_saat_terurai',f);
}
console.log(JSON.stringify({frames:2700,fps:30,issues,scope:'Proyeksi dan kondisi kode Wi-Fi 02, tanpa evaluasi piksel/suara. Kode 1 = masalah ditemukan.'},null,2));
process.exitCode=Object.keys(issues).length?1:0;
