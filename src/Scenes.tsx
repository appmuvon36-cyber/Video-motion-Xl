import React from "react";
import {AbsoluteFill,Img,interpolate,spring,staticFile,useCurrentFrame,useVideoConfig} from "remotion";
import type {SceneData} from "./timeline";
import {Scene01Hook,Scene02Definition,Scene03Operator,Scene04Radio,Scene05Cpe,Scene06Devices,Scene07Benefits,Scene08Quality,Scene09Compare,Scene10Bridge,Scene11Promo,Scene12Packages,Scene13Cta} from "./scenes";

const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const artwork:Record<SceneData["visual"],React.FC>={
 hook:Scene01Hook,definition:Scene02Definition,operator:Scene03Operator,radio:Scene04Radio,
 cpe:Scene05Cpe,devices:Scene06Devices,benefits:Scene07Benefits,quality:Scene08Quality,
 compare:Scene09Compare,bridge:Scene10Bridge,promo:Scene11Promo,packages:Scene12Packages,cta:Scene13Cta
};

const copy:Record<SceneData["visual"],string>={
 hook:"Internet di rumah mau yang cepat, stabil, dan praktis?",
 definition:"FWA (Fixed Wireless Access) menghadirkan internet ke rumah melalui jaringan radio nirkabel.",
 operator:"Data internet dibawa melalui jaringan operator hingga mencapai base station atau BTS.",
 radio:"BTS memancarkan sinyal radio. CPE di rumah menangkap sinyal tersebut sebagai penghubung internet.",
 cpe:"CPE menerima koneksi radio dari operator, lalu menyediakan Wi-Fi atau meneruskan koneksi ke router.",
 devices:"Gunakan koneksi Wi-Fi atau LAN untuk bekerja, belajar online, streaming, dan video call.",
 benefits:"Tanpa penarikan kabel fiber sampai ke rumah. Alternatif praktis di area yang terjangkau jaringan FWA.",
 quality:"Kualitas FWA dipengaruhi cakupan, jarak dan kondisi sinyal, hambatan lingkungan, serta kapasitas jaringan.",
 compare:"FWA menggunakan sinyal radio. FTTH menggunakan kabel fiber optik hingga ke rumah. Pilih sesuai coverage dan kebutuhan.",
 bridge:"XL SATU menghadirkan pilihan konektivitas rumah melalui FWA maupun Fiber Optic sesuai ketersediaan jaringan.",
 promo:"Nikmati internet rumah XL SATU dengan biaya awal Rp0! Gratis biaya pemasangan dan gratis bulan pertama*.",
 packages:"Pilih paket XL SATU FWA atau FTTH sesuai kebutuhan dan ketersediaan jaringan di lokasi Anda.",
 cta:"Cek jaringan dan daftar sekarang melalui xlhomewifi.web.id atau WhatsApp 0878-1871-4683."
};

const Backdrop:React.FC<{index:number;frame:number}>=({index,frame})=>{
 const drift=Math.sin(frame/48)*36;
 const palettes=[
  ["#BDEEFF","#36A9F5","#8BE0A4","#159B68"],["#D6F5FF","#45B9F5","#B5ECA0","#32AD72"],
  ["#152F79","#087ED7","#5279C9","#123C85"],["#C8F5FF","#12A8EF","#8DE1B0","#229B69"],
  ["#D8F5FF","#69BCEB","#F7D6A0","#D58B50"],["#DDF6FF","#5CC6F5","#B2E8B5","#238D68"],
  ["#BFF0FF","#39A7E8","#A9ECA3","#168A5B"],["#D8F6FF","#279DEB","#9DE8D0","#168B76"],
  ["#BDEFFF","#5B9BEE","#A8E8B8","#278C72"],["#C6F1FF","#0879E8","#8EE5BD","#07885C"],
  ["#FFF3B5","#0B79E8","#FFD629","#0752B8"],["#D5F5FF","#1686E5","#D9E9FF","#4269C7"],
  ["#FFD9A4","#238FE5","#A3E6A4","#14865C"]
 ][index]||["#BDEEFF","#36A9F5","#8BE0A4","#159B68"];
 const city=index===2||index===9,interior=index===4||index===5,split=index===8,promo=index===10;
 return <AbsoluteFill style={{background:`linear-gradient(180deg,${palettes[0]} 0%,${palettes[1]} 58%,${palettes[3]} 100%)`,overflow:"hidden"}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
   <defs><radialGradient id="sunGlow"><stop stopColor="#FFF9C9" stopOpacity=".8"/><stop offset="1" stopColor="#FFF9C9" stopOpacity="0"/></radialGradient></defs>
   <circle cx={promo?540:850} cy={250+Math.sin(frame/30)*18} r={promo?380:300} fill="url(#sunGlow)"/>
   <g fill="#FFFFFF" opacity=".7">
    <g transform={`translate(${140+drift} 260)`}><ellipse cx="0" cy="30" rx="105" ry="34"/><circle cx="-55" cy="5" r="42"/><circle cx="0" cy="-10" r="54"/><circle cx="55" cy="7" r="39"/></g>
    <g transform={`translate(${830-drift*.7} 490) scale(.8)`}><ellipse cx="0" cy="30" rx="105" ry="34"/><circle cx="-55" cy="5" r="42"/><circle cx="0" cy="-10" r="54"/><circle cx="55" cy="7" r="39"/></g>
   </g>
   {city?<g fill="#163E83" opacity=".55">{Array.from({length:12}).map((_,i)=><g key={i}><rect x={i*95} y={900+(i%4)*75} width="72" height={440-(i%4)*65} rx="8"/>{[0,1,2].map(j=><path key={j} d={`M${i*95+18} ${950+(i%4)*75+j*55} h14`} stroke="#FFE98B" strokeWidth="9"/>)}</g>)}</g>:null}
   {interior?<g><path d="M0 1120 H1080 V1920 H0Z" fill="#DDAA76" opacity=".28"/><rect x="90" y="660" width="210" height="420" rx="20" fill="#FFF9D8" opacity=".35"/><rect x="790" y="620" width="210" height="470" rx="20" fill="#FFF9D8" opacity=".35"/></g>:null}
   {split?<><path d="M0 0 H540 V1920 H0Z" fill="#00B8EF" opacity=".14"/><path d="M540 0 H1080 V1920 H540Z" fill="#A44CFF" opacity=".16"/><path d="M540 0 V1920" stroke="#FFFFFF" strokeWidth="9" strokeDasharray="20 18" opacity=".6"/></>:null}
   {promo?<g stroke="#FFE56B" strokeWidth="10" opacity=".38">{Array.from({length:20}).map((_,i)=><path key={i} d={`M540 980 L${540+Math.cos(i*Math.PI/10)*700} ${980+Math.sin(i*Math.PI/10)*700}`}/>)}</g>:null}
   <path d="M0 1450 Q180 1330 370 1440 T760 1415 T1080 1380 V1920 H0Z" fill={palettes[2]} opacity=".9"/>
   <path d="M0 1640 Q210 1530 430 1640 T850 1590 T1080 1630 V1920 H0Z" fill={palettes[3]} opacity=".82"/>
   {!interior&&!city&&!promo&&Array.from({length:18}).map((_,i)=><g key={i} transform={`translate(${(i*137)%1080} ${1510+(i%4)*75})`}><circle cy="-24" r={24+(i%3)*7} fill={i%2?"#39C979":"#64DFA0"}/><path d="M0 0 V64" stroke="#98623F" strokeWidth="10"/></g>)}
   {Array.from({length:9}).map((_,i)=><circle key={i} cx={(i*127+frame*2)%1080} cy={780+(i%4)*120} r={4+(i%3)*2} fill="#FFFFFF" opacity=".45"/>)}
   <path d="M22 20 Q22 12 40 12 H1040 Q1058 12 1058 30 V1890 Q1058 1908 1040 1908 H40 Q22 1908 22 1890Z" fill="none" stroke="#FFFFFF" strokeWidth="12" opacity=".88"/>
  </svg>
 </AbsoluteFill>;
};

const splitCaption=(text:string):string[]=>{
 const sentences=text.match(/[^.!?]+[.!?]?/g)?.map(s=>s.trim()).filter(Boolean)||[text];
 const chunks:string[]=[];let current="";
 for(const sentence of sentences){
  if((current+" "+sentence).trim().length>76&&current){chunks.push(current);current=sentence;}
  else current=(current+" "+sentence).trim();
 }
 if(current)chunks.push(current);
 return chunks;
};

const VoiceCaption:React.FC<{text:string;frame:number;duration:number;fps:number}>=({text,frame,duration,fps})=>{
 const chunks=splitCaption(text);
 const weights=chunks.map(t=>Math.max(1,t.length));
 const total=weights.reduce((a,b)=>a+b,0);
 let acc=0;
 const segments=chunks.map((caption,i)=>{const from=acc/total*duration;acc+=weights[i];return {caption,from,to:acc/total*duration};});
 const active=segments.find(s=>frame>=s.from*fps&&frame<s.to*fps);
 if(!active)return null;
 const local=frame-active.from*fps,span=(active.to-active.from)*fps;
 const opacity=Math.min(1,local/5,(span-local)/5);
 return <div style={{position:"absolute",left:68,right:68,bottom:172,display:"flex",justifyContent:"center",opacity:Math.max(0,opacity),transform:"translateY("+(local<6?interpolate(local,[0,6],[12,0],clamp):0)+"px)"}}>
  <div style={{maxWidth:920,padding:"16px 28px",borderRadius:30,background:"rgba(255,255,255,.96)",border:"4px solid #FFFFFF",boxShadow:"0 9px 24px rgba(0,39,100,.26)",color:"#05245C",fontFamily:"Arial Rounded MT Bold,Trebuchet MS,Arial,sans-serif",fontSize:30,fontWeight:950,fontStyle:"italic",lineHeight:1.2,textAlign:"center"}}>{active.caption}</div>
 </div>;
};

export const SceneVisual:React.FC<{scene:SceneData;index:number}>=({scene,index})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const durationFrames=Math.ceil(scene.seconds*fps);
 const Art=artwork[scene.visual];
 const intro=Math.min(1,f/16);
 const outro=Math.min(1,Math.max(0,(durationFrames-f)/16));
 const transitionOpacity=Math.min(intro,outro);
 const progress=f/Math.max(1,durationFrames);
 const zoom=1+0.065*Math.sin(Math.PI*progress)+0.012*Math.sin(f/19);
 const panX=Math.sin(progress*Math.PI*2+index*.6)*22;
 const panY=Math.cos(progress*Math.PI*2+index*.4)*16;
 const isAd=index>=10;
 return <AbsoluteFill style={{fontFamily:"Arial Rounded MT Bold,Trebuchet MS,Arial,sans-serif",overflow:"hidden"}}>
  <Backdrop/>
  <div style={{position:"absolute",inset:0,opacity:transitionOpacity,transform:"scale("+zoom+") translate("+panX+"px,"+panY+"px)",transformOrigin:"50% 50%"}}>
   <div style={{position:"absolute",top:390,left:0,right:0,height:1120}}>
    <Art/>
   </div>
  </div>
  <div style={{position:"absolute",top:28,left:0,right:0,display:"flex",justifyContent:"center",opacity:.98}}><Img src={staticFile("assets/xlhome_logo.webp")} style={{width:220,height:78,objectFit:"contain",filter:"drop-shadow(0 3px 5px rgba(0,25,80,.28))"}}/></div>\n  <VoiceCaption text={scene.vo} frame={f} duration={scene.seconds} fps={fps}/>
  {isAd&&<div style={{position:"absolute",top:1810,left:0,right:0,textAlign:"center",fontSize:16,fontWeight:800,color:"#FFFFFF",textShadow:"0 2px 4px #05245C"}}>*Syarat dan ketentuan berlaku</div>}
  <div style={{position:"absolute",bottom:54,left:60,right:60,height:7,borderRadius:12,background:"#FFFFFF70",overflow:"hidden"}}>
   <div style={{height:"100%",width:Math.min(100,progress*100)+"%",background:"#FFD629",borderRadius:12}}/>
  </div>
 </AbsoluteFill>;
};
