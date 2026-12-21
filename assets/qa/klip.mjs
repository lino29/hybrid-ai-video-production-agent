// Jalankan dari akar proyek setelah menyalin folder qa. Render cuplikan, tanpa render final.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {run,fingerprint} from './kontrol.mjs';
await run('check');
const p=JSON.parse(fs.readFileSync('qa/plan.json','utf8'));
const revision=fingerprint();
const only=process.argv[2];
const list=p.shots.filter(s=>!only||s.id===only);
if(!list.length||!p.composition)throw Error('Periksa ID adegan dan composition');
const dir=path.resolve('node_modules/@remotion/cli');
const cli=path.join(dir,JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8')).bin.remotion);
fs.mkdirSync('bukti',{recursive:true});
for(const s of list){
 const out='bukti/'+s.id+'.mp4';
 if(fs.existsSync(out)||fs.existsSync('bukti/'+s.id+'.json'))throw Error('Arsipkan bukti lama '+out);
 const args=[cli,'render',p.entry??'src/index.jsx',p.composition,out,'--frames='+s.from+'-'+(s.to-1),'--concurrency=1','--codec=h264','--crf=16','--props='+JSON.stringify(p.props??{suara:p.voice,takarir:true})];
 if(process.env.REMOTION_BROWSER)args.push('--browser-executable='+process.env.REMOTION_BROWSER);
 const r=spawnSync(process.execPath,args,{stdio:'inherit'});
 if(r.status!==0||fingerprint()!==revision)throw Error('Gagal merender '+s.id);
 const sha256=createHash('sha256').update(fs.readFileSync(out)).digest('hex');
 fs.writeFileSync('bukti/'+s.id+'.json',JSON.stringify({revision,sha256}),{flag:'wx'});
}
