import {Img, staticFile} from "remotion";
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

const C = {blue:"#0647B8",electric:"#0879E8",cyan:"#18C9E8",white:"#FFFFFF",yellow:"#FFD500",navy:"#082B68"};

export const Backdrop: React.FC<{variant?:string}> = ({variant="blue"}) => {
 const f=useCurrentFrame();
 const drift=(f%180)/180*80;
 return <AbsoluteFill style={{background:"linear-gradient(145deg,#041D57 0%,#0647B8 48%,#0879E8 100%)",overflow:"hidden"}}>
  <div style={{position:"absolute",inset:-200,opacity:.22,backgroundImage:"radial-gradient(circle at 20% 20%, #18C9E8 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, #FFFFFF 0 1px, transparent 2px)",backgroundSize:"92px 92px",transform:`translate(${drift}px,${-drift/2}px)`}}/>
  <div style={{position:"absolute",width:900,height:900,borderRadius:"50%",border:"2px solid #18C9E833",right:-360,top:150,boxShadow:"0 0 100px #18C9E822"}}/>
  <div style={{position:"absolute",width:600,height:600,borderRadius:"50%",border:"2px solid #FFFFFF18",left:-350,bottom:100}}/>
 </AbsoluteFill>
};

export const GlowLine: React.FC<{x1:number;y1:number;x2:number;y2:number;delay?:number}> = ({x1,y1,x2,y2,delay=0})=>{
 const f=useCurrentFrame(); const p=(f+delay)%90/90;
 return <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
  <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="#18C9E8" strokeWidth="8" opacity=".28" fill="none"/>
  <circle cx={x1+(x2-x1)*p} cy={y1+(y2-y1)*p} r="17" fill="#FFFFFF" style={{filter:"drop-shadow(0 0 18px #18C9E8)"}}/>
 </svg>
};

export const Tower: React.FC<{x?:number;y?:number;scale?:number}> = ({x=0,y=0,scale=1})=><g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#DDFBFF" strokeWidth="9" fill="none" strokeLinejoin="round">
 <path d="M0 0 L-85 360 M0 0 L85 360 M-85 360 L85 360 M-57 240 L57 240 M-39 160 L39 160 M-20 80 L20 80 M-85 360 L-145 410 M85 360 L145 410 M-70 290 L70 170 M70 290 L-70 170"/>
 <path d="M-30 5 Q0 -55 30 5 M-58 -25 Q0 -120 58 -25 M-90 -55 Q0 -180 90 -55" stroke="#18C9E8" opacity=".8"/>
 </g>;

export const House: React.FC<{x?:number;y?:number;scale?:number;glow?:boolean}> = ({x=0,y=0,scale=1,glow=true})=><g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#FFFFFF" strokeWidth="10" strokeLinejoin="round">
 <path d="M0 120 L170 0 L340 120 V340 H0 Z" fill="#0B5CC7"/>
 <path d="M-25 130 L170 -20 L365 130" fill="none" stroke="#18C9E8" strokeWidth="18"/>
 <rect x="125" y="205" width="90" height="135" rx="8" fill="#FFD500" stroke="#FFFFFF"/>
 <rect x="35" y="160" width="65" height="65" fill="#18C9E8"/>
 <rect x="245" y="160" width="65" height="65" fill="#18C9E8"/>
 {glow && <ellipse cx="170" cy="360" rx="210" ry="28" fill="#18C9E8" opacity=".35" stroke="none"/>}
 </g>;

export const Cpe: React.FC<{x?:number;y?:number;scale?:number}> = ({x=0,y=0,scale=1})=><g transform={`translate(${x} ${y}) scale(${scale})`}>
 <ellipse cx="100" cy="250" rx="120" ry="25" fill="#00143D" opacity=".45"/>
 <path d="M15 45 Q15 20 45 20 H155 Q185 20 185 45 V220 Q185 245 155 245 H45 Q15 245 15 220Z" fill="#F8FCFF" stroke="#B7E8FF" strokeWidth="8"/>
 <path d="M45 20 V-40 M155 20 V-40" stroke="#DDFBFF" strokeWidth="10" strokeLinecap="round"/>
 <circle cx="60" cy="190" r="8" fill="#18C9E8"/><circle cx="100" cy="190" r="8" fill="#18C9E8"/><circle cx="140" cy="190" r="8" fill="#FFD500"/>
 <path d="M65 80 Q100 45 135 80 M45 60 Q100 5 155 60" fill="none" stroke="#0879E8" strokeWidth="8" strokeLinecap="round"/>
 </g>;

export const Device: React.FC<{x:number;y:number;label:string;kind?:string}> = ({x,y,label,kind="phone"})=><g transform={`translate(${x} ${y})`}>
 {kind==="tv" ? <><rect x="0" y="0" width="190" height="120" rx="12" fill="#071A43" stroke="#FFFFFF" strokeWidth="8"/><path d="M65 120 L55 145 H135 L125 120" fill="#FFFFFF"/></> : kind==="laptop" ? <><rect x="20" y="0" width="140" height="100" rx="9" fill="#DDFBFF" stroke="#FFFFFF" strokeWidth="8"/><path d="M0 110 H180 L160 125 H20Z" fill="#FFFFFF"/></> : <><rect x="35" y="0" width="90" height="150" rx="16" fill="#DDFBFF" stroke="#FFFFFF" strokeWidth="8"/><circle cx="80" cy="130" r="5" fill="#0879E8"/></>}
 </g>;

export const LogoPlaceholder: React.FC = ()=><div style={{border:"2px dashed #FFFFFFAA",borderRadius:18,padding:"16px 24px",fontSize:24,fontWeight:800,letterSpacing:2,color:"#FFFFFF",textAlign:"center"}}>AREA LOGO RESMI XL HOME / XL SATU</div>;

export const LabelPill: React.FC<{children:React.ReactNode;yellow?:boolean}> = ({children,yellow=false})=><div style={{display:"inline-block",padding:"14px 22px",borderRadius:40,background:yellow?C.yellow:"#FFFFFF18",border:"1px solid #FFFFFF55",color:yellow?C.navy:C.white,fontSize:25,fontWeight:800,letterSpacing:1}}>{children}</div>;


export const Logo = ({width = 360}: {width?: number}) => (
  <Img
    src={staticFile("assets/xlhome_logo.webp")}
    style={{width, height: "auto", objectFit: "contain"}}
  />
);