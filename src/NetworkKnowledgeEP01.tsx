import React from "react";
import {AbsoluteFill,Audio,Img,OffthreadVideo,Sequence,staticFile,useCurrentFrame,interpolate} from "remotion";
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
const XLHomeEndCard:React.FC<{frame:number;duration:number}>=({frame,duration})=>{
 const reveal=(at:number)=>interpolate(frame,[at,at+18],[0,1],clamp);
 const lift=(at:number)=>interpolate(frame,[at,at+18],[28,0],clamp);
 const logoIn=reveal(12),plansIn=reveal(Math.round(duration*.16)),promoIn=reveal(Math.round(duration*.34)),ctaIn=reveal(Math.round(duration*.62));
 const panelIn=reveal(4);
 return <div style={{position:"absolute",top:300,left:64,right:64,bottom:455,zIndex:22,display:"flex",justifyContent:"center",opacity:panelIn,transform:`translateY(${lift(4)}px)`}}>
  <div style={{width:"100%",maxWidth:930,boxSizing:"border-box",borderRadius:34,padding:"30px 34px",background:"linear-gradient(155deg,rgba(255,255,255,.98),rgba(238,248,255,.97))",border:"3px solid rgba(255,255,255,.92)",boxShadow:"0 28px 80px rgba(0,10,40,.42)",color:"#102F60",display:"flex",flexDirection:"column",alignItems:"center",gap:22}}>
   <div style={{height:116,width:"100%",display:"flex",justifyContent:"center",alignItems:"center",opacity:logoIn,transform:`translateY(${lift(12)}px)`}}>
    <Img src={staticFile("assets/xlhome_logo.webp")} style={{width:330,height:112,objectFit:"contain"}}/>
   </div>
   <div style={{textAlign:"center",opacity:plansIn,transform:`translateY(${lift(Math.round(duration*.16))}px)`}}>
    <div style={{fontSize:25,fontWeight:800,letterSpacing:2,color:"#1769C2"}}>PILIH KONEKSI SESUAI KEBUTUHAN</div>
    <div style={{display:"flex",gap:16,justifyContent:"center",marginTop:16}}>
     <div style={{padding:"16px 26px",borderRadius:18,background:"#E4F5FF",border:"2px solid #56B8E8",fontSize:26,fontWeight:850}}>FIBER OPTIC</div>
     <div style={{padding:"16px 26px",borderRadius:18,background:"#E4F5FF",border:"2px solid #56B8E8",fontSize:26,fontWeight:850}}>FIXED WIRELESS ACCESS (FWA)</div>
    </div>
   </div>
   <div style={{width:"100%",height:2,background:"#C9DDED",opacity:promoIn}}/>
   <div style={{width:"100%",opacity:promoIn,transform:`translateY(${lift(Math.round(duration*.34))}px)`}}>
    <div style={{fontSize:27,fontWeight:900,textAlign:"center",marginBottom:16,color:"#102F60"}}>PROMO UNTUK PELANGGAN BARU</div>
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
     {["Biaya awal Rp0","Gratis biaya pemasangan","Gratis langganan bulan pertama"].map((label,i)=><div key={label} style={{display:"flex",alignItems:"center",gap:16,padding:"13px 20px",borderRadius:16,background:"#F0F7FC",fontSize:26,fontWeight:800}}>
      <div style={{width:34,height:34,borderRadius:99,background:"#1769C2",color:"#FFFFFF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>✓</div>{label}
     </div>)}
    </div>
   </div>
   <div style={{width:"100%",marginTop:"auto",textAlign:"center",opacity:ctaIn,transform:`translateY(${lift(Math.round(duration*.62))}px)`}}>
    <div style={{fontSize:27,fontWeight:900,color:"#102F60",marginBottom:12}}>CEK JARINGAN & DAFTAR SEKARANG</div>
    <div style={{background:"#1769C2",borderRadius:18,padding:"18px 20px",color:"#FFFFFF",fontSize:25,fontWeight:900}}>www.xlhomewifi.web.id</div>
    <div style={{fontSize:25,fontWeight:850,color:"#1769C2",marginTop:12}}>0878 1871 4683</div>
    <div style={{fontSize:16,color:"#58728E",marginTop:8}}>Syarat dan ketentuan berlaku. Ketersediaan layanan mengikuti cakupan jaringan.</div>
   </div>
  </div>
 </div>;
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
  {scene.id==="09"?<XLHomeEndCard frame={f} duration={duration}/>:null}\n  <div style={{position:"absolute",left:72,right:72,bottom:154,minHeight:112,maxHeight:250,zIndex:24,display:"flex",alignItems:"center",justifyContent:"center",opacity:captionIn,transform:`translateY(${(1-captionIn)*24}px)`}}>
   <div style={{width:"100%",maxWidth:920,boxSizing:"border-box",background:"rgba(4,18,48,.88)",border:"2px solid rgba(87,222,255,.9)",borderRadius:26,padding:"22px 30px",color:"#FFFFFF",fontSize:captionSize,fontWeight:750,lineHeight:1.3,textAlign:"center",overflowWrap:"break-word",boxShadow:"0 18px 48px rgba(0,0,0,.36)"}}>{active.text}</div>
  </div>
  <div style={{position:"absolute",bottom:72,left:72,right:72,height:6,background:"rgba(255,255,255,.25)",borderRadius:99,zIndex:25,overflow:"hidden"}}>
   <div style={{height:"100%",width:`${progress*100}%`,background:"linear-gradient(90deg,#39D8FF,#FFD86A)",borderRadius:99}}/>
  </div>
  {voiceOverEnabled?<Audio src={staticFile(`voice/ep01/${scene.audio}`)} volume={interpolate(f,[0,12,duration-24,duration],[0,1,1,0],clamp)}/>:null}
 </AbsoluteFill>;
};
export const NetworkKnowledgeEP01:React.FC<Props>=({voiceOverEnabled=true})=><AbsoluteFill style={{background:"#031334"}}>{scenes.map((scene,index)=><Sequence key={scene.id} from={starts[index]} durationInFrames={sceneFrames[index]}><Scene scene={scene} index={index} duration={sceneFrames[index]} voiceOverEnabled={voiceOverEnabled}/></Sequence>)}</AbsoluteFill>;
