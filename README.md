# NETWORK KNOWLEDGE — EP 01

**Apa Kamu Tahu? Internet Bisa Berjalan Melalui Cahaya**

## Production master
- Portrait 9:16, 1080 × 1920, 30 fps
- Nine scenes, durations measured from the uploaded ElevenLabs MP3 files
- Master runtime: 5,264 frames / 175.467 seconds (02:55.467)
- Embedded Indonesian captions plus editable SRT at `public/subtitles/NETWORK_KNOWLEDGE_EP01_ID.srt`
- Voice-over files are integrated by scene from `public/voice/ep01/scene-01.mp3` through `scene-09.mp3`
- Voice-over is enabled by default in both Remotion compositions.

## Visual direction
- Navy/electric blue/cyan/white, with yellow and green accents.
- Cartoon characters, stylized fiber optic / city / home illustrations, animated light pulses, particles, camera push/pull, three internal shot beats per scene, graphic wipes and motion overlays.
- Scene art is currently authored in animated SVG/2D with camera depth and parallax treatment. It is not yet a real-time Three.js / GLB 3D scene.

## Commercial scene
XL HOME choices (FWA and Fiber Optic), biaya awal Rp0, gratis pemasangan, gratis langganan bulan pertama, website and WhatsApp CTA. Promotional wording is subject to current campaign terms and local network availability.

## Validation and render
```bash
npm install
npm run verify:voiceover
npm run typecheck
npx remotion compositions src/index.ts
npm run start
npm run build:1080
npm run build:4k
```

## Project map
- `src/Root.tsx` — registers EP01 1080p and 4K compositions
- `src/NetworkKnowledgeEP01.tsx` — scene sequencing, voice-over playback, captions, camera motion and transitions
- `src/timelineEP01.ts` — canonical script and audio-aligned scene timing
- `src/scenes/NetworkKnowledgeScenes.tsx` — nine scene illustrations and internal shot beats
- `src/scenes/shared.tsx` — reusable illustrated objects and characters
- `public/voice/ep01/` — uploaded ElevenLabs MP3 assets
- `public/subtitles/NETWORK_KNOWLEDGE_EP01_ID.srt` — subtitle file
- `scripts/verify-voiceover.mjs` — checks uploaded MP3 integrity and timeline coverage

The timeline rounds each measured MP3 duration up to a whole video frame. Captions are sentence/phrase timed proportionally to narration text; review the final audio-caption alignment in Remotion Studio before publishing.
