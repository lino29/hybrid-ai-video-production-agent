import React,{useRef,useLayoutEffect} from 'react';
import {AbsoluteFill,Composition,Html5Audio,registerRoot,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import {draw} from './dunia.js';
import words from './narasi.json';
const sections=[
 [0,'Cahaya dan lampu','Bagaimana lampu bisa menyala?'],
 [7.75,'Penyerapan','Di dalam sel surya'],
 [13.55,'Penyerapan','Cahaya memberi energi'],
 [18.30,'Pemisahan muatan','Dua muatan, dua arah'],
 [29.8,'Rangkaian listrik','Jalur elektron'],
 [35.9,'Rangkaian listrik','Arus searah (DC)'],
 [40.15,'Uji bayangan','Apa yang terjadi jika panel ditutup?'],
 [44.86,'Uji bayangan','Tanpa cahaya dan baterai'],
 [49.97,'Kesimpulan','Energi cahaya menjadi energi listrik'],
 [55,'Giliranmu','Mengapa lampu padam?']
];
const mono={fontFamily:'IBM Plex Mono',fontWeight:500,letterSpacing:1.9,fontSize:15};
function Film({takarir,suara}){
 const {fps,width}=useVideoConfig(), f=useCurrentFrame(), t=f/fps;
 const ref=useRef(null);
 useLayoutEffect(()=>{draw(ref.current,t)},[t]);
 const index=sections.findLastIndex(s=>s[0]<=t),[start,chapter,title]=sections[index];
 const opacity=Math.min(1,(t-start)*4,((sections[index+1]?.[0]??61)-t)*6);
 const line=words.find(w=>t>=w[0] && t<w[1]);
 return <AbsoluteFill style={{background:'#071522'}}>
  {suara && <Html5Audio src={staticFile('narasi.wav')}/>}
  <canvas width={width} height={width*9/16} ref={ref}/>
  <div style={{position:'absolute',width:1280,height:720,transform:'scale('+width/1280+')',transformOrigin:'top left',fontFamily:'Plus Jakarta Sans',fontWeight:700,color:'#f5faff'}}>
   <div style={{position:'absolute',inset:0,background:'linear-gradient(#061322f5,#061322c0 12%,transparent 25%,transparent 75%,#061322d9 89%,#061322)'}}/>
   <div style={{position:'absolute',left:56,top:33,opacity}}>
   <div style={{...mono,color:'#8de8e2',textTransform:'uppercase'}}>IPAS &nbsp; / &nbsp; SEL SURYA &nbsp; · &nbsp; {chapter}</div>
   <div style={{fontSize:39,letterSpacing:-1.1,fontWeight:800,lineHeight:1.35,marginTop:6}}>{title}</div></div>
   <div style={{position:'absolute',right:54,top:37,...mono,textAlign:'right',fontSize:14,color:'#adc7dc'}}>KELAS X &nbsp; / &nbsp; SMK<br/><span style={{fontSize:12,letterSpacing:1,color:'#8aa5bd'}}>Model 3D · skala ilustratif</span></div>
   {line && takarir && <div style={{position:'absolute',left:0,right:0,top:591,display:'flex',justifyContent:'center'}}><div style={{background:'#03121ef5',padding:'11px 24px 14px',borderRadius:13,border:'1px solid #4f687a',fontSize:28,textAlign:'center',lineHeight:1.28,maxWidth:1130}}>{line[2]}</div></div>}
   <div style={{position:'absolute',bottom:30,left:56,right:56,height:4,background:'#244154',display:'flex'}}>
   <div style={{width:t/60*100+'%',background:'#ffc960'}}/>
   {[8,18.3,29.8,40.15,49.97,55].map(s=><div key={s} style={{position:'absolute',background:'#081928',left:s/60*100+'%',width:4,height:5}}/>)}</div>
  </div>
 </AbsoluteFill>
}
const Root=()=> <Composition id="PanelSurya" component={Film} width={1280} height={720} durationInFrames={1800} fps={30} defaultProps={{takarir:true,suara:false}}/>;
registerRoot(Root);
