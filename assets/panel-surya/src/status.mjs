export function kondisi(t,aksi){
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
 const act=k=>{const [a,b]=aksi[k];return ease((t-a)/(b-a))};
 const open=act('buka')-act('tutup'),shade=act('tudung')-act('bukaLagi')+act('soal');
 return {open,shade,light:1-shade,split:act('ulangi')<.5?act('pisah'):act('pisahLagi'),serap:act('serap')};
}
export function pose(t,keys){
 const i=Math.min(keys.length-2,keys.findLastIndex(k=>k[0]<=t)),a=keys[i],b=keys[i+1];
 const u=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));
 return a.slice(1,7).map((v,j)=>v+(b[j+1]-v)*u*u*(3-2*u));
}
