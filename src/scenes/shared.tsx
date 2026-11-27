import React from "react";
export const C={blue:"#0647B8",navy:"#05245C",deep:"#031846",cyan:"#35E5FF",yellow:"#FFD629",white:"#FFFFFF",mint:"#8CF3D0",pink:"#FF8FB5"};
export const Stage:React.FC<{children:React.ReactNode}>=({children})=><svg viewBox="0 0 1080 800" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{overflow:"visible"}}>{children}</svg>;
export const Ground:React.FC=()=> <g><ellipse cx="540" cy="690" rx="470" ry="36" fill="#00143D" opacity=".22"/><path d="M40 670 Q250 610 430 670 T1040 660 V800 H40Z" fill="#FFFFFF" opacity=".055"/></g>;
export const Cloud:React.FC<{x:number;y:number;s?:number;opacity?:number}>=({x,y,s=1,opacity=.8})=><g transform={`translate(${x} ${y}) scale(${s})`} fill="#EAFBFF" opacity={opacity}><ellipse cx="0" cy="25" rx="82" ry="31"/><circle cx="-38" cy="8" r="34"/><circle cx="4" cy="-12" r="48"/><circle cx="48" cy="8" r="34"/></g>;
export const Tree:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V95" stroke="#A66B42" strokeWidth="20" strokeLinecap="round"/><circle cx="0" cy="-25" r="58" fill="#37C88B"/><circle cx="-34" cy="2" r="34" fill="#64DDA7"/><circle cx="34" cy="3" r="35" fill="#25B879"/></g>;
export const House:React.FC<{x:number;y:number;s?:number;warm?:boolean}>=({x,y,s=1,warm=true})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cx="170" cy="370" rx="205" ry="28" fill="#00153D" opacity=".28"/>
 <path d="M10 145 L170 20 L330 145 V350 H10Z" fill="#F6FCFF" stroke="#FFFFFF" strokeWidth="13"/>
 <path d="M-12 150 L170 0 L352 150" fill="none" stroke={C.yellow} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round"/>
 <path d="M170 25 V350" stroke="#D4EAF5" strokeWidth="5"/>
 <rect x="128" y="220" width="84" height="130" rx="8" fill="#FFB84A" stroke={C.navy} strokeWidth="8"/><circle cx="194" cy="286" r="5" fill={C.navy}/>
 <rect x="38" y="178" width="62" height="62" rx="7" fill={warm?"#75E4F5":"#B7D5FF"} stroke={C.navy} strokeWidth="7"/><path d="M69 178 V240 M38 209 H100" stroke="#FFFFFF" strokeWidth="5"/>
 <rect x="240" y="178" width="62" height="62" rx="7" fill={warm?"#75E4F5":"#B7D5FF"} stroke={C.navy} strokeWidth="7"/><path d="M271 178 V240 M240 209 H302" stroke="#FFFFFF" strokeWidth="5"/>
 <path d="M18 150 L18 350 M322 150 V350" stroke="#D7E9F3" strokeWidth="6"/>
 </g>;
export const Tower:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} stroke="#E9FCFF" strokeWidth="12" fill="none" strokeLinejoin="round">
 <path d="M0 0 L-90 370 M0 0 L90 370 M-90 370 H90 M-60 245 H60 M-40 155 H40 M-20 70 H20 M-90 370 L-150 425 M90 370 L150 425 M-72 290 L72 170 M72 290 L-72 170"/>
 <path d="M-35 5 Q0 -55 35 5 M-65 -28 Q0 -130 65 -28 M-100 -60 Q0 -205 100 -60" stroke={C.cyan} strokeWidth="9"/><circle cy="-20" r="12" fill={C.yellow} stroke="none"/>
 <rect x="-17" y="105" width="34" height="38" rx="6" fill={C.yellow} stroke={C.navy} strokeWidth="5"/>
 </g>;
export const Person:React.FC<{x:number;y:number;s?:number;shirt?:string;wave?:number;hair?:string}>=({x,y,s=1,shirt=C.yellow,wave=0,hair="#24385C"})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cx="0" cy="138" rx="56" ry="12" fill="#00143D" opacity=".22"/>
 <circle cy="-88" r="39" fill="#FFC58B" stroke={C.navy} strokeWidth="7"/><path d="M-37 -102 Q-25 -155 25 -132 Q48 -112 35 -85 Q12 -110 -37 -102" fill={hair}/>
 <circle cx="-13" cy="-86" r="4" fill={C.navy}/><circle cx="13" cy="-86" r="4" fill={C.navy}/><path d="M-10 -67 Q0 -57 10 -67" fill="none" stroke="#A64C50" strokeWidth="4" strokeLinecap="round"/>
 <path d="M-45 -40 Q0 -65 45 -40 L60 80 H-60Z" fill={shirt} stroke={C.navy} strokeWidth="8"/>
 <path d={`M-38 -25 L-85 35 M38 -25 L${65+wave} ${-45-wave/2} M-28 78 L-45 130 M28 78 L48 130`} stroke="#FFC58B" strokeWidth="19" strokeLinecap="round"/>
 </g>;
export const Router:React.FC<{x:number;y:number;s?:number;tilt?:number}>=({x,y,s=1,tilt=0})=><g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt} 100 130)`}>
 <ellipse cx="100" cy="285" rx="125" ry="23" fill="#00143D" opacity=".4"/><path d="M28 52 Q28 20 58 20 H142 Q172 20 172 52 V250 Q172 278 142 278 H58 Q28 278 28 250Z" fill="#F8FDFF" stroke="#B8F4FF" strokeWidth="10"/>
 <path d="M58 20 V-48 M142 20 V-48" stroke="#E8FCFF" strokeWidth="12" strokeLinecap="round"/><path d="M62 108 Q100 65 138 108 M43 83 Q100 18 157 83" fill="none" stroke={C.blue} strokeWidth="10" strokeLinecap="round"/>
 <rect x="50" y="150" width="100" height="38" rx="10" fill="#DCEFFA"/><circle cx="65" cy="225" r="9" fill={C.cyan}/><circle cx="100" cy="225" r="9" fill={C.cyan}/><circle cx="135" cy="225" r="9" fill={C.yellow}/>
 </g>;
export const Phone:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect width="88" height="150" rx="16" fill="#EAFBFF" stroke="#FFF" strokeWidth="9"/><rect x="10" y="18" width="68" height="108" rx="7" fill="#62DFF6"/><circle cx="44" cy="138" r="5" fill={C.blue}/><path d="M20 35 H68 M20 48 H58" stroke="#FFFFFF" strokeWidth="5" opacity=".7"/></g>;
export const Laptop:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect x="10" width="160" height="105" rx="10" fill="#EAFBFF" stroke="#FFF" strokeWidth="9"/><rect x="22" y="12" width="136" height="80" rx="4" fill="#56D8F2"/><path d="M0 112 H180 L160 130 H20Z" fill="#FFF" stroke={C.navy} strokeWidth="5"/></g>;
export const Signal:React.FC<{x:number;y:number;f:number;scale?:number}>=({x,y,f,scale=1})=><g transform={`translate(${x} ${y}) scale(${scale})`} fill="none" stroke={C.cyan} strokeWidth="9" opacity=".8" strokeDasharray="16 16" strokeDashoffset={-f*3}><path d="M-180 0 Q0 -240 180 0"/><path d="M-120 30 Q0 -130 120 30"/><path d="M-60 55 Q0 -35 60 55"/></g>;
export const Wifi:React.FC<{x:number;y:number;f:number;s?:number}>=({x,y,f,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={C.cyan} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${25+Math.sin(f/8)*8} 9`}><path d="M-70 -25 Q0 -95 70 -25"/><path d="M-45 5 Q0 -42 45 5"/><path d="M-16 32 Q0 16 16 32"/><circle cy="55" r="7" fill={C.yellow} stroke="none"/></g>;
export const Sparkles:React.FC<{f:number}>=({f})=><g>{Array.from({length:12}).map((_,i)=>{const x=90+(i*173)%900,y=80+(i*113)%630,r=3+Math.abs(Math.sin(f/9+i))*7;return <g key={i} transform={`translate(${x} ${y})`} opacity={.35+Math.abs(Math.sin(f/13+i))*.5}><path d={`M0 ${-r*2} V${r*2} M${-r*2} 0 H${r*2}`} stroke={C.yellow} strokeWidth="3" strokeLinecap="round"/></g>})}</g>;
export const Chip:React.FC<{x:number;y:number;label:string;f:number;accent?:string}>=({x,y,label,f,accent=C.yellow})=><g transform={`translate(${x} ${y+Math.sin(f/10+x)*8})`}><rect x="-100" y="-30" width="200" height="60" rx="25" fill="#FFFFFFE8" stroke={accent} strokeWidth="5"/><circle cx="-72" cy="0" r="8" fill={accent}/><text x="8" y="9" textAnchor="middle" fill={C.navy} fontSize="21" fontWeight="900">{label}</text></g>;
