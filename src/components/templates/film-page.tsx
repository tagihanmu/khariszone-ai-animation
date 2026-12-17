"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, type MotionStyle } from "framer-motion";
import {
  CHAPTERS,
  FILM,
  SCRIPT_ACTS,
  SPECS,
  STILLS,
} from "@/data/film";
import { LIVE_WORKS, PROCESS_STEPS, SITE, UPCOMING_WORKS } from "@/data/works";
import { Cursor } from "./film/cursor";
import { Doodle, type DoodleName } from "./film/doodles";
import {
  BASE_CSS,
  BOUNCY,
  COLOR,
  CONTAINER,
  EASE,
  FONT_CSS,
  FONT_HAND,
  FONT_SANS,
  INK,
} from "./film/theme";
import {
  ClipDefs,
  Eyes,
  Logo,
  ScallopEdge,
  SkyBackdrop,
  Sticker,
  Title,
} from "./film/ui";

const formatTime = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const HERO_DOODLES: {
  name: DoodleName;
  size: number;
  style: MotionStyle;
  delay: number;
}[] = [
  { name: "bolt", size: 62, style: { left: "4%", top: "16%" }, delay: 0.1 },
  { name: "star", size: 46, style: { left: "46%", top: "9%" }, delay: 0.2 },
  { name: "smiley", size: 68, style: { right: "5%", top: "12%" }, delay: 0.3 },
  { name: "heart", size: 44, style: { left: "8%", top: "62%" }, delay: 0.4 },
  { name: "spark", size: 40, style: { right: "9%", top: "58%" }, delay: 0.5 },
];

function LinkButton({
  href,
  children,
  tone = "ink",
  download = false,
  onClick,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "ink" | "white" | "orange" | "sky";
  download?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const tones = {
    ink: { background: INK, color: "#fff" },
    white: { background: "#fff", color: INK },
    orange: { background: COLOR.orange, color: INK },
    sky: { background: COLOR.sky, color: INK },
  }[tone];
  return (
    <motion.a
      href={href}
      download={download || undefined}
      onClick={onClick}
      whileHover={{ y: -3, rotate: -1.5 }}
      whileTap={{ scale: 0.95 }}
      transition={BOUNCY}
      className={`hp-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[16px] font-semibold no-underline outline-none ${className}`}
      style={{
        ...tones,
        boxShadow: `0 0 0 2px ${INK}, 0 4px 0 ${INK}`,
        letterSpacing: "-0.01em",
      }}
    >
      {children}
    </motion.a>
  );
}

function Nav() {
  return (
    <header className="absolute inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div
        className={`${CONTAINER} flex items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2`}
        style={{
          background: "rgba(255,255,255,.94)",
          boxShadow: `0 0 0 2px ${INK}, 0 8px 20px -8px rgba(11,18,51,.35)`,
          backdropFilter: "blur(8px)",
        }}
      >
        <a href="#atas" className="hp-ring rounded-full no-underline outline-none" aria-label="Khariszone — ke atas">
          <Logo size={20} />
        </a>
        <nav aria-label="Bagian halaman" className="hidden items-center gap-6 md:flex">
          {[
            ["#karya", "Karya"],
            ["#tonton", "Tonton"],
            ["#tentang", "Tentang"],
            ["#bagikan", "Bagikan"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="hp-ring rounded-full text-[15px] font-semibold no-underline outline-none transition-colors hover:text-[#B8430B]"
              style={{ color: INK }}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#karya"
          className="hp-ring inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[15px] font-semibold no-underline outline-none sm:px-5"
          style={{
            background: COLOR.orange,
            color: INK,
            boxShadow: `0 0 0 2px ${INK}, 0 3px 0 ${INK}`,
          }}
        >
          Lihat karya
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const latest = LIVE_WORKS[0];
  return (
    <section id="atas" className="relative overflow-hidden pb-10 pt-28 sm:pt-32">
      <SkyBackdrop />
      {HERO_DOODLES.map((item) => (
        <motion.div
          key={item.name}
          aria-hidden={true}
          className="hp-bob absolute z-10 hidden sm:block"
          style={item.style}
          initial={reduce ? false : { scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ ...BOUNCY, delay: item.delay }}
        >
          <Doodle name={item.name} size={item.size} />
        </motion.div>
      ))}

      <div className={`${CONTAINER} relative z-20`}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="text-center lg:text-left">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="m-0 mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.12em]"
              style={{
                background: INK,
                color: "#fff",
                boxShadow: `0 0 0 2px #fff, 0 0 0 4px ${INK}`,
              }}
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: COLOR.green }}
              />
              Studio animasi AI · Rilis #01 udah tayang
            </motion.p>
            <Title
              as="h1"
              className="relative"
              style={{ fontSize: "clamp(50px, 10.5vw, 138px)" }}
            >
              <motion.span
                className="block"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
                style={{ color: INK, textShadow: "4px 4px 0 rgba(255,255,255,.85)" }}
              >
                Khariszone
              </motion.span>
              <motion.span
                className="relative inline-block"
                initial={reduce ? false : { opacity: 0, y: 28, rotate: -3 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.45, ease: EASE, delay: 0.15 }}
                style={{
                  background: COLOR.sun,
                  color: INK,
                  padding: "0.02em 0.14em 0.06em",
                  boxShadow: `0 0 0 2.5px ${INK}, 0 8px 0 ${INK}`,
                  borderRadius: 10,
                  fontSize: "0.62em",
                }}
              >
                AI Animation
              </motion.span>
            </Title>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE, delay: 0.25 }}
              className="mx-auto mt-8 max-w-[54ch] text-[clamp(17px,2vw,20px)] leading-[1.55] lg:mx-0"
              style={{ color: INK, fontWeight: 500 }}
            >
              {SITE.description}
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <LinkButton href="#tonton" tone="ink">
                Tonton rilis #01
                <span aria-hidden={true}>↓</span>
              </LinkButton>
              <LinkButton href="#karya" tone="white">
                Lihat semua karya
              </LinkButton>
            </motion.div>
            <p
              className="mt-5 mb-0 text-[15px]"
              style={{ color: INK, fontWeight: 600 }}
            >
              Film pendek vertikal · 3D toon · Suara Indonesia
            </p>
          </div>

          <motion.a
            href="#tonton"
            aria-label={`Tonton rilis pertama: ${latest.title}`}
            data-cursor="Tonton"
            className="hp-ring relative mx-auto block w-[min(72vw,300px)] no-underline outline-none lg:w-[min(26vw,320px)]"
            initial={reduce ? false : { opacity: 0, y: 40, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ ...BOUNCY, delay: 0.2 }}
            whileHover={reduce ? undefined : { rotate: 0, y: -6 }}
          >
            <span
              className="relative block overflow-hidden rounded-[2rem] bg-white"
              style={{
                boxShadow: `0 0 0 3px ${INK}, 0 14px 0 ${INK}, 0 30px 50px -20px rgba(11,18,51,.5)`,
              }}
            >
              <img
                src={latest.poster}
                alt={latest.posterAlt}
                width={1080}
                height={1920}
                className="block aspect-[9/16] w-full object-cover"
              />
              <span
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: "linear-gradient(180deg, rgba(11,18,51,0) 40%, rgba(11,18,51,.55) 100%)" }}
              >
                <span
                  className="flex h-20 w-20 items-center justify-center rounded-full text-[30px]"
                  style={{
                    background: COLOR.orange,
                    color: INK,
                    boxShadow: `0 0 0 3px ${INK}, 0 6px 0 ${INK}`,
                  }}
                  aria-hidden={true}
                >
                  ▶
                </span>
                <span
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-[15px] font-bold whitespace-nowrap"
                  style={{ background: "#fff", color: INK, boxShadow: `0 0 0 2px ${INK}` }}
                >
                  ▶ Rilis #01 · {latest.durationLabel.replace(" menit ", ":").replace(" detik", "")}
                </span>
              </span>
            </span>
            <span className="absolute -right-3 -top-4 rotate-6">
              <Sticker bg={COLOR.green} rotate={6} size={18}>
                Baru!
              </Sticker>
            </span>
          </motion.a>
        </div>
      </div>
      <div className="relative z-10 mt-6" aria-hidden={true}>
        <Eyes size={64} />
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="karya" className="relative -mt-10 scroll-mt-6 pb-16 pt-14 sm:pb-24">
      <div className="relative z-10">
        <ScallopEdge fill="#fff" />
      </div>
      <div className={`${CONTAINER} relative z-20 pt-6 sm:pt-10`}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em]"
              style={{ color: "#B8430B" }}
            >
              Karya
            </p>
            <Title as="h2" style={{ fontSize: "clamp(38px, 6vw, 76px)" }}>
              Rilis sejauh ini
            </Title>
          </div>
          <p className="m-0 max-w-[40ch] text-[17px] leading-[1.55]" style={{ color: COLOR.muted }}>
            Tiap video di Khariszone punya tema dan cerita sendiri. Daftar ini bakal terus nambah —
            yang udah jadi bisa langsung ditonton di bawah.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.5fr]">
          {LIVE_WORKS.map((work) => (
            <motion.article
              key={work.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid gap-6 rounded-[2rem] bg-white p-5 sm:grid-cols-[180px_1fr] sm:items-center sm:p-7"
              style={{ boxShadow: `0 0 0 2px ${INK}, 0 8px 0 ${INK}` }}
            >
              <div
                className="overflow-hidden rounded-2xl"
                style={{ boxShadow: `0 0 0 2px ${INK}` }}
              >
                <img
                  src={work.poster}
                  alt={work.posterAlt}
                  width={1080}
                  height={1920}
                  className="block aspect-[9/16] w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[13px] font-bold uppercase tracking-[0.1em]"
                    style={{ background: COLOR.orange, color: INK, boxShadow: `0 0 0 1.5px ${INK}` }}
                  >
                    Rilis #{work.number}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[13px] font-bold"
                    style={{ background: "#EEF3FF", color: INK }}
                  >
                    {work.genre}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-[13px] font-bold"
                    style={{ background: "#EEF3FF", color: INK, fontVariantNumeric: "tabular-nums" }}
                  >
                    {work.durationLabel}
                  </span>
                </div>
                <Title as="h3" style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>
                  {work.title}
                </Title>
                <p className="mt-3 mb-0 max-w-[52ch] text-[17px] leading-[1.55]" style={{ color: INK }}>
                  {work.logline}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-3 py-1 text-[13px] font-semibold"
                      style={{ background: "#FFF6D6", color: INK }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <LinkButton href="#tonton" tone="ink">
                    Tonton sekarang
                  </LinkButton>
                  <LinkButton href={FILM.videoSrc} tone="white" download>
                    Download MP4
                  </LinkButton>
                </div>
              </div>
            </motion.article>
          ))}

          {UPCOMING_WORKS.map((work) => (
            <div
              key={work.number}
              className="flex flex-col items-center justify-center gap-4 rounded-[2rem] p-8 text-center"
              style={{
                border: `2.5px dashed ${INK}`,
                background: "#FFF6D6",
              }}
            >
              <Doodle name="spark" size={56} />
              <span
                className="rounded-full px-3 py-1 text-[13px] font-bold uppercase tracking-[0.1em]"
                style={{ background: "#fff", color: INK, boxShadow: `0 0 0 1.5px ${INK}` }}
              >
                Rilis #{work.number}
              </span>
              <Title as="h3" style={{ fontSize: "clamp(28px, 3.4vw, 40px)" }}>
                Segera
              </Title>
              <p className="m-0 max-w-[28ch] text-[16px] leading-[1.55]" style={{ color: INK }}>
                {work.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlayerSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const seekTo = (index: number) => {
    const video = videoRef.current;
    setActive(index);
    if (!video) return;
    video.currentTime = CHAPTERS[index].time;
    void video.play().catch(() => undefined);
    document.getElementById("tonton")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    let next = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (t >= CHAPTERS[i].time) next = i;
    }
    setActive(next);
  };

  const retry = () => {
    const video = videoRef.current;
    if (!video) return;
    setStatus("loading");
    video.load();
  };

  return (
    <section id="tonton" className="scroll-mt-6 bg-white pb-16 pt-4 sm:pb-24">
      <div className={CONTAINER}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em]"
              style={{ color: "#B8430B" }}
            >
              Rilis #01 · Tonton sekarang
            </p>
            <Title as="h2" style={{ fontSize: "clamp(36px, 5.6vw, 72px)" }}>
              Sotoy Level: <span style={{ background: COLOR.sun, padding: "0 0.08em" }}>Dewa</span>
            </Title>
          </div>
          <p className="m-0 max-w-[38ch] text-[17px] leading-[1.55]" style={{ color: COLOR.muted }}>
            Vertikal 9:16, pas buat ditonton dari HP. Pilih babak langsung di daftar sebelah kalau mau
            loncat ke bagian lucunya.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <div className="mx-auto w-full max-w-[360px]">
            <div
              className="relative overflow-hidden rounded-[2.25rem] bg-[#0B1233]"
              style={{
                boxShadow: `0 0 0 3px ${INK}, 0 14px 0 ${INK}, 0 34px 60px -24px rgba(11,18,51,.55)`,
              }}
            >
              <div className="relative aspect-[9/16] w-full">
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full bg-black object-contain"
                  poster={FILM.posterSrc}
                  controls
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setStatus("ready")}
                  onCanPlay={() => setStatus("ready")}
                  onTimeUpdate={onTimeUpdate}
                  onError={() => setStatus("error")}
                  aria-label="Film Sotoy Level: Dewa"
                >
                  <source src={FILM.videoSrc} type="video/mp4" />
                </video>
                {status === "loading" && (
                  <div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    aria-live="polite"
                  >
                    <span
                      className="rounded-full px-4 py-2 text-[14px] font-bold"
                      style={{ background: "#fff", color: INK, boxShadow: `0 0 0 2px ${INK}` }}
                    >
                      Memuat video…
                    </span>
                  </div>
                )}
                {status === "error" && (
                  <div
                    role="alert"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0B1233]/90 p-6 text-center"
                    style={{ color: "#fff" }}
                  >
                    <p className="m-0 text-[16px] font-semibold">
                      Video gagal dimuat di browser ini.
                    </p>
                    <button
                      type="button"
                      onClick={retry}
                      className="hp-ring min-h-[44px] rounded-full px-5 text-[15px] font-semibold outline-none"
                      style={{ background: COLOR.orange, color: INK, boxShadow: `0 0 0 2px #fff` }}
                    >
                      Coba lagi
                    </button>
                    <a
                      href={FILM.videoSrc}
                      download
                      className="hp-ring rounded-full text-[15px] font-semibold underline outline-none"
                      style={{ color: "#fff" }}
                    >
                      atau download MP4
                    </a>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-6 mb-0 text-center text-[15px]" style={{ color: COLOR.muted }}>
              Atau{" "}
              <a
                href={FILM.videoSrc}
                download
                className="hp-ring rounded-full font-bold outline-none"
                style={{ color: INK }}
              >
                download MP4 (86 MB)
              </a>{" "}
              buat upload sendiri.
            </p>
          </div>

          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-2xl bg-white px-4 py-3.5"
                  style={{ boxShadow: `0 0 0 2px ${INK}, 0 4px 0 ${INK}` }}
                >
                  <div
                    className="text-[12px] font-bold uppercase tracking-[0.1em]"
                    style={{ color: COLOR.muted }}
                  >
                    {spec.label}
                  </div>
                  <div
                    className="text-[19px] font-bold"
                    style={{ color: INK, fontVariantNumeric: "tabular-nums" }}
                  >
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3
                className="m-0 mb-3 text-[13px] font-bold uppercase tracking-[0.14em]"
                style={{ color: COLOR.muted }}
              >
                Lompat ke babak
              </h3>
              <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                {CHAPTERS.map((chapter, index) => {
                  const isActive = active === index;
                  return (
                    <li key={chapter.time}>
                      <button
                        type="button"
                        onClick={() => seekTo(index)}
                        aria-current={isActive ? "true" : undefined}
                        className="hp-ring flex min-h-[52px] w-full items-center gap-3 rounded-2xl px-3.5 py-2 text-left outline-none transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                        style={{
                          background: isActive ? COLOR.sun : "#fff",
                          boxShadow: isActive
                            ? `0 0 0 2px ${INK}, 0 4px 0 ${INK}`
                            : `0 0 0 1.5px rgba(11,18,51,.18)`,
                          color: INK,
                        }}
                      >
                        <span
                          className="shrink-0 rounded-lg px-2 py-1 text-[14px] font-bold"
                          style={{
                            background: isActive ? INK : "#EEF3FF",
                            color: isActive ? "#fff" : INK,
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {formatTime(chapter.time)}
                        </span>
                        <span className="text-[15px] font-semibold leading-tight">
                          {chapter.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-3 mb-0 text-[14px]" style={{ color: COLOR.muted }}>
                Judul babak yang kuning = bagian yang lagi diputar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section
      id="cerita"
      className="relative scroll-mt-24 py-16 sm:py-24"
      style={{ background: "#FFF6D6" }}
    >
      <div className={CONTAINER}>
        <div className="mb-10 max-w-[62ch]">
          <p
            className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em]"
            style={{ color: "#B8430B" }}
          >
            Naskah lengkap · Di balik layar
          </p>
          <Title as="h2" style={{ fontSize: "clamp(38px, 6vw, 76px)" }}>
            Ceritanya gini
          </Title>
          <p className="mt-5 mb-0 text-[18px] leading-[1.6]" style={{ color: INK }}>
            Empat babak, 46 shot, satu narator yang ngomong pakai &ldquo;gua&rdquo;. Ini naskah yang
            dipakai di voice-over, biar lo bisa baca ulang bagian yang paling ngena.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {SCRIPT_ACTS.map((act, index) => (
            <motion.article
              key={act.act}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, ease: EASE, delay: index * 0.05 }}
              className="rounded-3xl bg-white p-6 sm:p-8"
              style={{ boxShadow: `0 0 0 2px ${INK}, 0 6px 0 ${INK}` }}
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="rounded-full px-3 py-1 text-[13px] font-bold uppercase tracking-[0.1em]"
                  style={{ background: act.color, color: INK, boxShadow: `0 0 0 1.5px ${INK}` }}
                >
                  {act.act}
                </span>
                <h3
                  className="m-0 text-[22px] leading-tight font-bold"
                  style={{ color: INK, letterSpacing: "-0.02em" }}
                >
                  {act.title}
                </h3>
              </div>
              <ul className="m-0 grid list-none gap-3 p-0">
                {act.lines.map((line, lineIndex) => (
                  <li
                    key={lineIndex}
                    className="border-l-[3px] pl-4 text-[16px] leading-[1.55]"
                    style={{
                      borderColor: act.color,
                      color: index === 3 && lineIndex > 0 ? COLOR.muted : INK,
                    }}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stills() {
  return (
    <section id="adegan" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className={CONTAINER}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em]"
              style={{ color: "#B8430B" }}
            >
              Adegan pilihan · Rilis #01
            </p>
            <Title as="h2" style={{ fontSize: "clamp(38px, 6vw, 76px)" }}>
              Dari kelas sampai meja makan
            </Title>
          </div>
          <p className="m-0 max-w-[34ch] text-[17px] leading-[1.55]" style={{ color: COLOR.muted }}>
            Latar 3D-nya gonta-ganti: gang rumah, kelas, warung, sampai dapur. Semua dibikin satu gaya
            toon.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STILLS.map((still, index) => (
            <motion.figure
              key={still.src}
              className="m-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, ease: EASE, delay: index * 0.05 }}
            >
              <div
                className="overflow-hidden rounded-2xl bg-[#EEF3FF]"
                style={{ boxShadow: `0 0 0 2px ${INK}, 0 6px 0 ${INK}` }}
              >
                <img
                  src={still.src}
                  alt={still.alt}
                  width={1080}
                  height={1920}
                  loading="lazy"
                  className="block aspect-[9/16] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
              <figcaption
                className="mt-4 text-center text-[18px] leading-tight"
                style={{ fontFamily: FONT_HAND, color: INK }}
              >
                {still.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="tentang" className="scroll-mt-24 bg-white pb-16 sm:pb-24">
      <div className={CONTAINER}>
        <div
          className="relative overflow-hidden rounded-[2.5rem] px-6 py-12 sm:px-12 sm:py-14"
          style={{ background: "#EEF3FF", boxShadow: `0 0 0 2px ${INK}, 0 8px 0 ${INK}` }}
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p
                className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em]"
                style={{ color: "#B8430B" }}
              >
                Tentang Khariszone
              </p>
              <Title as="h2" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>
                Satu karakter, <br />
                <span style={{ background: COLOR.sun, padding: "0 0.08em" }}>banyak cerita</span>
              </Title>
              <p className="mt-5 mb-0 max-w-[44ch] text-[17px] leading-[1.6]" style={{ color: INK }}>
                Khariszone itu rumah buat animasi AI: film pendek vertikal dengan karakter toon 3D yang
                dipakai ulang lintas cerita. Sotoy Level: Dewa baru permulaan — tema berikutnya bakal
                beda-beda, karakternya tetap satu semesta.
              </p>
              <p className="mt-4 mb-0 max-w-[44ch] text-[17px] leading-[1.6]" style={{ color: COLOR.muted }}>
                Semua dibuat penuh dari ide, naskah, desain set, sampai render 30 fps — siap upload
                ke Reels, TikTok, atau Shorts.
              </p>
            </div>
            <ol className="m-0 grid list-none gap-4 p-0">
              {PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex gap-4 rounded-2xl bg-white p-5"
                  style={{ boxShadow: `0 0 0 2px ${INK}` }}
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[18px] font-black"
                    style={{
                      background: item.color,
                      color: INK,
                      boxShadow: `0 0 0 2px ${INK}`,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="m-0 text-[20px] font-bold" style={{ color: INK, letterSpacing: "-0.02em" }}>
                      {item.title}
                    </h3>
                    <p className="mt-1 mb-0 text-[16px] leading-[1.55]" style={{ color: COLOR.muted }}>
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Share() {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2400);
  };

  return (
    <section id="bagikan" className="relative scroll-mt-24 overflow-hidden pb-16 pt-4 sm:pb-24">
      <div className={CONTAINER}>
        <div
          className="relative overflow-hidden rounded-[2.5rem] px-6 py-12 text-center sm:px-12 sm:py-16"
          style={{
            background: COLOR.orange,
            boxShadow: `0 0 0 3px ${INK}, 0 12px 0 ${INK}`,
          }}
        >
          <Doodle name="star" size={64} className="hp-bob absolute left-4 top-5 sm:left-10 sm:top-8" />
          <Doodle
            name="bolt"
            size={62}
            className="hp-bob absolute right-4 top-6 sm:right-12 sm:top-8"
            style={{ animationDelay: "-1.2s" }}
          />
          <Doodle
            name="heart"
            size={52}
            className="hp-bob absolute bottom-5 left-6 hidden sm:block"
            style={{ animationDelay: "-0.6s" }}
          />
          <Doodle
            name="spark"
            size={48}
            className="hp-bob absolute bottom-6 right-8 hidden sm:block"
            style={{ animationDelay: "-1.8s" }}
          />
          <Sticker bg="#fff" rotate={-4} size={22} className="mb-5 inline-block">
            Buat tongkrongan lo
          </Sticker>
          <Title as="h2" style={{ fontSize: "clamp(34px, 6vw, 72px)" }}>
            Ada temen kayak Alul?
          </Title>
          <p
            className="mx-auto mt-5 mb-0 max-w-[46ch] text-[18px] leading-[1.55] font-medium"
            style={{ color: INK }}
          >
            Kirim video ini ke dia. Diam-diam dia pasti sadar — atau malah bales &ldquo;gua nggak gitu
            ah&rdquo;.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={copyLink}
              className="hp-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[16px] font-semibold outline-none transition-transform hover:-translate-y-0.5 active:scale-95"
              style={{
                background: INK,
                color: "#fff",
                boxShadow: "0 0 0 2px #fff, 0 4px 0 #fff",
              }}
            >
              {copied === "copied"
                ? "Link disalin!"
                : copied === "failed"
                  ? "Salin manual dari address bar ya"
                  : "Salin link halaman ini"}
            </button>
            <LinkButton href={FILM.videoSrc} tone="white" download>
              Download MP4 · 86 MB
            </LinkButton>
          </div>
          <p
            role="status"
            aria-live="polite"
            className="mt-4 mb-0 h-5 text-[14px] font-semibold"
            style={{ color: INK }}
          >
            {copied === "copied" ? "Link siap di-paste ke chat atau story." : ""}
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: INK, color: "#fff" }}>
      <div
        className={`${CONTAINER} flex flex-col items-center justify-between gap-4 py-8 text-center sm:flex-row sm:text-left`}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Logo size={20} light />
          <span className="text-[15px]" style={{ color: "rgba(255,255,255,.72)" }}>
            {SITE.tagline} · Rilis #01: {FILM.title}
          </span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-5">
          <a
            href="#karya"
            className="hp-ring rounded-full text-[15px] font-semibold no-underline outline-none hover:underline"
            style={{ color: "#fff" }}
          >
            Karya
          </a>
          <a
            href="#tonton"
            className="hp-ring rounded-full text-[15px] font-semibold no-underline outline-none hover:underline"
            style={{ color: "#fff" }}
          >
            Tonton
          </a>
          <a
            href="#tentang"
            className="hp-ring rounded-full text-[15px] font-semibold no-underline outline-none hover:underline"
            style={{ color: "#fff" }}
          >
            Tentang
          </a>
          <a
            href={FILM.videoSrc}
            download
            className="hp-ring rounded-full text-[15px] font-semibold no-underline outline-none hover:underline"
            style={{ color: COLOR.sun }}
          >
            Download MP4
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function FilmPage() {
  return (
    <div
      lang="id"
      className="hp min-h-screen antialiased"
      style={{
        background: "#fff",
        color: INK,
        fontFamily: FONT_SANS,
        overflowX: "clip",
      }}
    >
      <style>{FONT_CSS + BASE_CSS}</style>
      <ClipDefs />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Works />
        <PlayerSection />
        <Story />
        <Stills />
        <About />
        <Share />
      </main>
      <Footer />
    </div>
  );
}
