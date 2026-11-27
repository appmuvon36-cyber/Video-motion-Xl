import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Backdrop,House,Tower,Cpe,Device,GlowLine,LabelPill,Logo} from "./Visuals";
import type {SceneData} from "./timeline";

const titleStyle:React.CSSProperties={fontFamily:"Inter,Arial,sans-serif",fontWeight:900,color:"#FFFFFF",fontSize:66,lineHeight:1.05,letterSpacing:-2,textAlign:"center",textShadow:"0 8px 28px #00143D88"};
const small:React.CSSProperties={fontFamily:"Inter,Arial,sans-serif",fontWeight:700,color:"#FFFFFF",fontSize:31,lineHeight:1.25,textAlign:"center"};
const Kicker:React.FC<{children:string}> = ({children})=><div style={{fontSize:23,fontWeight:800,letterSpacing:5,color:"#FFD500",textTransform:"uppercase",textAlign:"center",marginBottom:22}}>{children}</div>;

export const SceneVisual:React.FC<{scene:SceneData;index:number}> = ({scene,index})=>{
 const f=useCurrentFrame(); const {fps}=useVideoConfig(); const enter=spring({frame:f,fps,config:{damping:18}});
 const y=interpolate(enter,[0,1],[55,0]);
 const fade=interpolate(f,[0,10],[0,1],{extrapolateRight:"clamp"});
 const isAd=index>=10;
 return <AbsoluteFill style={{opacity:fade,fontFamily:"Inter,Arial,sans-serif"}}>
  <Backdrop/>
  <div style={{position:"absolute",top:105,left:70,right:70,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
   <div style={{fontSize:22,fontWeight:800,letterSpacing:4,color:"#BCEFFF"}}>NETWORK KNOWLEDGE</div>
   <div style={{fontSize:22,fontWeight:800,color:"#FFFFFFAA"}}>{scene.id} / 13</div>
  </div>
  <div style={{position:"absolute",top:220,left:70,right:70,transform:`translateY(${y}px)`}}>
   <Kicker>{isAd?"XL SATU • XL HOME":"TECHNOLOGY EXPLAINER"}</Kicker>
   <div style={titleStyle}>{scene.title.toUpperCase()}</div>
  </div>
  <VisualStage type={scene.visual}/>
  <div style={{position:"absolute",bottom:270,left:70,right:70,display:"flex",flexDirection:"column",alignItems:"center",gap:16}}>
   {scene.labels.slice(0,4).map((t,i)=><div key={i} style={{...small,background:i===0?"#FFFFFF18":"transparent",borderRadius:18,padding:"8px 16px",maxWidth:"100%",color:isAd&&t.includes("Rp0")?"#FFD500":"#FFFFFF"}}>{t}</div>)}
  </div>
  <div style={{position:"absolute",bottom:90,left:70,right:70,height:5,background:"#FFFFFF30",borderRadius:9}}>
   <div style={{height:5,width:`${Math.min(100,(f/Math.max(1,scene.seconds*fps))*100)}%`,background:"#FFD500",borderRadius:9}}/>
  </div>
 </AbsoluteFill>;
};

const VisualStage:React.FC<{type:string}> = ({type})=>{
 const f=useCurrentFrame(); const pulse=1+Math.sin(f/9)*.035;
 const svg=(children:React.ReactNode)=><svg viewBox="0 0 1080 700" style={{position:"absolute",width:"100%",height:"100%",overflow:"visible"}}>{children}</svg>;
 if(type==="hook") return <div style={{position:"absolute",top:650,left:0,right:0,height:650}}>{svg(<><path d="M100 560 L300 250 L520 450 L760 160 L980 420" fill="none" stroke="#18C9E8" strokeWidth="5" opacity=".6"/>{Array.from({length:18}).map((_,i)=><circle key={i} cx={(i*73+f*4)%1000+40} cy={200+(i*47)%400} r="5" fill="#FFFFFF"/>)}<House x={380} y={270} scale={.8}/></>)}</div>;
 if(type==="definition"||type==="radio"||type==="operator") return <div style={{position:"absolute",top:680,left:0,right:0,height:650}}>{svg(<><Tower x={250} y={180} scale={.8}/><House x={650} y={290} scale={.85}/><path d="M300 250 Q520 50 700 330" fill="none" stroke="#18C9E8" strokeWidth="10" strokeDasharray="22 18" opacity=".8"/><circle cx={500+Math.sin(f/8)*15} cy={200+Math.cos(f/8)*35} r="18" fill="#FFD500"/>{[0,1,2].map(i=><path key={i} d={`M ${450+i*28} ${175-i*20} q 50 -60 100 0`} fill="none" stroke="#18C9E8" strokeWidth="5" opacity={.35+i*.2}/>)}</>)}</div>;
 if(type==="cpe") return <div style={{position:"absolute",top:680,left:0,right:0,height:650}}>{svg(<><Cpe x={420} y={120} scale={1.1}/><path d="M520 150 Q300 0 220 130 M520 150 Q740 0 820 130" fill="none" stroke="#18C9E8" strokeWidth="8" strokeDasharray="18 15"/><circle cx="520" cy="150" r="220" fill="none" stroke="#FFFFFF22" strokeWidth="3"/></>)}</div>;
 if(type==="devices") return <div style={{position:"absolute",top:700,left:0,right:0,height:620}}>{svg(<><Cpe x={440} y={30} scale={.65}/><path d="M520 210 L180 440 M520 210 L430 440 M520 210 L730 440 M520 210 L930 440" stroke="#18C9E8" strokeWidth="7" strokeDasharray="15 12"/><Device x={100} y={430} label="Phone"/><Device x={340} y={430} label="Laptop" kind="laptop"/><Device x={650} y={430} label="TV" kind="tv"/><Device x={850} y={430} label="Phone"/></>)}</div>;
 if(type==="benefits") return <div style={{position:"absolute",top:730,left:0,right:0,height:560}}>{svg(<><House x={370} y={170} scale={.9}/><path d="M100 570 H980" stroke="#18C9E8" strokeWidth="5" opacity=".5"/>{[0,1,2].map(i=><circle key={i} cx={260+i*280} cy={560} r={28} fill="#FFD500"/>)}</>)}</div>;
 if(type==="quality") return <div style={{position:"absolute",top:700,left:0,right:0,height:600}}>{svg(<><Tower x={170} y={180} scale={.65}/><House x={700} y={250} scale={.75}/><rect x="460" y="170" width="100" height="400" fill="#FFFFFF22"/><path d="M300 300 Q500 120 700 350" fill="none" stroke="#18C9E8" strokeWidth="8" strokeDasharray="18 16"/><path d="M450 260 L560 390" stroke="#FFD500" strokeWidth="10"/></>)}</div>;
 if(type==="compare") return <div style={{position:"absolute",top:700,left:35,right:35,height:620,display:"flex",gap:18}}>{["FWA","FTTH"].map((v,i)=><div key={v} style={{flex:1,border:"2px solid #FFFFFF44",borderRadius:28,background:"#FFFFFF12",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:28}}><div style={{fontSize:46,fontWeight:900,color:"#FFD500"}}>{v}</div><div style={{fontSize:25,fontWeight:800,color:"#FFFFFF",textAlign:"center"}}>{i===0?"SINYAL RADIO":"KABEL FIBER"}</div>{i===0?<svg viewBox="0 0 260 430" width="180" height="300"><Tower x={130} y={120} scale={.42}/></svg>:<div style={{width:180,height:12,background:"#18C9E8",boxShadow:"0 0 25px #18C9E8"}}/>}</div>)}</div>;
 if(type==="bridge") return <div style={{position:"absolute",top:720,left:0,right:0,height:550,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:36}}><div style={{transform:`scale(${pulse})`,width:420,height:390}}><svg viewBox="0 0 420 390" width="420" height="390"><House x={40} y={25} scale={.9}/></svg></div><Logo width={430}/></div>;
 if(type==="promo") return <div style={{position:"absolute",top:720,left:0,right:0,height:560,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:30}}><div style={{fontSize:160,fontWeight:1000,color:"#FFD500",textShadow:"0 0 40px #FFD50066"}}>Rp0</div><LabelPill>GRATIS PEMASANGAN*</LabelPill><LabelPill>GRATIS BULAN PERTAMA*</LabelPill></div>;
 if(type==="packages") return <div style={{position:"absolute",top:690,left:45,right:45,height:650,display:"flex",gap:16}}>{[{t:"FWA",lines:["50 Mbps","Rp650.000 / 4 bulan","100 Mbps","Rp790.000 / 4 bulan","100 Mbps","Rp219.000 / bulan"]},{t:"FTTH",lines:["250 Mbps","Rp229.000 / bulan","300 Mbps","Rp239.000 / bulan","400 Mbps","Rp299.000 / bulan"]}].map(p=><div key={p.t} style={{flex:1,background:"#FFFFFFF0",color:"#082B68",borderRadius:22,padding:22,display:"flex",flexDirection:"column",justifyContent:"space-around"}}><div style={{fontSize:38,fontWeight:1000,textAlign:"center",color:"#0647B8"}}>{p.t}</div>{p.lines.map((l,i)=><div key={i} style={{fontSize:22,fontWeight:i%2?700:900,textAlign:"center"}}>{l}</div>)}</div>)}</div>;
 if(type==="cta") return <div style={{position:"absolute",top:710,left:50,right:50,height:620,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:25}}><Logo width={430}/><div style={{background:"#FFD500",color:"#082B68",padding:"24px 30px",borderRadius:25,fontSize:34,fontWeight:1000,textAlign:"center"}}>CEK JARINGAN & DAFTAR</div><div style={{fontSize:36,fontWeight:900,color:"#FFFFFF"}}>www.xlhomewifi.web.id</div><div style={{fontSize:33,fontWeight:900,color:"#FFFFFF"}}>0878-1871-4683</div></div>;
 return null;
};