import React from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {Person, House, Tower, Router, C} from "./shared";

const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const GlowLine:React.FC<{d:string;offset:number;opacity?:number}> = ({d,offset,opacity=1}) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#0B1B45" strokeWidth="28" opacity=".65"/><path d={d} stroke="#39E8FF" strokeWidth="13" strokeDasharray="30 22" strokeDashoffset={-offset} opacity={opacity}/><path d={d} stroke="#FFFFFF" strokeWidth="3" strokeDasharray="4 48" strokeDashoffset={offset*.6} opacity={opacity*.8}/></g>;

const City:React.FC<{f:number;shift:number}> = ({f,shift}) => <g transform={`translate(${shift} 0)`}>
 {Array.from({length:11}).map((_,i)=>{const x=i*112-12,h=150+(i*73)%260;return <g key={i} transform={`translate(${x} ${690-h})`}><rect width="88" height={h} rx="9" fill={i%2?"#0A4B91":"#0B3675"} stroke="#68DFFF" strokeWidth="5"/>{Array.from({length:Math.floor(h/48)}).map((_,j)=><g key={j}><rect x="15" y={20+j*43} width="17" height="22" rx="4" fill="#FFD84A" opacity={.55+Math.sin(f/9+i+j)*.35}/><rect x="53" y={20+j*43} width="17" height="22" rx="4" fill="#8DF3FF" opacity={.5+Math.cos(f/8+i+j)*.35}/></g>)}</g>})}
 <path d="M0 700 Q250 660 520 700 T1080 690 V790 H0Z" fill="#041B4D"/>
 <path d={`M0 728 Q280 650 540 730 T1080 710`} stroke="#38DFFF" strokeWidth="8" fill="none" strokeDasharray="20 18" strokeDashoffset={-f*4}/>
 </g>;

const MapNetwork:React.FC<{f:number;phase:number}> = ({f,phase}) => {
 const nodes=[[160,370],[335,245],[530,360],[745,235],[920,390],[280,590],[570,610],[830,600]];
 const paths=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[2,6],[4,7]];
 return <g>
  <ellipse cx="540" cy="430" rx="465" ry="310" fill="#0B57A0" opacity=".26" stroke="#7BEAFF" strokeWidth="4" strokeDasharray="14 20"/>
  {paths.map(([a,b],i)=><GlowLine key={i} d={`M${nodes[a][0]} ${nodes[a][1]} Q540 ${(nodes[a][1]+nodes[b][1])/2-45} ${nodes[b][0]} ${nodes[b][1]}`} offset={f*3+i*19} opacity={.7+Math.sin(f/10+i)*.2}/>)}
  {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={25+Math.sin(f/8+i)*5} fill="#092D68" stroke="#B5F7FF" strokeWidth="7"/><circle cx={x} cy={y} r="8" fill="#FFD84A"/><circle cx={x} cy={y} r="39" fill="none" stroke="#43DFFF" strokeWidth="3" opacity={.4+Math.sin(f/11+i)*.3}/></g>)}
  <g transform={`translate(${90+phase*24} 120)`}><Person x={0} y={0} s={.72} shirt="#FFD84A"/></g>
  <g transform="translate(860 160)"><Tower x={0} y={0} s={.52}/></g>
 </g>;
};

export const SceneMotionLayer:React.FC<{scene:number;phase:number}> = ({scene,phase}) => {
 const f=useCurrentFrame(); const reveal=interpolate(f,[0,18],[0,1],clamp);
 const dash=f*4.5;
 const sceneKind=(scene-1)%3;
 return <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>
 <defs><radialGradient id="motionAura"><stop stopColor="#1BCDF2" stopOpacity=".28"/><stop offset="1" stopColor="#061A46" stopOpacity="0"/></radialGradient><linearGradient id="motionBand"><stop stopColor="#39E8FF" stopOpacity="0"/><stop offset=".5" stopColor="#39E8FF" stopOpacity=".32"/><stop offset="1" stopColor="#39E8FF" stopOpacity="0"/></linearGradient></defs>
 <circle cx="540" cy="880" r="700" fill="url(#motionAura)"/>
 <g opacity={.85*reveal}>
  {phase===0&&<>
   {scene===1&&<><City f={f} shift={Math.sin(f/50)*18}/><Person x={160} y={1320} s={1.2} shirt="#FFD84A"/><Router x={820} y={1430} s={.55}/><GlowLine d="M210 1180 Q440 880 760 1080 T1040 920" offset={dash}/></>}
   {scene===2&&<><g transform="translate(540 1060)"><ellipse rx="420" ry="175" fill="#0B3C7D" stroke="#B8F8FF" strokeWidth="14"/><ellipse rx="315" ry="120" fill="#1688C7" stroke="#79EFFF" strokeWidth="13"/><ellipse rx="205" ry="72" fill="#39D8FF" stroke="#FFFFFF" strokeWidth="9"/><path d="M-200 0 Q-80 -55 0 0 T200 0" stroke="#FFFFFF" strokeWidth="16" fill="none" strokeDasharray="18 12" strokeDashoffset={-dash}/></g><GlowLine d="M0 1400 Q280 1240 540 1400 T1080 1330" offset={dash}/></>}
   {scene===3&&<><g transform="translate(540 1000)"><circle r="290" fill="#0A3D83" stroke="#9AF4FF" strokeWidth="12"/><circle r="215" fill="#1683C8" stroke="#D8FFFF" strokeWidth="10"/><circle r="130" fill="#39D8FF" stroke="#FFFFFF" strokeWidth="8"/><circle r="58" fill="#FFFFFF" opacity=".8"/></g><GlowLine d="M0 1390 Q260 1200 540 1380 T1080 1310" offset={dash}/></>}
   {scene===4&&<><g transform="translate(540 980)">{Array.from({length:12}).map((_,i)=><rect key={i} x={-440+i*76} y={Math.sin(i*1.8+f/9)*75} width="48" height="130" rx="10" fill={i%2?"#FFD84A":"#39E8FF"} opacity={.45+Math.abs(Math.sin(f/7+i))*.5}/>)}</g><GlowLine d="M0 1250 H1080" offset={dash}/><GlowLine d="M0 1450 Q270 1320 540 1450 T1080 1380" offset={dash+80}/></>}
   {scene===5&&<><City f={f} shift={Math.sin(f/38)*30}/><MapNetwork f={f} phase={phase}/><GlowLine d="M0 1450 Q260 1260 540 1400 T1080 1360" offset={dash}/></>}
   {scene===6&&<><g transform="translate(280 1110)"><Tower x={0} y={0} s={.65}/></g><g transform="translate(760 1060)"><rect width="230" height="280" rx="24" fill="#0B3D80" stroke="#8DF4FF" strokeWidth="9"/>{[0,1,2,3].map(i=><g key={i}><rect x="28" y={32+i*58} width="174" height="38" rx="8" fill="#1475B8"/><circle cx="52" cy={51+i*58} r="7" fill="#FFD84A"/></g>)}</g><GlowLine d="M0 1450 Q260 1300 540 1450 T1080 1390" offset={dash}/></>}
   {scene===7&&<><MapNetwork f={f} phase={phase}/><Person x={150} y={1450} s={.8} shirt="#FFD84A"/><Person x={920} y={1450} s={.8} shirt="#FF8FB5"/><GlowLine d="M0 1480 Q260 1260 540 1430 T1080 1380" offset={dash}/></>}
   {scene===8&&<><House x={300} y={1060} s={1.1}/><Person x={160} y={1510} s={.75} shirt="#FFD84A"/><Person x={870} y={1510} s={.75} shirt="#FF8FB5"/><Router x={800} y={1410} s={.52}/><GlowLine d="M0 1350 Q280 1150 540 1350 T1080 1290" offset={dash}/></>}
   {scene===9&&<><City f={f} shift={Math.sin(f/48)*14}/><House x={300} y={1120} s={.78}/><Tower x={820} y={1060} s={.48}/><Person x={150} y={1500} s={.8} shirt="#FFD84A"/><GlowLine d="M0 1420 Q260 1230 540 1400 T1080 1340" offset={dash}/></>}
  </>}
  {phase===1&&<><MapNetwork f={f} phase={phase}/><g transform="translate(540 990)"><circle r="250" fill="none" stroke="#39E8FF" strokeWidth="8" strokeDasharray="18 24" strokeDashoffset={-dash}/><circle r="190" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity=".45"/><path d={`M-360 0 H360 M0 -360 V360`} stroke="#FFFFFF" strokeWidth="3" opacity=".3"/></g><GlowLine d="M40 1260 Q300 1080 540 1240 T1040 1190" offset={dash}/></>}
  {phase===2&&<><g transform={`translate(540 1050) scale(${1+Math.sin(f/12)*.025})`}><circle r="285" fill="#0A3D83" stroke="#8DF4FF" strokeWidth="12"/><circle r="220" fill="#1269B7" stroke="#D8FFFF" strokeWidth="10"/><circle r="145" fill="#27D4F0" stroke="#FFFFFF" strokeWidth="8"/><path d={`M-130 0 Q-60 -85 0 0 T130 0`} stroke="#FFFFFF" strokeWidth="15" fill="none" strokeDasharray="18 12" strokeDashoffset={-dash}/></g><GlowLine d="M0 1440 Q270 1300 540 1440 T1080 1380" offset={dash}/><Person x={170} y={1600} s={.75} shirt="#FF8FB5"/></>}
  {phase===3&&<><City f={f} shift={Math.sin(f/38)*34}/><MapNetwork f={f} phase={phase}/><GlowLine d="M0 1510 Q260 1310 540 1460 T1080 1390" offset={dash}/><g transform="translate(790 1280)"><House x={0} y={0} s={.62}/><WifiMark f={f}/></g></>}
  {phase===4&&<><g transform="translate(540 1020)"><circle r="280" fill="#0B3675" stroke="#9AF5FF" strokeWidth="10"/><circle r="220" fill="none" stroke="#FFD84A" strokeWidth="7" strokeDasharray="20 16" strokeDashoffset={-dash}/><path d="M-190 0 H190 M0 -190 V190" stroke="#FFFFFF" strokeWidth="4" opacity=".5"/><circle r="80" fill="#16BDE2"/><path d="M-45 0 L-10 35 55 -48" stroke="#FFFFFF" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g><Person x={230} y={1490} s={.85} shirt="#FFD84A" wave={35}/><Person x={850} y={1490} s={.85} shirt="#FF8FB5" wave={55}/><GlowLine d="M0 1640 Q260 1470 540 1600 T1080 1560" offset={dash}/></>}
 </g>
 <g opacity={.45}><path d={`M0 ${330+(f%120)*2} H1080`} stroke="url(#motionBand)" strokeWidth="90"/><path d="M50 300 H1030 M50 1690 H1030" stroke="#53DFFF" strokeWidth="2" strokeDasharray="8 18"/></g>
 </svg>;
};

const WifiMark:React.FC<{f:number}>=({f})=><g transform="translate(170 80)" fill="none" stroke="#A7F6FF" strokeWidth="9" strokeLinecap="round" opacity={.8}><path d={`M-100 0 Q0 -100 100 0`} strokeDasharray="20 14" strokeDashoffset={-f*3}/><path d="M-65 25 Q0 -35 65 25"/><circle cy="55" r="8" fill="#FFD84A" stroke="none"/></g>;
