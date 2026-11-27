import React from "react";
import {Composition} from "remotion";
import {XLHomeFWA} from "./XLHomeFWA";
import {totalFrames,FPS} from "./timeline";

export const RemotionRoot:React.FC=()=> < >
 <Composition id="XLHomeFWA1080" component={XLHomeFWA} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920}/>
 <Composition id="XLHomeFWA4K" component={XLHomeFWA} durationInFrames={totalFrames} fps={FPS} width={2160} height={3840}/>
</>;
