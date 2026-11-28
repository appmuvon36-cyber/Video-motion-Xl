import React from "react";
import {interpolate, useCurrentFrame} from "remotion";

type Props={scene:number;phase:number;phaseProgress:number};
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const palettes=[
 ["#061B43","#0A5592","#35C8E8"],["#08234D","#155A9B","#75DFFF"],["#071A3D","#284D93","#A2EFFF"],
 ["#101D50","#155D9C","#58DDF3"],["#06244B","#126A91","#78E6C4"],["#0A2044","#28568C","#F7C86A"],
 ["#081C42","#176A9C","#5CE0E8"],["#0B1D48","#235B9A","#FFCB72"],["#081B3D","#104E87","#54DFF0"]
];
const Person:React.FC<{x:number;y:number;color?:string;scale?:number;f:number;flip?:boolean}>=({x,y,color="#FFC94F",scale=1,f,flip=false})=>{
 const swing=Math.sin(f/5)*13,bob=Math.sin(f/8)*7;
 return <g transform={`translate(${x} ${y+bob}) scale(${flip?-scale:scale} ${scale})`} stroke="#08244E" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
  <circle cy="-112" r="42" fill="#EFC19B"/><path d="M-38 -142 Q-5 -190 39 -143 L35 -115 Q0 -138 -38 -119Z" fill="#173A67" stroke="none"/>
  <path d="M-30 -65 Q0 -84 31 -65 L45 42 L-43 42Z" fill={color}/>
  <path d={`M-25 40 L${-48-swing} 116 M28 40 L${50+swing} 116 M-30 -42 L${-82-swing} 24 M30 -42 L${76+swing} -95`} fill="none" stroke="#EFC19B" strokeWidth="22"/>
 </g>;
};
const Tower:React.FC<{x:number;y:number;f:number}>=({x,y,f})=><g transform={`translate(${x} ${y})`}>
 <path d="M0 0 L0 -530 M-100 0 L0 -530 100 0 M-78 -120 H78 M-55 -250 H55 M-30 -380 H30" fill="none" stroke="#D7F8FF" strokeWidth="12"/>
 <path d="M-115 -390 Q0 -520 115 -390 M-80 -330 Q0 -420 80 -330 M-42 -270 Q0 -315 42 -270" fill="none" stroke="#56E7FF" strokeWidth="13" strokeLinecap="round" strokeDasharray="24 16" strokeDashoffset={-f*4}/>
 <circle cy="-530" r="16" fill="#FFD75E"/>
 </g>;
const Building:React.FC<{x:number;y:number;w:number;h:number;f:number}>=({x,y,w,h,f})=><g>
 <path d={`M${x} ${y-h} l${w*.16} -35 h${w*.84} v${h} h-${w}Z`} fill="#0A3C73" stroke="#69DFF5" strokeWidth="6"/>
 {Array.from({length:Math.floor(h/65)}).map((_,r)=>Array.from({length:Math.max(2,Math.floor(w/42))}).map((__,c)=><rect key={r+"-"+c} x={x+16+c*38} y={y-h+25+r*60} width="17" height="25" rx="4" fill={(r+c+Math.floor(f/12))%4===0?"#FFD86A":"#8BEAFF"} opacity=".9"/>))}
 </g>;
const House:React.FC<{x:number;y:number;scale?:number}>=({x,y,scale=1})=><g transform={`translate(${x} ${y}) scale(${scale})`}>
 <path d="M-240 -10 L0 -230 240 -10 V210 H-240Z" fill="#12558C" stroke="#A4F3FF" strokeWidth="12"/>
 <path d="M-270 -10 L0 -265 270 -10" fill="none" stroke="#FFD56C" strokeWidth="20" strokeLinecap="round"/>
 <rect x="-68" y="58" width="136" height="152" rx="12" fill="#FFD56C"/><rect x="-190" y="25" width="76" height="82" fill="#8BEAFF"/><rect x="114" y="25" width="76" height="82" fill="#8BEAFF"/>
 </g>;
const Router:React.FC<{x:number;y:number;f:number}>=({x,y,f})=><g transform={`translate(${x} ${y})`}>
 <path d="M-42 -10 L-52 -130 M42 -10 L52 -130" stroke="#D8FAFF" strokeWidth="10" strokeLinecap="round"/>
 <rect x="-88" y="-18" width="176" height="110" rx="25" fill="#E5FBFF" stroke="#56DFF5" strokeWidth="8"/>
 <path d={`M-42 20 Q0 -28 42 20 M-28 40 Q0 12 28 40`} fill="none" stroke="#1769A5" strokeWidth="9" strokeLinecap="round"/>
 <circle cx="0" cy="70" r="7" fill="#FFD75E"/><path d={`M-90 -145 Q0 -245 90 -145`} fill="none" stroke="#57E7FF" strokeWidth="8" strokeDasharray="20 16" strokeDashoffset={-f*3}/>
 </g>;
const Cable:React.FC<{f:number;y:number}>=({f,y})=><g>
 <path d={`M-60 ${y} Q260 ${y-160} 540 ${y} T1140 ${y-10}`} fill="none" stroke="#0B3A75" strokeWidth="52" strokeLinecap="round"/>
 <path d={`M-60 ${y} Q260 ${y-160} 540 ${y} T1140 ${y-10}`} fill="none" stroke="#53DDF5" strokeWidth="8" strokeLinecap="round"/>
 <path d={`M-60 ${y} Q260 ${y-160} 540 ${y} T1140 ${y-10}`} fill="none" stroke="#FFF4B5" strokeWidth="10" strokeDasharray="4 36" strokeDashoffset={-f*9}/>
 </g>;
const MapNetwork:React.FC<{f:number}>=({f})=><g>
 <path d="M80 780 L290 660 470 760 680 610 960 720 890 1040 650 1130 410 1020 170 1110Z" fill="#0D4C82" stroke="#69E9EF" strokeWidth="6" opacity=".85"/>
 {[[170,850],[300,700],[480,780],[680,640],[900,750],[820,1010],[600,1080],[380,980],[210,1080]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="24" fill="#FFD45F"/><circle cx={x} cy={y} r="42" fill="none" stroke="#65E9F8" strokeWidth="5" opacity=".7"/></g>)}
 <path d={`M170 850 L300 700 480 780 680 640 900 750 M170 850 L210 1080 380 980 600 1080 820 1010 900 750`} fill="none" stroke="#E5FCFF" strokeWidth="9" strokeDasharray="20 16" strokeDashoffset={-f*5}/>
 </g>;
const Garden:React.FC<{f:number}>=({f})=><g>
 <path d="M0 1320 Q250 1170 500 1310 T1080 1270 V1920 H0Z" fill="#073F4F"/>
 {Array.from({length:12}).map((_,i)=>{const x=35+i*92,h=150+(i%4)*55;return <g key={i} transform={`translate(${x} 1320)`}><path d={`M0 0 V-${h}`} stroke="#9BCB86" strokeWidth="15"/><circle cy={-h} r={52+(i%3)*12} fill={i%2?"#1E956D":"#2AA779"}/><circle cx="-30" cy={-h+18} r="33" fill="#48B987"/><circle cx="28" cy={-h+20} r="34" fill="#167F62"/></g>})}
 <path d={`M0 1540 Q270 1390 540 1540 T1080 1500`} fill="none" stroke="#E8D49A" strokeWidth="24" strokeDasharray="5 18" strokeDashoffset={-f*2}/>
 </g>;
const Background:React.FC<{scene:number;phase:number;f:number}>=({scene,phase,f})=>{
 const p=palettes[(scene-1)%palettes.length];const city=[1,5,6,9].includes(scene)||phase===3;
 return <g>
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor={p[0]}/><stop offset=".62" stopColor={p[1]}/><stop offset="1" stopColor={p[2]}/></linearGradient><radialGradient id="sun"><stop stopColor="#FFF8C9" stopOpacity=".9"/><stop offset="1" stopColor="#FFF8C9" stopOpacity="0"/></radialGradient></defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  <circle cx={scene%2?820:250} cy={300+phase*45} r="260" fill="url(#sun)" opacity=".5"/>
  {Array.from({length:42}).map((_,i)=><circle key={i} cx={(i*181+scene*73)%1080} cy={(i*293+phase*31)%1400} r={i%3+2} fill="#D8F8FF" opacity=".25"/>)}
  {city&&<g transform={`translate(${Math.sin(f/60)*22} 0)`} opacity=".6">{Array.from({length:9}).map((_,i)=><Building key={i} x={i*132-20} y={1220} w={112} h={250+(i*71)%330} f={f}/>)}</g>}
  {scene===5&&<Garden f={f}/>}
  {scene===6&&<g opacity=".85"><Tower x={850} y={1260} f={f}/><Tower x={220} y={1280} f={f}/></g>}
  {scene===7&&<MapNetwork f={f}/>}
  {scene===8&&<g opacity=".45"><House x={540} y={1200} scale={1.6}/></g>}
  {scene===9&&<g opacity=".45"><Tower x={840} y={1340} f={f}/><House x={250} y={1300}/></g>}
 </g>;
};
const Content:React.FC<{scene:number;phase:number;f:number}>=({scene,phase,f})=>{
 const pulseX=100+(f*13)%880;
 if(scene===1){
  if(phase===0)return <><Person x={280} y={1110} f={f} scale={1.2}/><g transform={`translate(760 870) rotate(${Math.sin(f/12)*7})`}><rect x="-78" y="-150" width="156" height="300" rx="28" fill="#102D60" stroke="#DDFBFF" strokeWidth="10"/><rect x="-58" y="-120" width="116" height="225" rx="15" fill="#47D8F4"/></g><Cable f={f} y={1320}/></>;
  if(phase===1)return <><g transform="translate(540 900)">{Array.from({length:8}).map((_,i)=><g key={i} transform={`translate(${(i%4)*145-220} ${Math.floor(i/4)*170-80})`}><rect x="-52" y="-58" width="104" height="116" rx="16" fill="#0C4C86" stroke="#A4F1FF" strokeWidth="6"/><text y="17" textAnchor="middle" fill="white" fontSize="45" fontWeight="bold">{i%2}</text></g>)}</g><path d="M130 1250 Q540 950 950 1250" fill="none" stroke="#FFE06E" strokeWidth="12" strokeDasharray="20 18" strokeDashoffset={-f*6}/></>;
  if(phase===2)return <><Cable f={f} y={960}/>{Array.from({length:8}).map((_,i)=><circle key={i} cx={(pulseX+i*118)%1080} cy={960} r="18" fill="#FFFFFF" stroke="#6CEBFF" strokeWidth="8"/>)}</>;
  if(phase===3)return <>{[100,330,560,790].map((x,i)=><Building key={i} x={x} y={1320} w={180} h={370+i*80} f={f}/>) }<Cable f={f} y={1160}/></>;
  return <><Router x={540} y={1120} f={f}/><Person x={260} y={1250} f={f}/><path d="M390 900 Q540 680 690 900" stroke="#65E9FF" strokeWidth="10" fill="none" strokeDasharray="18 14" strokeDashoffset={-f*4}/></>;
 }
 if(scene===2||scene===3){
  if(phase===0)return <><Cable f={f} y={960}/><g transform="translate(540 960)"><circle r="210" fill="#9C6545" stroke="#FFE0A8" strokeWidth="18"/>{Array.from({length:12}).map((_,i)=><circle key={i} cx={Math.cos(i*Math.PI/6)*145} cy={Math.sin(i*Math.PI/6)*145} r="28" fill="#FFD89B"/>)}</g></>;
  if(phase===1)return <><g transform="translate(540 930)"><circle r="300" fill="#0B477D" stroke="#D7F8FF" strokeWidth="18"/><circle r="230" fill="#1D79B7" stroke="#8CEBFF" strokeWidth="16"/><circle r="155" fill="#A4F1FF" stroke="#FFFFFF" strokeWidth="14"/><circle r="80" fill="#12C9E6"/></g></>;
  if(phase===2)return <><g transform="translate(540 930)"><circle r="260" fill="none" stroke="#B6EFFF" strokeWidth="36"/><circle r="180" fill="none" stroke="#49CDEB" strokeWidth="34"/><circle r="100" fill="#12C9E6" stroke="#FFFFFF" strokeWidth="12"/><path d={`M-85 0 Q-40 -80 0 0 T85 0`} stroke="white" strokeWidth="12" fill="none" strokeDasharray="15 12" strokeDashoffset={-f*6}/></g></>;
  if(phase===3)return <><Cable f={f} y={950}/><path d={`M120 950 H960`} stroke="#FFF8CA" strokeWidth="9" strokeDasharray="6 28" strokeDashoffset={-f*8}/><Tower x={540} y={1360} f={f}/></>;
  return <><g transform="translate(540 950)"><circle r="220" fill="none" stroke="#6AE7F7" strokeWidth="16"/><circle r="155" fill="none" stroke="#DDFBFF" strokeWidth="9" strokeDasharray="18 12"/><circle r="78" fill="#FFF0A0"/></g><Person x={250} y={1320} f={f} color="#FF91B5"/></>;
 }
 if(scene===4){
  if(phase===0)return <><g transform="translate(540 920)">{Array.from({length:10}).map((_,i)=><g key={i} transform={`translate(${(i%5)*145-290} ${Math.floor(i/5)*190-80})`}><rect x="-55" y="-68" width="110" height="136" rx="15" fill="#0A4B8C" stroke="#8DEEFF" strokeWidth="7"/><text y="22" textAnchor="middle" fontSize="54" fill="#FFFFFF">{i%2}</text></g>)}</g></>;
  if(phase===1)return <><path d={`M70 950 ${Array.from({length:30},(_,i)=>`L ${100+i*31} ${950+Math.sin(i/2+f/10)*100}`).join(" ")}`} fill="none" stroke="#FFE06B" strokeWidth="15"/><Person x={260} y={1290} f={f}/></>;
  if(phase===2)return <><Cable f={f} y={980}/>{Array.from({length:7}).map((_,i)=><circle key={i} cx={(pulseX+i*150)%1080} cy={980} r="17" fill="#FFF" stroke="#5DE6FF" strokeWidth="8"/>)}</>;
  if(phase===3)return <><g transform="translate(540 950)"><rect x="-230" y="-280" width="460" height="560" rx="42" fill="#0C4D89" stroke="#A5F4FF" strokeWidth="12"/>{Array.from({length:5}).map((_,i)=><rect key={i} x="-160" y={-210+i*90} width="320" height="48" rx="10" fill="#55DFF5" opacity={.5+i*.1}/>)}</g></>;
  return <><g transform="translate(540 950)"><rect x="-150" y="-230" width="300" height="460" rx="38" fill="#E5FBFF" stroke="#53DDF5" strokeWidth="12"/><rect x="-112" y="-170" width="224" height="300" rx="15" fill="#0B4D88"/><path d="M-70 -20 L-15 40 75 -70" fill="none" stroke="#FFD75E" strokeWidth="22"/></g><Person x={820} y={1290} f={f}/></>;
 }
 if(scene===5){
  if(phase===0)return <><House x={540} y={1190}/><Person x={245} y={1330} f={f}/><Person x={840} y={1330} f={f} color="#FF8FB7"/></>;
  if(phase===1)return <><Garden f={f}/><path d="M0 1210 Q270 1070 540 1210 T1080 1180" fill="none" stroke="#63E9E5" strokeWidth="12"/></>;
  if(phase===2)return <><Building x={80} y={1330} w={190} h={430} f={f}/><Building x={330} y={1330} w={190} h={590} f={f}/><Building x={580} y={1330} w={190} h={480} f={f}/><Building x={830} y={1330} w={190} h={650} f={f}/></>;
  if(phase===3)return <><MapNetwork f={f}/><Cable f={f} y={1190}/></>;
  return <><House x={260} y={1280} scale=".8" as any/><Tower x={820} y={1370} f={f}/><Cable f={f} y={1050}/></>;
 }
 if(scene===6){
  if(phase===0)return <><Tower x={540} y={1420} f={f}/><Cable f={f} y={1140}/></>;
  if(phase===1)return <><Building x={180} y={1350} w={250} h={650} f={f}/><Building x={650} y={1350} w={250} h={650} f={f}/><Cable f={f} y={1060}/></>;
  if(phase===2)return <><g transform="translate(540 940)"><circle r="280" fill="#0C4C87" stroke="#8CEAFF" strokeWidth="12"/><path d="M-180 -180 L180 180 M-180 180 L180 -180" stroke="#FF9DB8" strokeWidth="24"/><path d="M-240 0 H240 M0 -240 V240" stroke="#FFD96D" strokeWidth="12" strokeDasharray="16 20"/></g></>;
  if(phase===3)return <><MapNetwork f={f}/><Tower x={540} y={1430} f={f}/></>;
  return <><Person x={250} y={1310} f={f}/><Person x={820} y={1310} f={f} color="#FF92B8"/><Cable f={f} y={1110}/></>;
 }
 if(scene===7){
  if(phase===0)return <><MapNetwork f={f}/><Person x={220} y={1320} f={f}/></>;
  if(phase===1)return <><Tower x={540} y={1400} f={f}/><Cable f={f} y={1050}/></>;
  if(phase===2)return <><Building x={90} y={1320} w={210} h={450} f={f}/><Building x={390} y={1320} w={210} h={590} f={f}/><Building x={690} y={1320} w={210} h={500} f={f}/></>;
  if(phase===3)return <><House x={540} y={1200}/><Router x={540} y={1390} f={f}/></>;
  return <><Person x={320} y={1310} f={f}/><Person x={760} y={1310} f={f} color="#FF91B5"/><path d="M340 960 Q540 760 740 960" fill="none" stroke="#6DEBFF" strokeWidth="14" strokeDasharray="18 14" strokeDashoffset={-f*5}/></>;
 }
 if(scene===8){
  if(phase===0)return <><House x={540} y={1200}/><Person x={310} y={1340} f={f}/><Person x={770} y={1340} f={f} color="#FF91B5"/></>;
  if(phase===1)return <><Router x={540} y={1120} f={f}/><path d="M250 900 Q540 620 830 900" fill="none" stroke="#6DEBFF" strokeWidth="14" strokeDasharray="20 15" strokeDashoffset={-f*5}/></>;
  if(phase===2)return <><Person x={250} y={1300} f={f}/><Person x={820} y={1300} f={f} color="#FF91B5"/><g transform="translate(540 950)"><path d="M-300 -60 Q0 -350 300 -60 M-220 20 Q0 -190 220 20 M-120 100 Q0 -20 120 100" fill="none" stroke="#6DEBFF" strokeWidth="22" strokeLinecap="round"/></g></>;
  if(phase===3)return <><g transform="translate(540 960)"><rect x="-270" y="-190" width="540" height="380" rx="35" fill="#0D4C86" stroke="#A5F2FF" strokeWidth="10"/><path d="M-200 100 L-90 -30 0 50 110 -90 200 100" fill="none" stroke="#FFD86A" strokeWidth="16"/></g></>;
  return <><House x={540} y={1210}/><Router x={540} y={1430} f={f}/></>;
 }
 // Scene 9: branded closing sequence, distinct location and product beats.
 if(phase===0)return <><Building x={70} y={1340} w={210} h={480} f={f}/><Building x={350} y={1340} w={210} h={630} f={f}/><Building x={700} y={1340} w={210} h={560} f={f}/><Cable f={f} y={1110}/></>;
 if(phase===1)return <><Tower x={820} y={1380} f={f}/><MapNetwork f={f}/></>;
 if(phase===2)return <><House x={540} y={1220}/><Router x={540} y={1420} f={f}/></>;
 if(phase===3)return <><Person x={300} y={1330} f={f}/><Person x={780} y={1330} f={f} color="#FF91B5"/><path d="M350 970 Q540 760 730 970" stroke="#6DEBFF" strokeWidth="14" fill="none" strokeDasharray="20 15" strokeDashoffset={-f*5}/></>;
 return <><House x={540} y={1210}/><Cable f={f} y={1040}/></>;
};
const TRANSITIONS=["zoom","pan","rotate","iris","diagonal"];
export const SceneMotionLayer:React.FC<Props>=({scene,phase,phaseProgress})=>{
 const f=useCurrentFrame();
 const enter=interpolate(phaseProgress,[0,.16,.78,1],[0,1,1,0],clamp);
 const camera=TRANSITIONS[(scene+phase)%TRANSITIONS.length];
 const zoom=camera==="zoom"?interpolate(phaseProgress,[0,.25,.72,1],[1.48,1,1.08,.72],clamp):camera==="iris"?interpolate(phaseProgress,[0,.22,.78,1],[.35,1,1,1.25],clamp):interpolate(phaseProgress,[0,.2,.8,1],[1.18,1,1.04,.9],clamp);
 const rotate=camera==="rotate"?interpolate(phaseProgress,[0,.2,.8,1],[-5,0,0,4],clamp):0;
 const tx=camera==="pan"?interpolate(phaseProgress,[0,.25,.75,1],[180,0,-50,-220],clamp):Math.sin(f/45+scene)*12;
 const ty=camera==="pan"?interpolate(phaseProgress,[0,.25,.75,1],[80,0,0,-80],clamp):interpolate(phaseProgress,[0,1],[45,-25],clamp);
 const wipe=interpolate(phaseProgress,[0,.22,.36],[1080,1080,-1080],{extrapolateRight:"clamp"});
 const iris=interpolate(phaseProgress,[0,.22,.4],[0,0,1550],{extrapolateRight:"clamp"});
 return <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>
  <Background scene={scene} phase={phase} f={f}/>
  <g opacity={enter} transform={`translate(${540+tx} ${960+ty}) rotate(${rotate}) scale(${zoom}) translate(-540 -960)`}>
   <Content scene={scene} phase={phase} f={f}/>
  </g>
  {camera==="diagonal"&&<path d={`M${wipe} 0 L${wipe+280} 0 L${wipe-520} 1920 L${wipe-800} 1920Z`} fill="#6DEBFF" opacity={phaseProgress<.38?.8:0}/>}
  {camera==="iris"&&<circle cx="540" cy="960" r={iris} fill="none" stroke="#D8FAFF" strokeWidth="28" opacity={phaseProgress<.4?.9:0}/>}
  {camera==="rotate"&&<path d="M-100 1600 Q540 1200 1180 1600" stroke="#FFE08A" strokeWidth="18" fill="none" strokeDasharray="28 20" strokeDashoffset={-f*7} opacity=".75"/>}
  <rect x="22" y="22" width="1036" height="1876" rx="42" fill="none" stroke="#79EFFF" strokeWidth="4" opacity=".5"/>
 </svg>;
};
