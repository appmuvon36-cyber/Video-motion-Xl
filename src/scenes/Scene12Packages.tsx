import React from "react";
import {useCurrentFrame} from "remotion";
import {Stage,C} from "./shared";

type PackageRowProps={y:number;speed:string;price:string;period:string;f:number;index:number;accent:string};
const PackageRow:React.FC<PackageRowProps>=({y,speed,price,period,f,index,accent})=><g transform={`translate(0 ${y+Math.sin(f/17+index*.8)*2})`}>
 <rect x="18" y="0" width="384" height="104" rx="19" fill="#FFFFFF" stroke={accent} strokeWidth="3"/>
 <text x="38" y="43" fill="#082B68" fontSize="29" fontWeight="950">{speed}</text>
 <path d="M205 18 V86" stroke="#A9C8E5" strokeWidth="3"/>
 <text x="222" y="43" fill="#0647B8" fontSize="29" fontWeight="1000">{price}</text>
 <text x="222" y="77" fill="#274A70" fontSize="21" fontWeight="850">{period}</text>
</g>;

export const Scene12Packages:React.FC=()=>{
 const f=useCurrentFrame();
 // Official price mapping from the supplied XL HOME campaign artwork.
 // FWA: 50/100 Mbps, each price covers 4 months.
 const fwa=[\n  {speed:"50 Mbps",price:"Rp650.000",period:"/ 4 bulan"},\n  {speed:"100 Mbps",price:"Rp790.000",period:"/ 4 bulan"},\n  {speed:"100 Mbps",price:"Rp219.000",period:"/ bulan"}\n ];
 // FTTH: all four speeds are monthly prices. Rp219.000 belongs ONLY to FTTH 100 Mbps.
 const ftth=[
  {speed:"100 Mbps",price:"Rp219.000"},
  {speed:"250 Mbps",price:"Rp229.000"},
  {speed:"300 Mbps",price:"Rp239.000"},
  {speed:"400 Mbps",price:"Rp299.000"}
 ];
 return <Stage>
  <text x="540" y="54" fill={C.white} fontSize="35" fontWeight="950" textAnchor="middle" letterSpacing="2">PILIHAN PAKET XL SATU</text>
  <g transform={`translate(55 ${88+Math.sin(f/20)*2})`}>
   <rect width="455" height="620" rx="34" fill="#EAFBFF" stroke="#42DFFF" strokeWidth="9"/>
   <path d="M34 0 H421 Q455 0 455 34 V105 H0 V34 Q0 0 34 0Z" fill="#0647B8"/>
   <text x="227" y="48" fill="#FFFFFF" fontSize="42" fontWeight="1000" textAnchor="middle">XL SATU FWA</text>
   <text x="227" y="82" fill="#BDF6FF" fontSize="22" fontWeight="900" textAnchor="middle">TANPA KABEL • FIXED WIRELESS</text>
   <g transform="translate(26 122)">{fwa.map((v,i)=><PackageRow key={v.speed+"-"+v.price} y={i*112} speed={v.speed} price={v.price} period={v.period} f={f} index={i} accent="#42DFFF"/>)}</g>
   <rect x="34" y="420" width="387" height="150" rx="24" fill="#D6F5FF"/>
   <text x="227" y="462" fill="#0647B8" fontSize="27" fontWeight="1000" textAnchor="middle">PAKET FWA</text>
   <text x="227" y="500" fill="#274A70" fontSize="22" fontWeight="850" textAnchor="middle">50 Mbps • Rp650.000 / 4 bulan</text>
   <text x="227" y="535" fill="#274A70" fontSize="22" fontWeight="850" textAnchor="middle">100 Mbps • Rp790.000 / 4 bulan</text>
  </g>
  <g transform={`translate(570 ${88+Math.sin(f/20+1)*2})`}>
   <rect width="455" height="620" rx="34" fill="#F3F5FF" stroke="#FFD629" strokeWidth="9"/>
   <path d="M34 0 H421 Q455 0 455 34 V105 H0 V34 Q0 0 34 0Z" fill="#34217F"/>
   <text x="227" y="48" fill="#FFFFFF" fontSize="42" fontWeight="1000" textAnchor="middle">XL SATU FTTH</text>
   <text x="227" y="82" fill="#FFE98A" fontSize="22" fontWeight="900" textAnchor="middle">FIBER OPTIC • FIBER TO THE HOME</text>
   <g transform="translate(26 155)">{ftth.map((v,i)=><PackageRow key={v.speed} y={i*125} speed={v.speed} price={v.price} period="/ bulan" f={f} index={i+3} accent="#C6CFFF"/>)}</g>
   <rect x="34" y="565" width="387" height="35" rx="16" fill="#E4E8FF"/>
   <text x="227" y="590" fill="#34217F" fontSize="21" fontWeight="1000" textAnchor="middle">SELURUH HARGA FTTH PER BULAN</text>
  </g>
  <text x="540" y="750" fill={C.white} fontSize="22" fontWeight="950" textAnchor="middle">FWA DAN FTTH MEMILIKI DAFTAR HARGA TERPISAH</text>
 </Stage>;
};
