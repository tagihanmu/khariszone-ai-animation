import { FILM } from "./film";

export const SITE = {
  name: "Khariszone",
  tagline: "AI Animation",
  description:
    "Studio animasi AI yang bikin film pendek vertikal: karakter toon 3D, cerita nyeleneh, suara Indonesia. Rilis pertama: Sotoy Level: Dewa.",
  email: "",
};

export type LiveWork = {
  slug: string;
  number: string;
  status: "live";
  title: string;
  genre: string;
  logline: string;
  poster: string;
  posterAlt: string;
  durationLabel: string;
  tags: string[];
};

export type SoonWork = {
  number: string;
  status: "soon";
  note: string;
};

export type Work = LiveWork | SoonWork;

export const WORKS: Work[] = [
  {
    slug: "sotoy-level-dewa",
    number: "01",
    status: "live",
    title: FILM.title,
    genre: "Komedi tongkrongan",
    logline: FILM.logline,
    poster: FILM.posterSrc,
    posterAlt: "Poster Sotoy Level: Dewa — Alul dan temannya di dalam warung.",
    durationLabel: FILM.durationLabel,
    tags: ["3D toon", "Vertikal 9:16", "Voice-over Indonesia"],
  },
  {
    number: "02",
    status: "soon",
    note: "Tema baru lagi digarap. Video berikutnya bakal nongol di sini.",
  },
];

export const LIVE_WORKS = WORKS.filter((work): work is LiveWork => work.status === "live");
export const UPCOMING_WORKS = WORKS.filter((work): work is SoonWork => work.status === "soon");

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Ide & naskah",
    body: "Cari premis yang relatable, tulis lewat pakem setup–punchline, terus pecah jadi beat biar tiap detik ada yang ditunggu.",
    color: "#FFD43B",
  },
  {
    step: "02",
    title: "Karakter & scene 3D",
    body: "Karakter toon dibangun sekali, terus dipakai ulang di banyak set. Shot, kamera, dan aktingnya diatur per babak.",
    color: "#7ED8FF",
  },
  {
    step: "03",
    title: "Suara, musik & render",
    body: "Voice-over per beat, efek suara, lalu render vertikal 1080×1920 di 30 fps. Hasilnya langsung siap upload.",
    color: "#55C891",
  },
];
