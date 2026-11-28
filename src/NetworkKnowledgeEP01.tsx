import React from "react";
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame,interpolate} from "remotion";
import {scenes,starts,sceneFrames} from "./timelineEP01";
import {SceneMotionLayer} from "./scenes/SceneMotionLayer";
import {heygenFootageByScene} from "./heygenEP01";
type Props={voiceOverEnabled?:boolean};
const splitCaption=(text:string)=>{const sentences=text.match(/[^.!?]+[.!?]?/g)?.map(x=>x.trim()).filter(Boolean)||[text];const out:string[]=[];let current="";for(const sentence of sentences){if((current+" "+sentence).trim().length>58&&current){out.push(current);current=sentence;}else current=(current+" "+sentence).trim();}if(current)out.push(current);return out;};
const Scene:React.FC<{scene:typeof scenes[number];index:number;duration:number;voiceOverEnabled:boolean}>=({scene,duration,voiceOverEnabled})=>{
 const f=useCurrentFrame();const footage=heygenFootageByScene[scene.id];const footageActive=!!footage&&f<footage.durationInFrames;
 const lines=splitCaption(scene.vo);const total=lines.reduce((a,x)=>a+x.length,0);let acc=0;
 const active=lines.map(text=>{const from=acc/total*duration;acc+=text.length;return{text,from,to:acc/total*duration};}).find(x=>f>=x.from&&f<x.to)||{text:lines[lines.length-1],from:0,to:duration};
 const phase=Math.min(4,Math.floor(f/Math.max(1,duration/5)));const phaseProgress=(f-phase*(duration/5))/(duration/5);
 const captionIn=interpolate(f,[0,10],[0,1],{extrapolateRight:"clamp"});const captionOut=interpolate(f,[duration-10,duration],[1,0],{extrapolateLeft:"clamp"});
 const captionSize=active.text.length>48?24:27;
 return <AbsoluteFill style={{background:"#031334",fontFamily:"Inter,Arial,sans-serif",overflow:"hidden"}}>
  {footage&&<Sequence from={0} durationInFrames={footage.durationInFrames}><OffthreadVideo src={footage.src} muted startFrom={0} endAt={footage.durationInFrames} style={{width:"100%",height:"100%",objectFit:"cover"}}/></Sequence>}
  {!footageActive&&<SceneMotionLayer scene={scene.visual} phase={phase} phaseProgress={phaseProgress}/>}
  {!footageActive&&<svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0,pointerEvents:"none",zIndex:7,opacity:interpolate(f,[0,6,20,28],[0,.85,.45,0],{extrapolateRight:"clamp"})}}><polygon points={`0,0 ${interpolate(f,[0,22],[1120,-520],{extrapolateRight:"clamp"})},0 -800,1920 0,1920`} fill="#FFFFFF"/><polygon points="0,0 38,0 -242,1920 -328,1920" fill="#35E5FF" opacity=".9"/></svg>}
  <div style={{position:"absolute",left:54,right:54,bottom:94,minHeight:122,maxHeight:238,zIndex:12,display:"flex",alignItems:"center",justifyContent:"center",opacity:captionIn*captionOut,transform:`translateY(${(1-captionIn)*28}px)`}}><div style={{width:"100%",maxWidth:930,maxHeight:220,boxSizing:"border-box",overflow:"hidden",background:"rgba(255,255,255,.97)",border:"4px solid #39D8FF",borderRadius:30,padding:"18px 26px",color:"#071B49",fontSize:captionSize,fontWeight:900,lineHeight:1.22,textAlign:"center",overflowWrap:"break-word",boxShadow:"0 12px 40px #00143D99"}}>{active.text}</div></div>
  <div style={{position:"absolute",bottom:36,left:54,right:54,height:5,background:"#FFFFFF33",borderRadius:8,zIndex:13}}><div style={{height:"100%",width:`${Math.min(100,f/Math.max(1,duration)*100)}%`,background:"#FFD84A",borderRadius:8}}/></div>
  {voiceOverEnabled?<Audio src={staticFile(`voice/ep01/${scene.audio}`)} volume={interpolate(f,[0,8,duration-8,duration],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})}/>:null}
 </AbsoluteFill>;
};
export const NetworkKnowledgeEP01:React.FC<Props>=({voiceOverEnabled=true})=><AbsoluteFill>{scenes.map((scene,index)=><Sequence key={scene.id} from={starts[index]} durationInFrames={sceneFrames[index]}><Scene scene={scene} index={index} duration={sceneFrames[index]} voiceOverEnabled={voiceOverEnabled}/></Sequence>)}</AbsoluteFill>;
