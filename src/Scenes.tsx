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

const Backdrop:React.FC=()=>{
 const f=useCurrentFrame(),drift=Math.sin(f/75)*28;
 return <AbsoluteFill style={{background:"linear-gradient(180deg,#BDEEFF 0%,#66C8FA 24%,#0879E8 66%,#0647B8 100%)",overflow:"hidden"}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
   <defs><linearGradient id="skyhill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#72D9A4"/><stop offset="1" stopColor="#159B68"/></linearGradient><radialGradient id="sun"><stop stopColor="#FFF9C9" stopOpacity=".9"/><stop offset="1" stopColor="#FFF9C9" stopOpacity="0"/></radialGradient></defs>
   <circle cx="880" cy="310" r="260" fill="url(#sun)"/>
   <g fill="#FFFFFF" opacity=".76">
    <g transform={`translate(${130+drift} 240)`}><ellipse cx="0" cy="28" rx="105" ry="34"/><circle cx="-55" cy="5" r="42"/><circle cx="0" cy="-10" r="54"/><circle cx="55" cy="7" r="39"/></g>
    <g transform={`translate(${820-drift} 520) scale(.78)`}><ellipse cx="0" cy="28" rx="105" ry="34"/><circle cx="-55" cy="5" r="42"/><circle cx="0" cy="-10" r="54"/><circle cx="55" cy="7" r="39"/></g>
   </g>
   <path d="M0 1530 Q180 1420 370 1515 T760 1490 T1080 1460 V1920 H0Z" fill="url(#skyhill)" opacity=".85"/>
   <path d="M0 1650 Q210 1540 430 1650 T850 1600 T1080 1640 V1920 H0Z" fill="#138B60" opacity=".7"/>
   {Array.from({length:18}).map((_,i)=><g key={i} transform={`translate(${(i*137)%1080} ${1510+(i%4)*75})`}><circle cy="-24" r={24+(i%3)*7} fill={i%2?"#39C979":"#64DFA0"}/><path d="M0 0 V64" stroke="#98623F" strokeWidth="10"/></g>)}
   <path d="M22 20 Q22 12 40 12 H1040 Q1058 12 1058 30 V1890 Q1058 1908 1040 1908 H40 Q22 1908 22 1890Z" fill="none" stroke="#FFFFFF" strokeWidth="12" opacity=".9"/>
  </svg>
 </AbsoluteFill>;
};

export const SceneVisual:React.FC<{scene:SceneData;index:number}>=({scene,index})=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const enter=spring({frame:f,fps,config:{damping:17,stiffness:105}});
 const rise=interpolate(enter,[0,1],[55,0]);
 const Art=artwork[scene.visual];
 const isAd=index>=10;
 const chips=scene.labels.slice(0,index===11?4:3);
 return <AbsoluteFill style={{fontFamily:"Inter,Arial,sans-serif",color:"#05245C"}}>
  <Backdrop/>
  <div style={{position:"absolute",top:48,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",opacity:interpolate(f,[0,12],[0,1],clamp)}}>
   <Img src={staticFile("assets/xlhome_logo.webp")} style={{width:300,height:112,objectFit:"contain"}}/>
  </div>
  <div style={{position:"absolute",top:170,left:48,right:48,display:"flex",alignItems:"center",justifyContent:"center",transform:`translateY(${rise}px)`,opacity:interpolate(f,[0,10],[0,1],clamp)}}>
   <div style={{position:"absolute",left:0,top:-5,borderRadius:24,padding:"12px 20px",background:"#05245C",color:"#FFFFFF",fontSize:24,fontWeight:950,boxShadow:"0 7px 0 #03184655"}}>SCENE {scene.id}</div>
   <div style={{width:"100%",marginLeft:118,borderRadius:28,padding:"18px 24px",background:"linear-gradient(110deg,#0647B8,#0879E8)",border:"4px solid #FFFFFF",boxShadow:"0 12px 0 #05245C35",textAlign:"center",color:"#FFFFFF",fontSize:42,fontWeight:950,lineHeight:1.08,textShadow:"0 3px 3px #05245C55"}}>{scene.title}</div>
  </div>
  <div style={{position:"absolute",top:330,left:65,right:65,opacity:interpolate(f,[4,18],[0,1],clamp),transform:`translateY(${interpolate(enter,[0,1],[24,0])}px)`}}>
   <div style={{background:"rgba(255,255,255,.94)",border:"4px solid #FFFFFF",borderRadius:28,padding:"22px 30px",boxShadow:"0 10px 24px #05245C30",textAlign:"center",fontSize:30,fontWeight:800,lineHeight:1.24,color:"#082B68"}}>{copy[scene.visual]}</div>
  </div>
  <div style={{position:"absolute",top:600,left:0,right:0,height:1000,transform:`scale(${1+Math.sin(f/48)*.012})`}}>
   <Art/>
  </div>
  <div style={{position:"absolute",left:52,right:52,bottom:145,display:"flex",justifyContent:"center",alignItems:"center",gap:12,flexWrap:"wrap"}}>
   {chips.map((label,i)=><div key={i} style={{maxWidth:"100%",padding:"12px 19px",borderRadius:30,background:i===0?"#FFD629":"rgba(255,255,255,.94)",border:"3px solid #FFFFFF",color:"#05245C",fontSize:21,fontWeight:900,textAlign:"center",boxShadow:"0 5px 0 #05245C22",opacity:interpolate(f,[i*5,i*5+12],[0,1],clamp),transform:`translateY(${interpolate(f,[i*5,i*5+15],[22,0],clamp)}px)`}}>{label}</div>)}
  </div>
  <div style={{position:"absolute",bottom:54,left:60,right:60,height:8,borderRadius:12,background:"#FFFFFF88",overflow:"hidden"}}>
   <div style={{height:"100%",width:interpolate(f,[0,Math.max(1,scene.seconds*fps)],[0,100],clamp)+"%",background:"#FFD629",borderRadius:12}}/>
  </div>
  {isAd&&<div style={{position:"absolute",top:1840,right:72,fontSize:17,fontWeight:800,color:"#FFFFFF",textShadow:"0 2px 4px #05245C"}}>*Syarat dan ketentuan berlaku</div>}
 </AbsoluteFill>;
};
