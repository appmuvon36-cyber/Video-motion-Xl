import React from "react";
import {Composition} from "remotion";
import {NetworkKnowledgeEP01} from "./NetworkKnowledgeEP01";
import {totalFrames,FPS} from "./timelineEP01";
export const RemotionRoot:React.FC=()=> <>
 <Composition id="NetworkKnowledgeEP01" component={NetworkKnowledgeEP01} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} defaultProps={{voiceOverEnabled:false}}/>
 <Composition id="NetworkKnowledgeEP01-4K" component={NetworkKnowledgeEP01} durationInFrames={totalFrames} fps={FPS} width={2160} height={3840} defaultProps={{voiceOverEnabled:false}}/>
</>;
