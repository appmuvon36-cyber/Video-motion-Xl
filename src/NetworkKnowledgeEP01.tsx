import React from "react";
import {AbsoluteFill,Sequence,useCurrentFrame} from "remotion";
import {scenes,starts,sceneFrames} from "./timelineEP01";
import {EP01Art} from "./scenes/NetworkKnowledgeScenes";
const C=["#071B49","#075FE8","#39D8FF","#FFFFFF","#13C58B","#FFD83D"];
const chunks=(s:string)=>{const a=s.match(/[^.!?]+[.!?]?/g)?.map(x=>x.trim()).filter(Boolean)||[s];let out:string[]=[];let cur="";for(const p of a){if((cur+" "+p).trim().length>74&&cur){out.push(cur);cur=p}else cur=(cur+" "+p).trim()}if(cur)out.push(cur);return out};
const Scene:React.FC<{scene:any;index:number;duration:number}> = ({scene,index,duration})=>{const f=useCurrentFrame();const lines=chunks(scene.vo);const weights=lines.map(x=>x.length);const total=weights.reduce((a,b)=>a+b,0);let acc=0;const active=lines.map((text)=>{const from=acc/total*duration;acc+=text.length;return {text,from,to:acc/total*duration}}).find(x=>f>=x.from&&f<x.to)||{text:lines[lines.length-1],from:0,to:duration};const pulse=1+Math.sin(f/12)*.012;return <AbsoluteFill style={{background:"linear-gradient(145deg,#071B49,#075FE8 58%,#031846)",fontFamily:"Inter,Arial,sans-serif",overflow:"hidden"}}>
<div style={{position:"absolute",inset:22,border:"5px solid #39D8FF",borderRadius:34,boxShadow:"0 0 28px #39D8FF88"}}/>
<div style={{position:"absolute",top:48,left:55,right:55,display:"flex",justifyContent:"space-between",alignItems:"center",color:"#fff"}}>
<div style={{fontSize:35,fontWeight:1000,lineHeight:.9,letterSpacing:1}}>NETWORK<br/><span style={{color:"#39D8FF"}}>KNOWLEDGE</span></div>
<div style={{background:"#fff",color:"#071B49",padding:"12px 24px",borderRadius:32,fontWeight:1000,fontSize:27}}>EP 01</div></div>
<div style={{position:"absolute",top:205,left:55,right:55,textAlign:"center",color:"#fff",fontSize:46,fontWeight:1000,lineHeight:1.12,textShadow:"0 5px 0 #05245C,0 0 20px #39D8FF"}}>{scene.title}</div>
<div style={{position:"absolute",top:470,left:30,right:30,height:830,transform:`scale(${pulse})`}}><EP01Art scene={scene.visual}/></div>
<div style={{position:"absolute",left:65,right:65,bottom:145,display:"flex",justifyContent:"center"}}><div style={{background:"rgba(255,255,255,.96)",border:"4px solid #39D8FF",borderRadius:28,padding:"20px 28px",color:"#071B49",fontSize:29,fontWeight:850,lineHeight:1.22,textAlign:"center",boxShadow:"0 8px 24px #00143D66"}}>{active.text}</div></div>
<div style={{position:"absolute",bottom:65,left:65,right:65,display:"flex",justifyContent:"space-between",color:"#fff",fontSize:22,fontWeight:900}}><span>SCENE {scene.id} / 09</span><span>{Math.ceil(f/30)}s</span></div>
<div style={{position:"absolute",bottom:30,left:65,right:65,height:8,background:"#FFFFFF55",borderRadius:9}}><div style={{height:"100%",width:`${Math.min(100,f/duration*100)}%`,background:"#FFD83D",borderRadius:9}}/></div>
</AbsoluteFill>};
export const NetworkKnowledgeEP01:React.FC=()=> <AbsoluteFill>{scenes.map((s,i)=><Sequence key={s.id} from={starts[i]} durationInFrames={sceneFrames[i]}><Scene scene={s} index={i} duration={sceneFrames[i]}/></Sequence>)}</AbsoluteFill>;
