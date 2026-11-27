import React from "react";
import {AbsoluteFill, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {SceneData} from "./timeline";

const BLUE="#0647B8", NAVY="#05245C", CYAN="#35E5FF", YELLOW="#FFD629", WHITE="#FFFFFF";
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const HouseArt:React.FC<{x?:number;y?:number;s?:number;turn?:number}> = ({x=0,y=0,s=1,turn=0}) => <g transform={"translate("+x+" "+y+") scale("+s+") rotate("+turn+" 170 180)"}>
 <ellipse cx="170" cy="370" rx="205" ry="28" fill="#00153D" opacity=".35"/>
 <path d="M10 145 L170 20 L330 145 V350 H10Z" fill="#EAFBFF" stroke="#FFFFFF" strokeWidth="13" strokeLinejoin="round"/>
 <path d="M-12 150 L170 0 L352 150" fill="none" stroke={YELLOW} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round"/>
 <rect x="128" y="220" width="84" height="130" rx="8" fill="#FFB84A" stroke={NAVY} strokeWidth="8"/>
 <rect x="38" y="178" width="62" height="62" rx="8" fill="#59DDF5" stroke={NAVY} strokeWidth="7"/>
 <rect x="240" y="178" width="62" height="62" rx="8" fill="#59DDF5" stroke={NAVY} strokeWidth="7"/>
 <circle cx="190" cy="286" r="6" fill={NAVY}/>
 </g>;
const TowerArt:React.FC<{x?:number;y?:number;s?:number}> = ({x=0,y=0,s=1})=><g transform={"translate("+x+" "+y+") scale("+s+")"} stroke="#E9FCFF" strokeWidth="12" fill="none" strokeLinejoin="round">
 <path d="M0 0 L-90 370 M0 0 L90 370 M-90 370 H90 M-60 245 H60 M-40 155 H40 M-20 70 H20 M-90 370 L-150 425 M90 370 L150 425 M-72 290 L72 170 M72 290 L-72 170"/>
 <path d="M-35 5 Q0 -55 35 5 M-65 -28 Q0 -130 65 -28 M-100 -60 Q0 -205 100 -60" stroke={CYAN} strokeWidth="9"/>
 <circle cy="-20" r="12" fill={YELLOW} stroke="none"/>
 </g>;
const Person:React.FC<{x:number;y:number;s?:number;skin?:string;shirt?:string;wave?:number}> = ({x,y,s=1,skin="#FFC58B",shirt="#FFD629",wave=0})=><g transform={"translate("+x+" "+y+") scale("+s+")"}>
 <circle cx="0" cy="-88" r="39" fill={skin} stroke={NAVY} strokeWidth="7"/>
 <path d="M-37 -102 Q-25 -155 25 -132 Q48 -112 35 -85 Q12 -110 -37 -102" fill="#24385C"/>
 <path d="M-45 -40 Q0 -65 45 -40 L60 80 H-60Z" fill={shirt} stroke={NAVY} strokeWidth="8" strokeLinejoin="round"/>
 <path d="M-38 -25 L-85 35 M38 -25 L"+(65+wave)+" "+(-45-wave/2) +" M-28 78 L-45 130 M28 78 L48 130" stroke={skin} strokeWidth="19" strokeLinecap="round"/>
 <path d="M-18 -88 H-8 M14 -88 H24" stroke={NAVY} strokeWidth="6" strokeLinecap="round"/>
 <path d="M-10 -65 Q0 -55 12 -65" stroke="#9B4C43" strokeWidth="5" fill="none" strokeLinecap="round"/>
 </g>;
const CpeArt:React.FC<{x?:number;y?:number;s?:number;tilt?:number}> = ({x=0,y=0,s=1,tilt=0})=><g transform={"translate("+x+" "+y+") scale("+s+") rotate("+tilt+" 100 130)"}>
 <ellipse cx="100" cy="285" rx="125" ry="23" fill="#00143D" opacity=".4"/>
 <path d="M28 52 Q28 20 58 20 H142 Q172 20 172 52 V250 Q172 278 142 278 H58 Q28 278 28 250Z" fill="#F8FDFF" stroke="#B8F4FF" strokeWidth="10"/>
 <path d="M58 20 V-48 M142 20 V-48" stroke="#E8FCFF" strokeWidth="12" strokeLinecap="round"/>
 <path d="M62 108 Q100 65 138 108 M43 83 Q100 18 157 83" fill="none" stroke={BLUE} strokeWidth="10" strokeLinecap="round"/>
 <circle cx="65" cy="225" r="9" fill={CYAN}/><circle cx="100" cy="225" r="9" fill={CYAN}/><circle cx="135" cy="225" r="9" fill={YELLOW}/>
 </g>;
const Phone:React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1})=><g transform={"translate("+x+" "+y+") scale("+s+")"}>
 <rect x="0" y="0" width="88" height="150" rx="16" fill="#EAFBFF" stroke="#FFFFFF" strokeWidth="9"/>
 <rect x="10" y="18" width="68" height="108" rx="7" fill="#62DFF6"/>
 <circle cx="44" cy="138" r="5" fill={BLUE}/>
 </g>;
const Laptop:React.FC<{x:number;y:number;s?:number}> = ({x,y,s=1})=><g transform={"translate("+x+" "+y+") scale("+s+")"}>
 <rect x="10" y="0" width="160" height="105" rx="10" fill="#EAFBFF" stroke="#FFFFFF" strokeWidth="9"/>
 <rect x="22" y="12" width="136" height="80" rx="4" fill="#56D8F2"/>
 <path d="M0 112 H180 L160 130 H20Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="5"/>
 </g>;
const Signal:React.FC<{x:number;y:number;r:number;phase:number}> = ({x,y,r,phase})=><g fill="none" stroke={CYAN} strokeWidth="9" opacity={.25+Math.sin(phase/8)*.2}>
 <path d={"M"+(x-r)+" "+y+" Q"+x+" "+(y-r*1.25)+" "+(x+r)+" "+y}/>
 <path d={"M"+(x-r*.7)+" "+(y+30)+" Q"+x+" "+(y-r*.8)+" "+(x+r*.7)+" "+(y+30)}/>
 </g>;

export const Backdrop:React.FC<{variant?:string}> = ({variant="blue"})=>{
 const f=useCurrentFrame(), drift=Math.sin(f/70)*36;
 return <AbsoluteFill style={{background:"linear-gradient(145deg,#03194B 0%,#0647B8 52%,#0879E8 100%)",overflow:"hidden"}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
   <defs><radialGradient id="orb"><stop stopColor="#35E5FF" stopOpacity=".38"/><stop offset="1" stopColor="#35E5FF" stopOpacity="0"/></radialGradient></defs>
   <circle cx={880+drift} cy="350" r="420" fill="url(#orb)"/><circle cx={120-drift} cy="1450" r="520" fill="url(#orb)" opacity=".45"/>
   {Array.from({length:28}).map((_,i)=><circle key={i} cx={(i*137+f*1.1)%1080} cy={(i*211)%1920} r={2+(i%4)} fill="#FFFFFF" opacity=".3"/>)}
   <path d={"M0 "+(520+drift)+" Q540 "+(260-drift)+" 1080 "+(520+drift)} stroke="#7BEFFF" strokeWidth="2" opacity=".13" fill="none"/>
  </svg>
 </AbsoluteFill>;
};

export const SceneVisual:React.FC<{scene:SceneData;index:number}> = ({scene,index})=>{
 const f=useCurrentFrame(), {fps}=useVideoConfig();
 const intro=spring({frame:f,fps,config:{damping:16,stiffness:110}});
 const titleY=interpolate(intro,[0,1],[90,0]);
 const zoom=1+Math.sin(f/48)*.018;
 const isAd=index>=10;
 return <AbsoluteFill style={{fontFamily:"Inter,Arial,sans-serif"}}>
  <Backdrop/>
  <div style={{position:"absolute",top:70,left:54,right:54,display:"flex",justifyContent:"space-between",alignItems:"center",opacity:interpolate(f,[0,12],[0,1],clamp)}}>
   <div style={{fontSize:21,fontWeight:900,letterSpacing:4,color:"#BDF6FF"}}>{isAd?"XL SATU • XL HOME":"FWA EXPLAINED"}</div>
   <div style={{fontSize:20,fontWeight:800,color:"#FFFFFFAA"}}>{scene.id} / 13</div>
  </div>
  <div style={{position:"absolute",top:165,left:48,right:48,textAlign:"center",transform:"translateY("+titleY+"px)",opacity:interpolate(f,[0,10],[0,1],clamp)}}>
   <div style={{fontSize:21,fontWeight:900,letterSpacing:5,color:YELLOW,marginBottom:18}}>{isAd?"CONNECT YOUR HOME":"HOW IT WORKS"}</div>
   <div style={{fontSize:58,fontWeight:950,lineHeight:1.02,letterSpacing:-2,color:WHITE,textShadow:"0 8px 25px #00143D99"}}>{scene.title.toUpperCase()}</div>
  </div>
  <div style={{position:"absolute",top:400,left:0,right:0,height:1040,transform:"scale("+zoom+")"}}>
   <VisualStage type={scene.visual} index={index}/>
  </div>
  <div style={{position:"absolute",bottom:170,left:45,right:45,display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}>
   {scene.labels.slice(0,3).map((label,i)=><div key={i} style={{fontSize:20,fontWeight:850,color:i===0?NAVY:WHITE,background:i===0?YELLOW:"#FFFFFF1C",border:"1px solid #FFFFFF44",borderRadius:28,padding:"11px 17px",maxWidth:"94%",textAlign:"center",transform:"translateY("+interpolate(f,[i*5,i*5+14],[28,0],clamp)+"px)",opacity:interpolate(f,[i*5,i*5+12],[0,1],clamp)}}>{label}</div>)}
  </div>
  <div style={{position:"absolute",bottom:70,left:54,right:54,height:6,borderRadius:9,background:"#FFFFFF35"}}>
   <div style={{height:6,width:interpolate(f,[0,Math.max(1,scene.seconds*fps)],[0,100],clamp)+"%",background:YELLOW,borderRadius:9}}/>
  </div>
 </AbsoluteFill>;
};

const VisualStage:React.FC<{type:string;index:number}> = ({type,index})=>{
 const f=useCurrentFrame(), pulse=1+Math.sin(f/10)*.035, rise=interpolate(f,[0,24],[100,0],clamp);
 const float=(n:number)=>Math.sin((f+n*13)/12)*18;
 const stage=(children:React.ReactNode)=><svg viewBox="0 0 1080 800" width="100%" height="100%" style={{overflow:"visible"}}>{children}</svg>;
 const glow=(cx:number,cy:number,r:number)=><circle cx={cx} cy={cy} r={r} fill="none" stroke={CYAN} strokeWidth="4" opacity=".35"/>;
 if(type==="hook") return stage(<>
  <circle cx="540" cy="380" r="310" fill="#FFFFFF0B"/>{glow(540,390,280)}{glow(540,390,220)}
  <g transform={"translate(0 "+rise+")"}><HouseArt x={350} y={210} s={1.0}/><Person x={245} y={560} s={.9} shirt="#FFD629"/><Person x={820} y={560} s={.9} shirt="#F57A9B" wave={25}/></g>
  <path d="M100 260 Q250 100 410 260" stroke={CYAN} strokeWidth="12" strokeDasharray="20 16" fill="none"/>
  <path d="M100 260 Q250 420 410 260" stroke={CYAN} strokeWidth="5" fill="none" opacity=".35"/>
  <g transform={"translate("+((f*8)%1000-100)+" 0)"}><circle cx="150" cy="260" r="15" fill={YELLOW}/><circle cx="190" cy="260" r="7" fill={WHITE}/></g>
  <text x="540" y="745" fill={WHITE} fontSize="30" fontWeight="900" textAnchor="middle">INTERNET HOME • WIRELESS ACCESS</text>
 </>);
 if(type==="definition") return stage(<>
  <circle cx="540" cy="390" r="290" fill="#FFFFFF0A"/><TowerArt x={220} y={230} s={.72}/><HouseArt x={640} y={320} s={.82}/>
  <Signal x={340} y={260} r={170} phase={f}/><path d="M330 300 Q520 80 720 350" fill="none" stroke={CYAN} strokeWidth="10" strokeDasharray="18 20" strokeDashoffset={-f*3}/>
  <g transform={"translate(0 "+float(1)+")"}><rect x="390" y="470" width="270" height="100" rx="26" fill="#FFFFFFE8"/><text x="525" y="510" textAnchor="middle" fontSize="30" fontWeight="900" fill={BLUE}>FIXED</text><text x="525" y="548" textAnchor="middle" fontSize="30" fontWeight="900" fill={BLUE}>WIRELESS</text></g>
 </>);
 if(type==="operator") return stage(<>
  <TowerArt x={260} y={260} s={.82}/><circle cx="770" cy="250" r="125" fill="#FFFFFF18" stroke="#FFFFFF66" strokeWidth="6"/>
  <path d="M690 270 Q740 170 800 260 Q870 180 900 270 Q920 340 840 350 H710 Q650 330 690 270" fill="#E9FCFF" stroke="#FFFFFF" strokeWidth="8"/>
  <path d="M350 280 C480 100 590 100 700 270" fill="none" stroke={CYAN} strokeWidth="12" strokeDasharray="16 15" strokeDashoffset={-f*3}/>
  {[0,1,2,3,4].map(i=><g key={i} transform={"translate("+(390+i*55)+" "+(250+Math.sin(f/8+i)*38)+")"}><rect x="-17" y="-17" width="34" height="34" rx="8" fill={YELLOW} stroke={WHITE} strokeWidth="4"/></g>)}
  <g transform={"translate(0 "+float(2)+")"}><rect x="390" y="480" width="300" height="90" rx="24" fill="#FFFFFFE8"/><text x="540" y="538" textAnchor="middle" fontSize="34" fontWeight="900" fill={BLUE}>DATA NETWORK</text></g>
 </>);
 if(type==="radio") return stage(<>
  <TowerArt x={220} y={260} s={.7}/><HouseArt x={690} y={310} s={.78}/>
  {[0,1,2].map(i=><path key={i} d={"M300 "+(270-i*35)+" Q520 "+(50-i*20)+" 740 "+(270-i*35)} fill="none" stroke={CYAN} strokeWidth={7} opacity={.65-i*.12} strokeDasharray="16 14" strokeDashoffset={-f*2-i*20}/>)}
  <circle cx={530+Math.sin(f/7)*18} cy={190+Math.cos(f/8)*24} r="19" fill={YELLOW}/>
  <g transform={"translate(0 "+float(3)+")"}><rect x="390" y="575" width="300" height="70" rx="22" fill="#FFFFFFE8"/><text x="540" y="620" textAnchor="middle" fontSize="28" fontWeight="900" fill={BLUE}>RADIO LINK</text></g>
 </>);
 if(type==="cpe") return stage(<>
  <ellipse cx="540" cy="660" rx="230" ry="42" fill="#00143D" opacity=".3"/>
  <g transform={"translate(0 "+float(1)+") scale("+pulse+")"}><CpeArt x={420} y={190} s={1.2} tilt={Math.sin(f/25)*4}/></g>
  {[0,1,2,3].map(i=><circle key={i} cx="540" cy="390" r={170+i*65+(f%25)*1.8} fill="none" stroke={CYAN} strokeWidth="5" opacity={.4-i*.07}/>)}
  <g transform={"translate(0 "+float(4)+")"}><rect x="370" y="665" width="340" height="68" rx="24" fill="#FFFFFFE8"/><text x="540" y="710" fontSize="30" textAnchor="middle" fontWeight="900" fill={BLUE}>CUSTOMER PREMISES EQUIPMENT</text></g>
 </>);
 if(type==="devices") return stage(<>
  <CpeArt x={455} y={120} s={.55}/><path d="M540 370 L180 540 M540 370 L425 540 M540 370 L690 540 M540 370 L900 540" stroke={CYAN} strokeWidth="8" strokeDasharray="15 14" strokeDashoffset={-f*2} fill="none"/>
  <g transform={"translate(0 "+float(0)+")"}><Phone x={130} y={510} s={1.05}/></g>
  <g transform={"translate(0 "+float(1)+")"}><Laptop x={335} y={535} s={.95}/></g>
  <g transform={"translate(0 "+float(2)+")"}><rect x="645" y="525" width="185" height="125" rx="14" fill="#09234F" stroke={WHITE} strokeWidth="9"/><rect x="660" y="540" width="155" height="92" fill="#5ADCF5"/><path d="M700 650 L690 680 H790 L780 650" fill={WHITE}/></g>
  <g transform={"translate(0 "+float(3)+")"}><Phone x={880} y={520} s={.9}/></g>
  <text x="540" y="760" textAnchor="middle" fill={WHITE} fontSize="30" fontWeight="900">ONE HOME • MANY DEVICES</text>
 </>);
 if(type==="benefits") return stage(<>
  <HouseArt x={370} y={300} s={.82}/>
  <g transform={"translate(0 "+float(1)+")"}><circle cx="210" cy="300" r="85" fill="#FFFFFF18" stroke={CYAN} strokeWidth="8"/><path d="M160 300 H260 M210 250 V350" stroke={YELLOW} strokeWidth="12" strokeLinecap="round"/></g>
  <g transform={"translate(0 "+float(2)+")"}><circle cx="850" cy="320" r="85" fill="#FFFFFF18" stroke={CYAN} strokeWidth="8"/><path d="M805 320 Q850 260 895 320 M825 345 H875" stroke={YELLOW} strokeWidth="10" fill="none"/></g>
  <path d="M140 600 Q540 730 940 600" fill="none" stroke={CYAN} strokeWidth="8" strokeDasharray="14 18" strokeDashoffset={-f*2}/>
  <text x="540" y="735" fill={WHITE} textAnchor="middle" fontSize="30" fontWeight="900">NO FIBER CABLE TO THE HOUSE</text>
 </>);
 if(type==="quality") return stage(<>
  <HouseArt x={390} y={320} s={.72}/>
  {["COVERAGE","SIGNAL","OBSTACLES","CAPACITY"].map((label,i)=>{
   const a=(-Math.PI/2)+(i*Math.PI/2), x=540+Math.cos(a)*360, y=370+Math.sin(a)*270;
   return <g key={label} transform={"translate("+x+" "+y+")"}>
    <circle r="75" fill="#FFFFFF18" stroke={i===1?YELLOW:CYAN} strokeWidth="8"/>
    <path d={"M-25 8 L-25 -18 Q0 -48 25 -18 V8"} stroke={WHITE} strokeWidth="9" fill="none" strokeLinecap="round"/>
    <text y="112" textAnchor="middle" fill={WHITE} fontSize="23" fontWeight="900">{label}</text>
    <circle r={8+Math.abs(Math.sin(f/9+i))*15} fill={YELLOW} opacity=".8"/>
   </g>;
  })}
  <path d="M540 70 V140 M900 370 H980 M540 650 V720 M180 370 H100" stroke={CYAN} strokeWidth="5" strokeDasharray="10 12" opacity=".7"/>
 </>);
 if(type==="compare") return stage(<>
  <rect x="35" y="70" width="480" height="650" rx="40" fill="#FFFFFF14" stroke="#FFFFFF66" strokeWidth="5"/>
  <rect x="565" y="70" width="480" height="650" rx="40" fill="#FFFFFF14" stroke="#FFFFFF66" strokeWidth="5"/>
  <text x="275" y="140" fill={YELLOW} fontSize="50" fontWeight="950" textAnchor="middle">FWA</text>
  <text x="805" y="140" fill={YELLOW} fontSize="50" fontWeight="950" textAnchor="middle">FTTH</text>
  <TowerArt x={180} y={260} s={.45}/><HouseArt x={270} y={400} s={.48}/>
  <path d="M220 300 Q280 180 340 370" stroke={CYAN} strokeWidth="10" strokeDasharray="12 12" fill="none" strokeDashoffset={-f*3}/>
  <HouseArt x={650} y={400} s={.48}/>
  <path d="M620 610 Q780 680 960 610" fill="none" stroke={YELLOW} strokeWidth="18" strokeLinecap="round"/>
  <text x="275" y="680" fill={WHITE} fontSize="27" fontWeight="850" textAnchor="middle">RADIO SIGNAL</text>
  <text x="805" y="680" fill={WHITE} fontSize="27" fontWeight="850" textAnchor="middle">FIBER CABLE</text>
 </>);
 if(type==="bridge") return stage(<>
  <circle cx="540" cy="380" r="300" fill="#FFFFFF0A" stroke={CYAN} strokeWidth="5" opacity=".6"/>
  <g transform={"translate(0 "+float(1)+")"}><HouseArt x={360} y={190} s={.95}/></g>
  <path d="M180 580 Q540 730 900 580" stroke={YELLOW} strokeWidth="9" fill="none" strokeDasharray="16 14" strokeDashoffset={-f*2}/>
  <image href={staticFile("assets/xlhome_logo.webp")} x="360" y="565" width="360" height="100" preserveAspectRatio="xMidYMid meet"/>
 </>);
 if(type==="promo") return stage(<>
  <circle cx="540" cy="360" r={220+Math.sin(f/7)*14} fill="#FFD629" opacity=".16"/>
  {Array.from({length:16}).map((_,i)=><path key={i} d={"M540 360 L"+(540+Math.cos(i*Math.PI/8)*360)+" "+(360+Math.sin(i*Math.PI/8)*360)} stroke={YELLOW} strokeWidth="7" opacity=".35"/>)}
  <g transform={"translate(0 "+float(1)+") scale("+pulse+")"}><text x="540" y="420" textAnchor="middle" fill={YELLOW} fontSize="210" fontWeight="1000" stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">Rp0</text></g>
  <HouseArt x={390} y={475} s={.5}/>
  <text x="540" y="760" textAnchor="middle" fill={WHITE} fontSize="29" fontWeight="950">SPECIAL XL SATU OFFER</text>
 </>);
 if(type==="packages") return stage(<>
  {[0,1].map(i=><g key={i} transform={"translate("+(95+i*535)+" "+(125+Math.sin(f/12+i)*16)+")"}>
   <rect width="420" height="560" rx="34" fill="#F7FCFF" stroke={i===0?CYAN:YELLOW} strokeWidth="10"/>
   <rect x="0" y="0" width="420" height="110" rx="30" fill={i===0?BLUE:NAVY}/>
   <text x="210" y="72" fill={WHITE} textAnchor="middle" fontSize="48" fontWeight="950">{i===0?"FWA":"FTTH"}</text>
   {(i===0?["50 Mbps","Rp650.000 / 4 bulan","100 Mbps","Rp790.000 / 4 bulan","100 Mbps","Rp219.000 / bulan"]:["250 Mbps","Rp229.000 / bulan","300 Mbps","Rp239.000 / bulan","400 Mbps","Rp299.000 / bulan"]).map((v,j)=><text key={j} x="210" y={180+j*58} fill={j%2?BLUE:NAVY} textAnchor="middle" fontSize={j%2?24:34} fontWeight={j%2?700:950}>{v}</text>)}
   <circle cx="210" cy="510" r="18" fill={i===0?CYAN:YELLOW}/>
  </g>)}
 </>);
 if(type==="cta") return stage(<>
  <circle cx="540" cy="370" r="310" fill="#FFFFFF0A" stroke={CYAN} strokeWidth="5" opacity=".5"/>
  <g transform={"translate(0 "+float(1)+")"}><Person x={260} y={550} s={1.35} shirt="#FFD629" wave={85}/></g>
  <HouseArt x={600} y={330} s={.72}/>
  <path d="M340 400 Q470 260 620 390" fill="none" stroke={YELLOW} strokeWidth="9" strokeDasharray="16 13" strokeDashoffset={-f*3}/>
  <g transform={"translate(0 "+float(2)+")"}><rect x="370" y="620" width="340" height="90" rx="32" fill={YELLOW}/><text x="540" y="678" textAnchor="middle" fontSize="33" fontWeight="1000" fill={NAVY}>LET'S GET CONNECTED!</text></g>
  <image href={staticFile("assets/xlhome_logo.webp")} x="390" y="20" width="300" height="110" preserveAspectRatio="xMidYMid meet"/>
 </>);
 return stage(<HouseArt x={380} y={250}/>);
};