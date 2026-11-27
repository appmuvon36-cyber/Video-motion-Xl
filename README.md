# XL HOME — Apa Itu FWA? (Remotion)

Starter project Remotion vertikal berdasarkan naskah produksi FWA yang diberikan.

## Spesifikasi
- 9:16, 30 fps
- Edukasi: 190 detik (berdasarkan timecode scene di naskah)
- Iklan: 20 detik
- Total: 210 detik / 3 menit 30 detik
- Composition: 1080×1920 dan 2160×3840
- Warna: #0647B8, #0879E8, #18C9E8, #FFFFFF, #FFD500, #082B68

## Catatan durasi
Dokumen brief memiliki ketidaksesuaian: metadata menyebut edukasi ±2:50 + iklan 20 detik, tetapi timecode scene 01–10 berakhir di 03:10 dan iklan mulai 03:10. Project ini mengikuti timecode scene rinci: edukasi 03:10 + iklan 00:20 = 03:30. Ubah `src/timeline.ts` jika ingin memadatkan durasi.

## Jalankan
```bash
npm install
npm run start
```

## Render
```bash
npm run build:1080
npm run build:4k
```

## Audio
Semua 13 voice-over MP3 tersedia di `public/audio/voiceover/` dan terhubung ke scene Remotion masing-masing. Musik latar dapat ditempatkan di `public/audio/music/`.

## Logo
Logo resmi yang disediakan disimpan di `public/assets/xlhome-logo.png` dan digunakan oleh komponen Logo. Pertahankan proporsi aslinya.

## Harga dan promo
Teks iklan mengikuti brief:
- FWA 50 Mbps Rp650.000 / 4 bulan
- FWA 100 Mbps Rp790.000 / 4 bulan
- FWA 100 Mbps Rp219.000 / bulan
- FTTH 250 Mbps Rp229.000 / bulan
- FTTH 300 Mbps Rp239.000 / bulan
- FTTH 400 Mbps Rp299.000 / bulan
- Gratis pemasangan dan gratis langganan bulan pertama sesuai syarat program.
Verifikasi ulang harga, kelayakan promo, dan ketersediaan jaringan sebelum tayang.

## Struktur
- `src/Root.tsx`: dua komposisi 1080p dan 4K
- `src/XLHomeFWA.tsx`: komposisi utama
- `src/Scenes.tsx`: scene edukasi + promo
- `src/Visuals.tsx`: ilustrasi SVG/isometric buatan project
- `src/timeline.ts`: timecode dan copy layar
- `public/subtitles/FWA_ID.srt`: subtitle referensi
