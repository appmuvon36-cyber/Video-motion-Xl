export type HeyGenFootage={src:string;durationInFrames:number;sourceStartSeconds:number;sceneId:string;description:string};

// Use the original HeyGen master directly. No Cloudinary crop transformation is applied.
// Watermark concealment is handled by the Remotion viewport zoom, not by altering the source.
const cloudinaryBase="https://res.cloudinary.com/oiqyjqeg/video/upload";
const master="/v1795851930/network-knowledge/ep01/network-knowledge/ep01/heygen-master-marked.mp4";
// Segment trimming only (so/du); deliberately no c_crop or crop geometry.
const shot=(start:number,duration:number)=>`${cloudinaryBase}/so_${start},du_${duration}${master}`;
export const heygenFootageByScene:Record<string,HeyGenFootage>={
 "01":{src:shot(0,5),durationInFrames:150,sourceStartSeconds:0,sceneId:"01",description:"City skyline at dusk"},
 "02":{src:shot(5,5.333),durationInFrames:160,sourceStartSeconds:5,sceneId:"02",description:"Telecommunication tower in green landscape"},
 "03":{src:shot(10.333,4.667),durationInFrames:140,sourceStartSeconds:10.333,sceneId:"03",description:"Illuminated telecommunications tower"},
 "04":{src:shot(15,3.167),durationInFrames:95,sourceStartSeconds:15,sceneId:"04",description:"Close-up optical lens / fiber detail"},
 "05":{src:shot(18.167,4.833),durationInFrames:145,sourceStartSeconds:18.167,sceneId:"05",description:"Light trails representing data transmission"},
 "08":{src:shot(23,7.667),durationInFrames:230,sourceStartSeconds:23,sceneId:"08",description:"Warm modern home interior"}
};

// Complete nine-scene visual routing: scenes 06, 07 and 09 intentionally use
// the native Remotion motion-graphic compositions rather than HeyGen footage.
export const sceneVisualSource:Record<string,"heygen"|"motion-graphic">={
 "01":"heygen","02":"heygen","03":"heygen","04":"heygen","05":"heygen",
 "06":"motion-graphic","07":"motion-graphic","08":"heygen","09":"motion-graphic"
};
