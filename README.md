# NETWORK KNOWLEDGE — EP 01
## Apa Kamu Tahu? Internet Bisa Berjalan Melalui Cahaya

Repository ini sekarang menggunakan materi **EP 01 Fiber Optic** sebagai komposisi utama. Materi FWA lama tidak lagi menjadi video utama.

### Produksi
- Format portrait 9:16, 1080 × 1920, 30 fps
- Composition: `NetworkKnowledgeEP01` (1080p) dan `NetworkKnowledgeEP01_4K`
- 9 scene: opening hook, fiber optic, core/cladding, optical data, network journey, benefits, recap, XL HOME bridge, XL HOME end card.
- Durasi editorial: 155 detik (2 menit 35 detik); sesuaikan kembali berdasarkan durasi final voice-over ElevenLabs.
- Style: navy/electric blue/cyan/white, aksen green/yellow; 2D cartoon + 3D-style technical illustrations + animated motion infographic.

### Jalankan
```bash
npm install
npm run start
npm run typecheck
npm run build:1080
```

### Voice-over
Teks voice-over per scene tersedia pada file yang diunggah pengguna. Komposisi saat ini menampilkan caption per bagian dan belum memasang MP3 voice-over karena paket yang tersedia berisi TXT, bukan audio. Setelah MP3 ElevenLabs tersedia, tambahkan file ke `public/audio/voiceover/` dan sinkronkan per scene. Jangan gunakan MP3 FWA lama untuk EP 01.

### Branding
NETWORK KNOWLEDGE — Discover the Technology. Understand the Connection.
XL HOME commercial hanya pada scene 08–09. Gunakan logo resmi XL HOME dari asset yang disetujui saat tersedia. FWA dan FTTH ditampilkan sebagai opsi berdasarkan coverage; tidak menjanjikan semua lokasi tersedia. Promo/harga tidak ditampilkan karena belum dikonfirmasi dalam naskah EP01. Kontak: www.xlhomewifi.web.id • 0878-1871-4683.

### Catatan teknis
Scene visuals are native Remotion SVG/React components, not a flattened storyboard montage. Each scene is composed in a full 1080×1920 vertical canvas. The storyboard reference is used for visual direction: framed scene cards, bold rounded typography, navy/electric blue glow, cartoon host, fiber-optic 3D-style illustrations and commercial end-card hierarchy.
