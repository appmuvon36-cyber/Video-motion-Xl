export type HeyGenFootage={src:string;durationInFrames:number;sourceStartSeconds:number;sceneId:string;description:string};
const base="https://res.cloudinary.com/oiqyjqeg/video/upload/c_crop,h_1280,w_720,x_24,y_0";
const master="/v1795851930/network-knowledge/ep01/network-knowledge/ep01/heygen-master-marked.mp4";
const shot=(start:number,duration:number)=>`${base}/so_${start},du_${duration}${master}`;
export const heygenFootageByScene:Record<string,HeyGenFootage>={
"01":{src:shot(0,5),durationInFrames:150,sourceStartSeconds:0,sceneId:"01",description:"City skyline at dusk"},
"02":{src:shot(5,5.333),durationInFrames:160,sourceStartSeconds:5,sceneId:"02",description:"Telecommunication tower in green landscape"},
"03":{src:shot(10.333,4.667),durationInFrames:140,sourceStartSeconds:10.333,sceneId:"03",description:"Illuminated telecommunications tower"},
"04":{src:shot(15,3.167),durationInFrames:95,sourceStartSeconds:15,sceneId:"04",description:"Close-up optical lens / fiber detail"},
"05":{src:shot(18.167,4.833),durationInFrames:145,sourceStartSeconds:18.167,sceneId:"05",description:"Light trails representing data transmission"},
"08":{src:shot(23,7.667),durationInFrames:230,sourceStartSeconds:23,sceneId:"08",description:"Warm modern home interior"}
};