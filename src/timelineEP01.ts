export const FPS = 30;
export const TRANSITION_FRAMES = 18; // 0.6s cinematic overlap between scenes
export type SceneData = {
 id: string; title: string; seconds: number; durationFrames: number;
 vo: string; visual: number; audio: string; audioDurationSeconds: number;
};

// Durations are based on the nine source MP3 files. Each scene keeps its full narration window.
export const scenes: SceneData[] = [
 {id:"01",title:"Apa Kamu Tahu? Internet Bisa Berjalan Melalui Cahaya",seconds:13.558,durationFrames:407,visual:1,audio:"scene-01.mp3",audioDurationSeconds:13.558,vo:"Pernah terpikir, bagaimana sebuah foto, video, atau pesan bisa berpindah begitu cepat melalui internet? Ternyata, salah satu teknologi penting di baliknya menggunakan sesuatu yang sangat sederhana... Cahaya!"},
 {id:"02",title:"Mengenal Fiber Optic",seconds:15.804,durationFrames:475,visual:2,audio:"scene-02.mp3",audioDurationSeconds:15.804,vo:"Teknologi ini disebut fiber optic, atau serat optik. Berbeda dari kabel tembaga yang mengirimkan sinyal listrik, fiber optic menggunakan cahaya untuk membawa informasi digital."},
 {id:"03",title:"Bagian Dalam Serat Optik",seconds:20.428,durationFrames:613,visual:3,audio:"scene-03.mp3",audioDurationSeconds:20.428,vo:"Di dalam kabel fiber optic terdapat serat yang sangat tipis. Bagian tengahnya disebut core, tempat cahaya merambat. Di sekelilingnya ada lapisan bernama cladding, yang membantu menjaga cahaya tetap terpandu di dalam serat. Semua bagian ini bekerja bersama agar informasi dapat dikirimkan dengan efisien."},
 {id:"04",title:"Bagaimana Data Dibawa Cahaya?",seconds:21.629,durationFrames:649,visual:4,audio:"scene-04.mp3",audioDurationSeconds:21.629,vo:"Informasi digital dikodekan menjadi pola sinyal cahaya. Pulsa-pulsa cahaya ini bergerak melalui serat optik menuju perangkat penerima. Di sana, sinyal optik diubah kembali menjadi sinyal yang dapat diproses sebagai data digital."},
 {id:"05",title:"Perjalanan Informasi",seconds:22.831,durationFrames:685,visual:5,audio:"scene-05.mp3",audioDurationSeconds:22.831,vo:"Ketika kita mengirim foto, melakukan panggilan video, atau membuka sebuah website, data dapat menempuh perjalanan melalui jaringan fiber optic. Perjalanan ini bisa melewati berbagai perangkat jaringan dan jalur komunikasi, bahkan menghubungkan kota hingga negara yang berbeda. Semua berlangsung begitu cepat."},
 {id:"06",title:"Mengapa Fiber Optic Penting?",seconds:19.069,durationFrames:573,visual:6,audio:"scene-06.mp3",audioDurationSeconds:19.069,vo:"Fiber optic mampu membawa kapasitas data yang besar, mendukung komunikasi jarak jauh, dan memiliki ketahanan yang baik terhadap gangguan elektromagnetik. Itulah sebabnya serat optik banyak digunakan sebagai bagian penting dari infrastruktur komunikasi modern."},
 {id:"07",title:"Ringkasan Edukasi",seconds:20.193,durationFrames:606,visual:7,audio:"scene-07.mp3",audioDurationSeconds:20.193,vo:"Jadi, internet bukan sekadar sinyal yang muncul di layar smartphone atau komputer kita. Di baliknya, ada teknologi yang mengubah informasi digital menjadi sinyal cahaya, kemudian mengirimkannya melalui serat optik hingga mencapai tujuan. Menarik, bukan? Sekarang kita tahu, cahaya ternyata punya peran besar dalam menghubungkan dunia."},
 {id:"08",title:"Menuju Solusi XL HOME",seconds:13.087,durationFrames:393,visual:8,audio:"scene-08.mp3",audioDurationSeconds:13.087,vo:"Dan teknologi jaringan fiber optic juga menjadi salah satu pilihan untuk menghadirkan koneksi internet ke rumah. Dengan koneksi internet yang sesuai kebutuhan, berbagai aktivitas digital keluarga bisa dilakukan dengan lebih nyaman."},
 {id:"09",title:"XL HOME — Internet untuk Rumah",seconds:28.761,durationFrames:863,visual:9,audio:"scene-09.mp3",audioDurationSeconds:28.761,vo:"Kenali pilihan internet rumah dari XL HOME. Tersedia pilihan layanan sesuai ketersediaan jaringan dan kebutuhan Anda, mulai dari teknologi fiber optic hingga Fixed Wireless Access. Nikmati promo biaya awal nol rupiah, gratis biaya pemasangan, dan gratis langganan bulan pertama. Syarat dan ketentuan berlaku. Ingin tahu layanan yang tersedia di lokasi Anda? Kunjungi www dot xlhomewifi dot web dot id, atau hubungi 0878 1871 4683. Cek jaringan dan daftar sekarang! XL HOME. Teman konektivitas untuk aktivitas digital di rumah."}
];
export const sceneFrames = scenes.map(s => s.durationFrames);
// Each adjacent scene overlaps by TRANSITION_FRAMES for a true cross-dissolve.
export const starts = sceneFrames.map((_, i) =>
 sceneFrames.slice(0, i).reduce((a, b) => a + b, 0) - i * TRANSITION_FRAMES
);
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0) - TRANSITION_FRAMES * (scenes.length - 1);
export const TOTAL_SECONDS = totalFrames / FPS;
