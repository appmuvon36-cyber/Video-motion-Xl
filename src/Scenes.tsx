import React from "react";
import {AbsoluteFill,Img,interpolate,spring,staticFile,useCurrentFrame,useVideoConfig} from "remotion";
import type {SceneData} from "./timeline";
import {Scene01Hook,Scene02Definition,Scene03Operator,Scene04Radio,Scene05Cpe,Scene06Devices,Scene07Benefits,Scene08Quality,Scene09Compare,Scene10Bridge,Scene11Promo,Scene12Packages,Scene13Cta} from "./scenes";

const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};

const artwork: Record<SceneData["visual"], React.FC> = {
  hook:Scene01Hook,
  definition:Scene02Definition,
  operator:Scene03Operator,
  radio:Scene04Radio,
  cpe:Scene05Cpe,
  devices:Scene06Devices,
  benefits:Scene07Benefits,
  quality:Scene08Quality,
  compare:Scene09Compare,
  bridge:Scene10Bridge,
  promo:Scene11Promo,
  packages:Scene12Packages,
  cta:Scene13Cta
};

const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 70) * 36;
  return (
    <AbsoluteFill style={{background:"linear-gradient(145deg,#03194B 0%,#0647B8 52%,#0879E8 100%)",overflow:"hidden"}}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
        <defs>
          <radialGradient id="orb">
            <stop stopColor="#35E5FF" stopOpacity={0.38}/>
            <stop offset="1" stopColor="#35E5FF" stopOpacity={0}/>
          </radialGradient>
        </defs>
        <circle cx={880 + drift} cy={350} r={420} fill="url(#orb)"/>
        <circle cx={120 - drift} cy={1450} r={520} fill="url(#orb)" opacity={0.45}/>
        {Array.from({length:28}).map((_,i)=>(
          <circle key={i} cx={(i*137+f*1.1)%1080} cy={(i*211)%1920} r={2+(i%4)} fill="#FFFFFF" opacity={0.3}/>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const SceneVisual: React.FC<{scene:SceneData;index:number}> = ({scene,index}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const intro = spring({frame:f,fps,config:{damping:16,stiffness:110}});
  const titleY = interpolate(intro,[0,1],[90,0]);
  const zoom = 1 + Math.sin(f/48)*0.018;
  const isAd = index >= 10;
  const Art = artwork[scene.visual];

  return (
    <AbsoluteFill style={{fontFamily:"Inter,Arial,sans-serif"}}>
      <Backdrop/>
      <div style={{position:"absolute",top:70,left:54,right:54,display:"flex",justifyContent:"space-between",alignItems:"center",opacity:interpolate(f,[0,12],[0,1],clamp)}}>
        <div style={{fontSize:21,fontWeight:900,letterSpacing:4,color:"#BDF6FF"}}>{isAd ? "XL SATU • XL HOME" : "FWA EXPLAINED"}</div>
        <div style={{display:"flex",alignItems:"center",gap:18}}><div style={{fontSize:20,fontWeight:800,color:"#FFFFFFAA"}}>{scene.id} / 13</div><Img src={staticFile("assets/xlhome_logo.webp")} style={{width:150,height:48,objectFit:"contain"}}/></div>
      </div>

      <div style={{position:"absolute",top:165,left:48,right:48,textAlign:"center",transform:"translateY(" + titleY + "px)",opacity:interpolate(f,[0,10],[0,1],clamp)}}>
        <div style={{fontSize:21,fontWeight:900,letterSpacing:5,color:"#FFD629",marginBottom:18}}>{isAd ? "CONNECT YOUR HOME" : "HOW IT WORKS"}</div>
        <div style={{fontSize:58,fontWeight:950,lineHeight:1.02,letterSpacing:-2,color:"#FFF",textShadow:"0 8px 25px #00143D99"}}>{scene.title.toUpperCase()}</div>
      </div>

      <div style={{position:"absolute",top:400,left:0,right:0,height:1040,transform:"scale(" + zoom + ")"}}>
        <Art/>
      </div>

      <div style={{position:"absolute",bottom:170,left:45,right:45,display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}>
        {scene.labels.slice(0,3).map((label,i)=>(
          <div key={i} style={{fontSize:20,fontWeight:850,color:i===0?"#05245C":"#FFF",background:i===0?"#FFD629":"#FFFFFF1C",border:"1px solid #FFFFFF44",borderRadius:28,padding:"11px 17px",maxWidth:"94%",textAlign:"center",transform:"translateY(" + interpolate(f,[i*5,i*5+14],[28,0],clamp) + "px)",opacity:interpolate(f,[i*5,i*5+12],[0,1],clamp)}}>
            {label}
          </div>
        ))}
      </div>

      <div style={{position:"absolute",bottom:70,left:54,right:54,height:6,borderRadius:9,background:"#FFFFFF35"}}>
        <div style={{height:6,width:interpolate(f,[0,Math.max(1,scene.seconds*fps)],[0,100],clamp)+"%",background:"#FFD629",borderRadius:9}}/>
      </div>
    </AbsoluteFill>
  );
};
