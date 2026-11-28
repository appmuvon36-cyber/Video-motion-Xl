import React from "react";
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame,interpolate} from "remotion";
import {scenes,starts,sceneFrames,TRANSITION_FRAMES} from "./timelineEP01";
import {SceneMotionLayer} from "./scenes/SceneMotionLayer";
import {heygenFootageByScene} from "./heygenEP01";

type Props={voiceOverEnabled?:boolean};
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const splitCaption=(text:string)=>{
 const sentences=text.match(/[^.!?]+[.!?]?/g)?.map(x=>x.trim()).filter(Boolean)||[text];
 const out:string[]=[];let current="";
 for(const sentence of sentences){if((current+" "+sentence).trim().length>64&&current){out.push(current);current=sentence;}else current=(current+" "+sentence).trim();}
 if(current)out.push(current);return out;
};
const Scene:React.FC<{scene:typeof scenes[number];index:number;duration:number;voiceOverEnabled:boolean}>=({scene,index,duration,voiceOverEnabled})=>{
 const f=useCurrentFrame();
 const footage=heygenFootageByScene[scene.id];
 const footageActive=!!footage&&f<footage.durationInFrames;
 const transitionToMotion=footage?interpolate(f,[Math.max(0,footage.durationInFrames-18),footage.durationInFrames],[0,1],clamp):1;
 const footageOpacity=footage?1-transitionToMotion:0;
 const lines=splitCaption(scene.vo);const total=Math.max(1,lines.reduce((a,x)=>a+x.length,0));let acc=0;
 const active=lines.map(text=>{const from=acc/total*duration;acc+=text.length;return{text,from,to:acc/total*duration};}).find(x=>f>=x.from&&f<x.to)||{text:lines[lines.length-1],from:0,to:duration};
 const phase=Math.min(4,Math.floor(f/Math.max(1,duration/5)));
 const phaseProgress=(f-phase*(duration/5))/(duration/5);
 const edge=Math.min(TRANSITION_FRAMES,duration/3);
 const sceneOpacity=interpolate(f,[0,edge,duration-edge,duration],[0,1,1,0],clamp);
 const sceneScale=interpolate(f,[0,edge,duration-edge,duration],[1.045,1,1,1.025],clamp);
 const captionIn=interpolate(f,[0,12],[0,1],clamp)*interpolate(f,[duration-14,duration],[1,0],clamp);
 const captionSize=active.text.length>54?25:29;
 const progress=Math.min(1,Math.max(0,f/duration));
 return <AbsoluteFill style={{background:"#031334",fontFamily:"Inter,Arial,sans-serif",overflow:"hidden",opacity:sceneOpacity,transform:`scale(${sceneScale})`}}>
  {footageActive&&footage
   ? <OffthreadVideo src={footage.src} muted startFrom={0} endAt={footage.durationInFrames} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:footageOpacity,transform:"translateY(-4%) scale(1.24)",transformOrigin:"50% 50%"}}/>
   : null}
  <AbsoluteFill style={{opacity:footage?transitionToMotion:1}}>
   <SceneMotionLayer scene={scene.visual} phase={phase} phaseProgress={phaseProgress}/>
  </AbsoluteFill>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(2,12,35,.48) 0%,rgba(2,12,35,0) 24%,rgba(2,12,35,0) 58%,rgba(2,12,35,.62) 100%)",pointerEvents:"none"}}/>
  <div style={{position:"absolute",top:72,left:66,right:66,display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:20}}>
   <div style={{padding:"12px 20px",borderRadius:999,background:"rgba(4,22,58,.62)",border:"1px solid rgba(131,232,255,.58)",color:"#DFFBFF",fontSize:22,fontWeight:800,letterSpacing:2,backdropFilter:"blur(12px)"}}>NETWORK KNOWLEDGE</div>
   <div style={{padding:"11px 17px",borderRadius:999,background:"rgba(4,22,58,.62)",color:"#DFFBFF",fontSize:20,fontWeight:800,letterSpacing:1}}>{String(index+1).padStart(2,"0")} / 09</div>
  </div>
  <div style={{position:"absolute",top:148,left:72,right:72,zIndex:18,color:"white",fontSize:34,fontWeight:850,lineHeight:1.12,textAlign:"center",textShadow:"0 4px 18px rgba(0,0,0,.65)",opacity:interpolate(f,[8,24],[0,1],clamp)}}>{scene.title}</div>
  <div style={{position:"absolute",left:72,right:72,bottom:154,minHeight:112,maxHeight:250,zIndex:24,display:"flex",alignItems:"center",justifyContent:"center",opacity:captionIn,transform:`translateY(${(1-captionIn)*24}px)`}}>
   <div style={{width:"100%",maxWidth:920,boxSizing:"border-box",background:"rgba(4,18,48,.88)",border:"2px solid rgba(87,222,255,.9)",borderRadius:26,padding:"22px 30px",color:"#FFFFFF",fontSize:captionSize,fontWeight:750,lineHeight:1.3,textAlign:"center",overflowWrap:"break-word",boxShadow:"0 18px 48px rgba(0,0,0,.36)"}}>{active.text}</div>
  </div>
  <div style={{position:"absolute",bottom:72,left:72,right:72,height:6,background:"rgba(255,255,255,.25)",borderRadius:99,zIndex:25,overflow:"hidden"}}>
   <div style={{height:"100%",width:`${progress*100}%`,background:"linear-gradient(90deg,#39D8FF,#FFD86A)",borderRadius:99}}/>
  </div>
  {voiceOverEnabled?<Audio src={staticFile(`voice/ep01/${scene.audio}`)} volume={interpolate(f,[0,12,duration-24,duration],[0,1,1,0],clamp)}/>:null}
 </AbsoluteFill>;
};
export const NetworkKnowledgeEP01:React.FC<Props>=({voiceOverEnabled=true})=><AbsoluteFill style={{background:"#031334"}}>{scenes.map((scene,index)=><Sequence key={scene.id} from={starts[index]} durationInFrames={sceneFrames[index]}><Scene scene={scene} index={index} duration={sceneFrames[index]} voiceOverEnabled={voiceOverEnabled}/></Sequence>)}</AbsoluteFill>;
