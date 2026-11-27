import React from "react";
export const C={blue:"#0647B8",navy:"#05245C",cyan:"#35E5FF",yellow:"#FFD629",white:"#FFFFFF"};
export const Stage:React.FC<{children:React.ReactNode}>=({children})=><svg viewBox="0 0 1080 800" width="100%" height="100%" style={{overflow:"visible"}}>{children}</svg>;
export const House:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cx="170" cy="370" rx="205" ry="28" fill="#00153D" opacity=".35"/>
 <path d="M10 145 L170 20 L330 145 V350 H10Z" fill="#EAFBFF" stroke="#FFF" strokeWidth="13"/>
 <path d="M-12 150 L170 0 L352 150" fill="none" stroke={C.yellow} strokeWidth="25" strokeLinecap="round"/>
 <rect x="128" y="220" width="84" height="130" rx="8" fill="#FFB84A" stroke={C.navy} strokeWidth="8"/>
 <rect x="38" y="178" width="62" height="62" rx="8" fill="#59DDF5" stroke={C.navy} strokeWidth="7"/><rect x="240" y="178" width="62" height="62" rx="8" fill="#59DDF5" stroke={C.navy} strokeWidth="7"/>
 </g>;
export const Tower:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} stroke="#E9FCFF" strokeWidth="12" fill="none" strokeLinejoin="round">
 <path d="M0 0 L-90 370 M0 0 L90 370 M-90 370 H90 M-60 245 H60 M-40 155 H40 M-20 70 H20 M-90 370 L-150 425 M90 370 L150 425 M-72 290 L72 170 M72 290 L-72 170"/>
 <path d="M-35 5 Q0 -55 35 5 M-65 -28 Q0 -130 65 -28 M-100 -60 Q0 -205 100 -60" stroke={C.cyan} strokeWidth="9"/><circle cy="-20" r="12" fill={C.yellow} stroke="none"/>
 </g>;
export const Person:React.FC<{x:number;y:number;s?:number;shirt?:string;wave?:number}>=({x,y,s=1,shirt=C.yellow,wave=0})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <circle cy="-88" r="39" fill="#FFC58B" stroke={C.navy} strokeWidth="7"/><path d="M-37 -102 Q-25 -155 25 -132 Q48 -112 35 -85 Q12 -110 -37 -102" fill="#24385C"/>
 <path d="M-45 -40 Q0 -65 45 -40 L60 80 H-60Z" fill={shirt} stroke={C.navy} strokeWidth="8"/>
 <path d={`M-38 -25 L-85 35 M38 -25 L${65+wave} ${-45-wave/2} M-28 78 L-45 130 M28 78 L48 130`} stroke="#FFC58B" strokeWidth="19" strokeLinecap="round"/>
 </g>;
export const Router:React.FC<{x:number;y:number;s?:number;tilt?:number}>=({x,y,s=1,tilt=0})=><g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt} 100 130)`}>
 <ellipse cx="100" cy="285" rx="125" ry="23" fill="#00143D" opacity=".4"/><path d="M28 52 Q28 20 58 20 H142 Q172 20 172 52 V250 Q172 278 142 278 H58 Q28 278 28 250Z" fill="#F8FDFF" stroke="#B8F4FF" strokeWidth="10"/>
 <path d="M58 20 V-48 M142 20 V-48" stroke="#E8FCFF" strokeWidth="12" strokeLinecap="round"/><path d="M62 108 Q100 65 138 108 M43 83 Q100 18 157 83" fill="none" stroke={C.blue} strokeWidth="10" strokeLinecap="round"/>
 <circle cx="65" cy="225" r="9" fill={C.cyan}/><circle cx="100" cy="225" r="9" fill={C.cyan}/><circle cx="135" cy="225" r="9" fill={C.yellow}/>
 </g>;
export const Phone:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect width="88" height="150" rx="16" fill="#EAFBFF" stroke="#FFF" strokeWidth="9"/><rect x="10" y="18" width="68" height="108" rx="7" fill="#62DFF6"/><circle cx="44" cy="138" r="5" fill={C.blue}/></g>;
export const Laptop:React.FC<{x:number;y:number;s?:number}>=({x,y,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect x="10" width="160" height="105" rx="10" fill="#EAFBFF" stroke="#FFF" strokeWidth="9"/><rect x="22" y="12" width="136" height="80" rx="4" fill="#56D8F2"/><path d="M0 112 H180 L160 130 H20Z" fill="#FFF" stroke={C.navy} strokeWidth="5"/></g>;
export const Signal:React.FC<{x:number;y:number;f:number}>=({x,y,f})=><g fill="none" stroke={C.cyan} strokeWidth="9" opacity=".7" strokeDasharray="16 16" strokeDashoffset={-f*3}><path d={`M${x-180} ${y} Q${x} ${y-240} ${x+180} ${y}`}/><path d={`M${x-120} ${y+30} Q${x} ${y-130} ${x+120} ${y+30}`}/></g>;
