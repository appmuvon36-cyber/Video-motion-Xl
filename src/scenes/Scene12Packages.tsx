import React from "react";
import {useCurrentFrame} from "remotion";
import {Stage,C} from "./shared";

const FwaCard:React.FC<{y:number;speed:string;price:string;f:number;index:number}>=({y,speed,price,f,index})=><g transform={`translate(0 ${y+Math.sin(f/14+index)*3})`}>
 <rect x="24" y="0" width="382" height="142" rx="22" fill="#FFFFFF" stroke="#A7EFFF" strokeWidth="4"/>
 <rect x="24" y="0" width="382" height="48" rx="20" fill="#E6F9FF"/>
 <text x="215" y="34" fill={C.navy} fontSize="31" fontWeight="950" textAnchor="middle">{speed}</text>
 <text x="215" y="91" fill="#0647B8" fontSize="38" fontWeight="1000" textAnchor="middle">{price}</text>
 <text x="215" y="122" fill="#274A70" fontSize="23" fontWeight="800" textAnchor="middle">untuk 4 bulan</text>
</g>;

const FtthRow:React.FC<{y:number;speed:string;price:string;f:number;index:number}>=({y,speed,price,f,index})=><g transform={`translate(0 ${y+Math.sin(f/16+index)*2})`}>
 <rect x="24" y="0" width="382" height="91" rx="18" fill="#FFFFFF" stroke="#D8E6FF" strokeWidth="3"/>
 <text x="48" y="37" fill={C.navy} fontSize="28" fontWeight="950">{speed}</text>
 <text x="48" y="72" fill="#0647B8" fontSize="30" fontWeight="1000">{price}</text>
 <text x="350" y="72" fill="#274A70" fontSize="20" fontWeight="800" textAnchor="end">/ bulan</text>
</g>;

export const Scene12Packages:React.FC=()=>{
 const f=useCurrentFrame();
 const fwa=[["50 Mbps","Rp650.000"],["100 Mbps","Rp790.000"]];
 const ftth=[["100 Mbps","Rp219.000"],["250 Mbps","Rp229.000"],["300 Mbps","Rp239.000"],["400 Mbps","Rp299.000"]];
 return <Stage>
  <text x="540" y="56" fill={C.white} fontSize="35" fontWeight="950" textAnchor="middle" letterSpacing="2">PILIHAN PAKET XL SATU</text>
  <g transform={`translate(55 ${92+Math.sin(f/18)*3})`}>
   <rect x="0" y="0" width="455" height="610" rx="34" fill="#EAFBFF" stroke="#42DFFF" strokeWidth="9"/>
   <path d="M34 0 H421 Q455 0 455 34 V104 H0 V34 Q0 0 34 0Z" fill="#0647B8"/>
   <text x="227" y="48" fill="#FFFFFF" fontSize="42" fontWeight="1000" textAnchor="middle">XL SATU FWA</text>
   <text x="227" y="83" fill="#BDF6FF" fontSize="22" fontWeight="850" textAnchor="middle">FIXED WIRELESS ACCESS</text>
   <g transform="translate(24 128)"><FwaCard y={0} speed={fwa[0][0]} price={fwa[0][1]} f={f} index={0}/><FwaCard y={166} speed={fwa[1][0]} price={fwa[1][1]} f={f} index={1}/></g>
   <rect x="36" y="490" width="383" height="82" rx="22" fill="#D6F5FF"/>
   <text x="227" y="525" fill="#0647B8" fontSize="24" fontWeight="950" textAnchor="middle">HARGA PAKET FWA</text>
   <text x="227" y="554" fill="#274A70" fontSize="20" fontWeight="800" textAnchor="middle">Harga berlaku untuk 4 bulan</text>
  </g>
  <g transform={`translate(570 ${92+Math.sin(f/18+1)*3})`}>
   <rect x="0" y="0" width="455" height="610" rx="34" fill="#F3F5FF" stroke="#FFD629" strokeWidth="9"/>
   <path d="M34 0 H421 Q455 0 455 34 V104 H0 V34 Q0 0 34 0Z" fill="#34217F"/>
   <text x="227" y="48" fill="#FFFFFF" fontSize="42" fontWeight="1000" textAnchor="middle">XL SATU FTTH</text>
   <text x="227" y="83" fill="#FFE98A" fontSize="22" fontWeight="850" textAnchor="middle">FIBER TO THE HOME</text>
   <g transform="translate(24 118)">{ftth.map((v,i)=><FtthRow key={v[0]} y={i*104} speed={v[0]} price={v[1]} f={f} index={i}/>)}</g>
   <rect x="36" y="548" width="383" height="40" rx="18" fill="#E4E8FF"/>
   <text x="227" y="575" fill="#34217F" fontSize="21" fontWeight="950" textAnchor="middle">HARGA PAKET FTTH / BULAN</text>
  </g>
  <text x="540" y="750" fill={C.white} fontSize="22" fontWeight="900" textAnchor="middle">PAKET DAN HARGA DITAMPILKAN TERPISAH BERDASARKAN JENIS JARINGAN</text>
 </Stage>;
};
