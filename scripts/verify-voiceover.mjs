import {readFileSync, statSync} from "node:fs";
import {join} from "node:path";

const root = process.cwd();
const expected = [
  ["scene-01.mp3", 13.558, 407],
  ["scene-02.mp3", 15.804, 475],
  ["scene-03.mp3", 20.428, 613],
  ["scene-04.mp3", 21.629, 649],
  ["scene-05.mp3", 22.831, 685],
  ["scene-06.mp3", 19.069, 573],
  ["scene-07.mp3", 20.193, 606],
  ["scene-08.mp3", 13.087, 393],
  ["scene-09.mp3", 28.761, 863],
];
const bitrate = {
  "1-1":[0,32,64,96,128,160,192,224,256,288,320,352,384,416,448],
  "1-2":[0,32,48,56,64,80,96,112,128,160,192,224,256,320,384],
  "1-3":[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],
  "2-1":[0,32,48,56,64,80,96,112,128,144,160,176,192,224,256],
  "2-2":[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],
  "2-3":[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],
};
const durationOfMp3 = (bytes) => {
  let p = 0;
  if (bytes.toString("ascii", 0, 3) === "ID3") {
    const n = ((bytes[6]&127)<<21)|((bytes[7]&127)<<14)|((bytes[8]&127)<<7)|(bytes[9]&127);
    p = 10 + n;
  }
  let samples = 0, frames = 0, sampleRate = 0;
  while (p + 4 < bytes.length) {
    if (bytes[p] !== 255 || (bytes[p+1]&224) !== 224) { p++; continue; }
    const version = (bytes[p+1]>>3)&3, layerBits = (bytes[p+1]>>1)&3;
    const bi = (bytes[p+2]>>4)&15, sri = (bytes[p+2]>>2)&3;
    if (version===1 || layerBits===0 || bi===0 || bi===15 || sri===3) { p++; continue; }
    const v = version===3 ? 1 : version===2 ? 2 : 2.5;
    const layer = 4-layerBits;
    const br = (bitrate[`${v===1?1:2}-${layer}`]?.[bi] || 0)*1000;
    const base = [44100,48000,32000][sri];
    const sr = v===1 ? base : v===2 ? base/2 : base/4;
    const spf = layer===1 ? 384 : layer===2 ? 1152 : (v===1 ? 1152 : 576);
    const pad = (bytes[p+2]>>1)&1;
    const len = layer===1 ? Math.floor(12*br/sr+pad)*4 : Math.floor(spf/8*br/sr)+pad;
    if (!len || p+len>bytes.length) { p++; continue; }
    sampleRate = sr; frames++; samples += spf; p += len;
  }
  if (!frames || !sampleRate) throw new Error("No valid MPEG audio frames detected");
  return {seconds:samples/sampleRate, frames};
};

let totalFrames = 0;
for (const [name, expectedSeconds, sceneFrames] of expected) {
  const file = join(root, "public/voice/ep01", name);
  const bytes = readFileSync(file);
  const measured = durationOfMp3(bytes);
  if (measured.seconds > sceneFrames/30 + 0.001) {
    throw new Error(`${name}: audio ${measured.seconds.toFixed(3)}s exceeds scene ${(sceneFrames/30).toFixed(3)}s`);
  }
  if (Math.abs(measured.seconds-expectedSeconds)>0.12) {
    throw new Error(`${name}: duration changed (${measured.seconds.toFixed(3)}s; expected about ${expectedSeconds}s). Update timeline and SRT.`);
  }
  totalFrames += sceneFrames;
  console.log(`OK ${name} ${statSync(file).size} bytes | ${measured.seconds.toFixed(3)}s | scene ${(sceneFrames/30).toFixed(3)}s`);
}
console.log(`All 9 voiceovers verified. Master duration: ${(totalFrames/30).toFixed(3)}s (${totalFrames} frames at 30fps).`);
