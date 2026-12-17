/**
 * Film data for the landing page, taken from the rendered short film
 * (toon-projects/alul-toon, src/stories/alul/beats.json, voice.json and alul-3d.mp4).
 */

export const FILM = {
  title: "Sotoy Level: Dewa",
  kicker: "Film pendek 3D toon",
  logline:
    "Alul baru nyentuh kulitnya doang hari ini, besoknya udah siap nulis kitab suci. Satu video buat lo yang punya temen paling sotoy di tongkrongan.",
  durationLabel: "2 menit 25 detik",
  durationSeconds: 144.83,
  videoSrc: "/video/alul-3d.mp4",
  posterSrc: "/stills/poster.jpg",
  downloadLabel: "Download MP4 · 86 MB",
  resolution: "1080 × 1920",
  fps: "30 fps",
  shots: 46,
  sizeLabel: "86 MB",
};

export const SPECS = [
  { label: "Durasi", value: "2:25" },
  { label: "Format", value: "9:16 vertikal" },
  { label: "Resolusi", value: "1080 × 1920" },
  { label: "Frame rate", value: "30 fps" },
  { label: "Adegan", value: "46 shot" },
  { label: "Suara", value: "Voice-over Indonesia" },
];

export const CHAPTERS = [
  { time: 0, label: "Kenalin si Alul" },
  { time: 14.4, label: "Viral gara-gara Harley" },
  { time: 35.9, label: "Makelar taneman" },
  { time: 43.4, label: "Sangar di luar, keringetan di dalam" },
  { time: 66.2, label: "Niat sehat cuma wacana" },
  { time: 93, label: "DJ, GATOT, lalu komika" },
  { time: 109.8, label: "Cermin kita semua" },
  { time: 137.4, label: "Komentar dong!" },
];

export const SCRIPT_ACTS = [
  {
    act: "Babak 1",
    title: "Kenalin, namanya Alul",
    color: "#FFD43B",
    lines: [
      "Pernah nggak sih lo punya temen yang tingkat sotoy-nya di luar nalar?",
      "Baru nyentuh kulitnya doang hari ini... besoknya dia udah siap nulis kitab suci.",
      "Kenalin, namanya Alul.",
      "Semua zaman dia ikutin modal FOMO doang, kemarin viral gara-gara parodi naik Harley... padahal aslinya naik Beat!",
      "Tangan doang diangkat tinggi-tinggi... BIAR KETEKNYA KENA ANGIN MOGE!",
      "Saking viralnya, dia sampe dilirik Rigen, diajak nyobain Harley beneran!",
      "Pulang dari sana, gaya bicaranya udah kayak dia yang ngerakit baut pertama Harley Davidson!",
    ],
  },
  {
    act: "Babak 2",
    title: "Sangar di luar, keringetan di dalam",
    color: "#55C891",
    lines: [
      "Padahal tiap pagi rutinitasnya tetep sama: jadi makelar taneman.",
      "Motor hariannya aja Spuki... eeeh, Scoopy.",
      "Kalo diliat sekilas, perawakannya emang sangar. Badan gede hampir se-ton, tato full tangan kiri... yang kanan katanya biar suci, pantesan pernah jadi DC!",
      "Padahal aslinya gampang keringetan. Jaman sekolah aja, pulang-pulang seragam putihnya berubah jadi coklat gara-gara dipake ngelap keringet di leher.",
      "Sampe sekarang tangannya basah mulu... kayak keran bocor.",
    ],
  },
  {
    act: "Babak 3",
    title: "Niat sehat cuma wacana",
    color: "#FF6F7D",
    lines: [
      "Dari luar keliatannya sih sehat walafiat, aktivitas padet, rokok kuat!",
      "Padahal aslinya udah trauma liat timbangan, dan sering ngeluh capek hidup nggak sehat.",
      "Tiap melek bangun tidur, yang dicari bukan air putih, tapi gula pasir satu sendok. Biar mulutnya manis katanya.",
      "Mau ngerokok aja harus didorong minuman manis dulu. Biar organ dalamnya bingung... mau kena paru-paru, atau diabetes duluan.",
      "Soal karir? Jangan ditanya. Kemarin pengen banget jadi DJ... GATOT, gagal total!",
      "Sekarang, banting setir nyobain jadi komika.",
    ],
  },
  {
    act: "Babak 4",
    title: "Buat Alul, dan buat kita semua",
    color: "#E3A1F7",
    lines: [
      "Sebagai temen sebenernya gua selalu doain yang terbaik. Cuma masalahnya, doa gua belum nyampe langit, dia udah ganti profesi lagi!",
      "Kalo dipikir-pikir, kelakuan si Alul ini sebenernya cerminan kita semua di zaman sekarang. Kita sering banget pengen kelihatan paling ngerti dan buru-buru pengen instan dapet pengakuan, padahal proses belajarnya aja belum mulai.",
      "Kurang-kurangin deh gaya selangitnya, banyakin isinya. Pelan-pelan aja, yang penting konsisten.",
      "Minimal, profesi komikanya kali ini awet lah ya... sampe minggu depan.",
      "Ada lagi nggak kelakuan anomali model begini di tongkrongan lu? Tulis di kolom komentar, besok kita kulik bareng-bareng!",
    ],
  },
];

export const STILLS = [
  {
    src: "/stills/harley.jpg",
    alt: "Alul berdiri di gang perumahan sambil melambaikan tangan dengan gaya sotoy.",
    caption: "Semua zaman dia ikutin modal FOMO doang",
  },
  {
    src: "/stills/sangar.jpg",
    alt: "Alul berkacamata hitam berdiri di depan papan tulis kelas sambil menyapa.",
    caption: "Sangar di depan papan tulis",
  },
  {
    src: "/stills/gula.jpg",
    alt: "Alul dan temannya duduk di meja makan dengan wajah kaget di depan semangkuk kuah.",
    caption: "Yang dicari bukan air putih, tapi gula pasir",
  },
  {
    src: "/stills/komika.jpg",
    alt: "Alul di depan papan tulis dengan ekspresi gugup dan keringat dingin.",
    caption: "Banting setir jadi komika",
  },
];
