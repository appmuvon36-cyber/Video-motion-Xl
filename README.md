# NETWORK KNOWLEDGE — EP 01

**Apa Kamu Tahu? Internet Bisa Berjalan Melalui Cahaya**

This repository now targets EP01 only. The previous FWA explainer composition and voice-over set are legacy material and are not registered in the Remotion root.

## Master format
- Portrait 9:16, 1080 × 1920, 30 fps
- 9 scenes, exact storyboard timecodes, total 150 seconds (02:30)
- Embedded Indonesian subtitles plus editable SRT at `public/subtitles/NETWORK_KNOWLEDGE_EP01_ID.srt`
- Visual direction: vivid navy/electric blue/cyan/white, yellow and green accents; cartoon 2D characters, stylized 3D fiber/city/home illustration, animated light pulses, particles, parallax, camera push/pull, zoom and transitions.
- Scene 09 commercial: XL HOME FWA and FTTH, biaya awal Rp0, gratis pemasangan, gratis langganan bulan pertama, website and WhatsApp CTA. Promo wording is retained per current campaign instruction; *syarat dan ketentuan berlaku* and check local availability.

## Voice-over upload
Upload nine ElevenLabs MP3 files to `public/voice/ep01/`:
`scene-01.mp3` … `scene-09.mp3`.
After all files are uploaded, enable `voiceOverEnabled: true` in Remotion Studio composition input props. Default is false so the composition remains previewable before VO files exist. Captions are provisional scene-timed captions; re-time them against the final audio before master export if generated VO durations differ from the storyboard.

## Commands
```bash
npm install
npm run typecheck
npm run start
npm run build:1080
npm run build:4k
```

Composition IDs: `NetworkKnowledgeEP01` and `NetworkKnowledgeEP01-4K`.

## Project map
- `src/Root.tsx` — registers EP01 1080p and 4K compositions
- `src/NetworkKnowledgeEP01.tsx` — scene sequencing, subtitles, motion and optional VO
- `src/timelineEP01.ts` — canonical script and timing
- `src/scenes/NetworkKnowledgeScenes.tsx` — nine scene illustrations
- `src/scenes/shared.tsx` — reusable 2D illustrated objects and characters
- `public/voice/ep01/` — ElevenLabs MP3 upload slot
- `public/subtitles/NETWORK_KNOWLEDGE_EP01_ID.srt` — editable subtitles

The Remotion source uses authored vector illustrations and motion; the attached storyboard is the visual reference, not a flattened full-frame image in the output.
