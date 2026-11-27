import React from "react";
import {AbsoluteFill,Audio,Sequence,staticFile} from "remotion";
import {scenes,starts,sceneFrames} from "./timeline";
import {SceneVisual} from "./Scenes";

export const XLHomeFWA:React.FC=()=> <AbsoluteFill style={{background:"#0647B8"}}>
 {scenes.map((scene,i)=><Sequence key={scene.id} from={starts[i]} durationInFrames={sceneFrames[i]}>
  <SceneVisual scene={scene} index={i}/>
  {i < 13 ? <Audio src={staticFile(`audio/voiceover/${String(i+1).padStart(2,"0")}-${[
    "opening","pengertian-fwa","jaringan-bts","sinyal-ke-rumah","perangkat-cpe",
    "perangkat-pengguna","manfaat","faktor-kualitas","fwa-vs-ftth","xlhome-intro",
    "promo","paket-harga","cta"
  ][i]}.mp3`)} volume={1}/> : null}
 </Sequence>)}
</AbsoluteFill>;
