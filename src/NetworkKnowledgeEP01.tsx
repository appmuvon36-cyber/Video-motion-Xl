import React from "react";
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,useVideoConfig,interpolate} from "remotion";
import {scenes,starts,sceneFrames} from "./timelineEP01";
import {EP01Art} from "./scenes/NetworkKnowledgeScenes";

type Props = {voiceOverEnabled?: boolean};
const splitCaption=(text:string)=>{const sentences=text.match(/[^.!?]+[.!?]?/g)?.map(x=>x.trim()).filter(Boolean)||[text];const out:string[]=[];let current="";for(const sentence of sentences){if((current+" "+sentence).trim().length>68&&current){out.push(current);current=sentence;}else current=(current+" "+sentence).trim();}if(current)out.push(current);return out;};
const Scene:React.FC<{scene:typeof scenes[number];index:number;duration:number;voiceOverEnabled:boolean}>=({scene,index,duration,voiceOverEnabled})=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();const lines=splitCaption(scene.vo);const weights=lines.map(x=>x.length);const total=weights.reduce((a,b)=>a+b,0);let acc=0;
 const active=lines.map(text=>{const from=acc/total*duration;acc+=text.length;return{text,from,to:acc/total*duration};}).find(x=>f>=x.from&&f<x.to)||{text:lines[lines.length-1],from:0,to:duration};
 const progress=f/Math.max(1,duration);const phase=f<duration*.34?0:f<duration*.68?1:2;const zoom=interpolate(f,[0,duration],[1.015,1.12]);const floatX=Math.sin(f/21+index)*17;const floatY=Math.cos(f/27+index*.4)*12;const wipe=interpolate(f,[0,20],[1080,-420],{extrapolateRight:"clamp"});
 const intro=interpolate(f,[0,14],[0,1],{extrapolateRight:"clamp"});const outro=interpolate(f,[duration-14,duration],[1,0],{extrapolateLeft:"clamp"});
 return <AbsoluteFill style={{background:"linear-gradient(150deg,#061944 0%,#0756C5 48%,#03143A 100%)",fontFamily:"Inter,Arial,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill style={{opacity:.3,backgroundImage:"radial-gradient(circle at 18% 24%,#39D8FF 0 2px,transparent 4px),radial-gradient(circle at 78% 68%,#FFFFFF 0 2px,transparent 4px)",backgroundSize:"74px 86px",transform:`translate(${floatX}px,${floatY}px)`}}/>
  <div style={{position:"absolute",inset:18,border:"5px solid #39D8FF",borderRadius:34,boxShadow:"0 0 32px #39D8FF99",opacity:intro}}/>
  <div style={{position:"absolute",top:35,left:48,right:48,display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:5}}>
   <div style={{fontSize:29,fontWeight:1000,lineHeight:.92,letterSpacing:1,color:"white",textShadow:"0 3px 8px #00143D"}}>NETWORK<br/><span style={{color:"#39D8FF"}}>KNOWLEDGE</span></div>
   <div style={{background:"white",color:"#071B49",padding:"10px 22px",borderRadius:32,fontWeight:1000,fontSize:24}}>EP 01</div>
  </div>
  <div style={{position:"absolute",top:168,left:44,right:44,textAlign:"center",color:"#fff",fontSize:index===0?43:48,fontWeight:1000,lineHeight:1.08,textShadow:"0 5px 0 #05245C,0 0 22px #39D8FF",zIndex:4,transform:`translateY(${(1-intro)*35}px)`,opacity:intro}}>{scene.title}</div>
  <div style={{position:"absolute",top:365,left:18,right:18,height:1120,transform:`scale(${zoom}) translate(${floatX}px,${floatY}px)`,transformOrigin:"50% 50%",opacity:outro}}><EP01Art scene={scene.visual} phase={phase}/></div>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:7,opacity:interpolate(f,[0,5,18,24],[0,.92,.5,0],{extrapolateRight:"clamp"})}}><polygon points={`0,0 ${wipe},0 ${wipe-260},1920 0,1920`} fill="#FFFFFF"/><polygon points={`${wipe-45},0 ${wipe+35},0 ${wipe-225},1920 ${wipe-305},1920`} fill="#35E5FF" opacity=".9"/></svg>
  <div style={{position:"absolute",top:286,right:58,zIndex:6,background:"rgba(4,25,68,.65)",border:"2px solid #39D8FF",borderRadius:22,padding:"8px 17px",color:"#FFFFFF",fontSize:17,fontWeight:900,letterSpacing:2}}>SHOT 0{phase+1} / 03</div>
  {index===8&&<div style={{position:"absolute",top:1190,left:48,right:48,zIndex:6,display:"flex",justifyContent:"center",gap:18}}><div style={{background:"#FFFFFFF2",color:"#06245B",border:"3px solid #39D8FF",borderRadius:24,padding:"12px 18px",fontSize:25,fontWeight:950,textAlign:"center"}}>BIAYA AWAL Rp0</div><div style={{background:"#FFFFFFF2",color:"#06245B",border:"3px solid #39D8FF",borderRadius:24,padding:"12px 18px",fontSize:22,fontWeight:950,textAlign:"center"}}>GRATIS PASANG & BULAN PERTAMA*</div></div>}
  <div style={{position:"absolute",left:52,right:52,bottom:128,zIndex:8,display:"flex",justifyContent:"center",opacity:outro}}><div style={{maxWidth:930,background:"rgba(255,255,255,.97)",border:"4px solid #39D8FF",borderRadius:28,padding:"16px 24px",color:"#071B49",fontSize:28,fontWeight:900,lineHeight:1.2,textAlign:"center",boxShadow:"0 9px 28px #00143D88"}}>{active.text}</div></div>
  {index===8&&<div style={{position:"absolute",bottom:77,left:42,right:42,zIndex:9,textAlign:"center",color:"#fff",fontSize:18,fontWeight:800,textShadow:"0 2px 5px #00143D"}}>*Syarat dan ketentuan berlaku. Ketersediaan layanan mengikuti hasil cek jaringan.</div>}
  <div style={{position:"absolute",bottom:42,left:52,right:52,zIndex:10,display:"flex",justifyContent:"space-between",color:"#fff",fontSize:19,fontWeight:900,textShadow:"0 2px 5px #00143D"}}><span>SCENE {scene.id} / 09</span><span>{Math.floor(f/fps)}s</span></div>
  <div style={{position:"absolute",bottom:20,left:52,right:52,height:7,background:"#FFFFFF55",borderRadius:9,zIndex:10}}><div style={{height:"100%",width:`${Math.min(100,progress*100)}%`,background:"#FFD83D",borderRadius:9}}/></div>
  {voiceOverEnabled?<Audio src={staticFile(`voice/ep01/${scene.audio}`)} volume={interpolate(f,[0,8,duration-8,duration],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})}/>:null}
 </AbsoluteFill>;
};
export const NetworkKnowledgeEP01:React.FC<Props>=({voiceOverEnabled=true})=><AbsoluteFill>{scenes.map((scene,index)=><Sequence key={scene.id} from={starts[index]} durationInFrames={sceneFrames[index]}><Scene scene={scene} index={index} duration={sceneFrames[index]} voiceOverEnabled={voiceOverEnabled}/></Sequence>)}</AbsoluteFill>;
