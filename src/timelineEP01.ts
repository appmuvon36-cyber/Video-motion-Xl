export const FPS = 30;
export type SceneData = {id:string;title:string;seconds:number;vo:string;visual:number;};
export const scenes:SceneData[]=[
{id:"01",title:"Apa Kamu Tahu? Internet Bisa Berjalan Melalui Cahaya",seconds:12,visual:1,vo:"Pernah terpikir, bagaimana sebuah foto, video, atau pesan bisa berpindah begitu cepat melalui internet? Ternyata, salah satu teknologi penting di baliknya menggunakan sesuatu yang sangat sederhana... Cahaya!"},
{id:"02",title:"Mengenal Fiber Optic",seconds:20,visual:2,vo:"Teknologi ini disebut fiber optic, atau serat optik. Berbeda dari kabel tembaga yang mengirimkan sinyal listrik, fiber optic menggunakan cahaya untuk membawa informasi digital."},
{id:"03",title:"Bagian Dalam Serat Optik",seconds:23,visual:3,vo:"Di dalam kabel fiber optic terdapat serat yang sangat tipis. Bagian tengahnya disebut core. Di sinilah cahaya merambat. Di sekelilingnya terdapat lapisan bernama cladding, yang membantu menjaga cahaya tetap terpandu di dalam serat."},
{id:"04",title:"Bagaimana Data Dibawa Cahaya?",seconds:27,visual:4,vo:"Informasi digital dikodekan menjadi pola sinyal cahaya. Pulsa-pulsa cahaya ini bergerak melalui serat optik menuju perangkat penerima. Di sana, sinyal optik diubah kembali menjadi sinyal yang dapat diproses sebagai data."},
{id:"05",title:"Perjalanan Informasi",seconds:20,visual:5,vo:"Artinya, ketika kita mengirim foto, melakukan panggilan video, atau membuka sebuah website, data dapat menempuh perjalanan melalui jaringan fiber optic. Data melewati berbagai perangkat dan jalur jaringan, sebelum akhirnya sampai ke tujuan."},
{id:"06",title:"Mengapa Fiber Optic Penting?",seconds:14,visual:6,vo:"Fiber optic mampu membawa kapasitas data yang besar, mendukung komunikasi jarak jauh, dan memiliki ketahanan yang baik terhadap gangguan elektromagnetik. Karena itulah, teknologi ini menjadi bagian penting dari jaringan komunikasi modern."},
{id:"07",title:"Ringkasan Edukasi",seconds:10,visual:7,vo:"Jadi, internet bukan sekadar sinyal yang muncul di layar. Di baliknya, ada teknologi yang mengubah informasi digital menjadi cahaya, lalu mengirimkannya melalui serat optik."},
{id:"08",title:"Menuju Solusi XL HOME",seconds:5,visual:8,vo:"Dan teknologi jaringan fiber optic juga menjadi salah satu pilihan untuk menghadirkan koneksi internet ke rumah."},
{id:"09",title:"XL HOME — Commercial Closing",seconds:24,visual:9,vo:"Kenali pilihan internet rumah XL HOME. Tersedia pilihan layanan sesuai ketersediaan jaringan dan kebutuhan Anda. Cek jaringan dan informasi paket melalui www dot xlhomewifi dot web dot id, atau hubungi 0878 1871 4683. XL HOME. Teman konektivitas untuk aktivitas digital di rumah."}
];
export const sceneFrames=scenes.map(s=>Math.ceil(s.seconds*FPS));
export const starts=scenes.map((_,i)=>sceneFrames.slice(0,i).reduce((a,b)=>a+b,0));
export const totalFrames=sceneFrames.reduce((a,b)=>a+b,0);
