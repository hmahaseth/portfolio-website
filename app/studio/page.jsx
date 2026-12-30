"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import bgImage from "@/public/images/bg-texture.png";

// VIDEOS: upload to YouTube (Unlisted is fine), then paste the ID.
// In youtube.com/watch?v=abc123XYZ00 the ID is abc123XYZ00
const videos = [
  { title: "Showreel", id: "" },
  { title: "Event Film", id: "" },
];

// PHOTOS: paste direct image links, e.g. from Cloudinary
const photos = [
  // "https://res.cloudinary.com/your-name/image/upload/f_auto,q_auto,w_800/photo1.jpg",
];

const css = `
.st-strip{height:14px;background:repeating-linear-gradient(90deg,transparent 0 10px,rgba(255,255,255,.25) 10px 22px,transparent 22px 32px);animation:st-roll 1s linear infinite}
.st-eq{width:4px;height:28px;border-radius:4px;background:#00bcd4;transform-origin:bottom;animation:st-eq .9s ease-in-out infinite alternate}
@keyframes st-roll{to{background-position:32px 0}}
@keyframes st-eq{from{transform:scaleY(.2)}}
@media (prefers-reduced-motion:reduce){.st-strip,.st-eq{animation:none}}
`;

// Running camera timecode, like a real recording screen
const Timecode = () => {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    <span className="font-mono text-xs tabular-nums text-zinc-300">
      {pad(Math.floor(seconds / 3600))}:{pad(Math.floor(seconds / 60) % 60)}:{pad(seconds % 60)}
    </span>
  );
};

// The heavy YouTube player loads only after a click
const Video = ({ title, id }) => {
  const [play, setPlay] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60">
      <div className="relative aspect-video">
        {play ? (
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : id ? (
          <button type="button" onClick={() => setPlay(true)} aria-label={`Play ${title}`} className="group absolute inset-0">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-70 transition group-hover:scale-105 group-hover:opacity-100" />
            <i className="fas fa-play absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 px-5 py-4" />
          </button>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <div aria-hidden="true" className="flex items-end gap-1">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span key={i} className="st-eq" style={{ animationDelay: `-${i * 0.23}s` }} />
              ))}
            </div>
            <span className="text-xs uppercase tracking-widest text-zinc-500">In the edit room</span>
          </div>
        )}
      </div>
      <p className="px-4 py-3 text-left text-sm font-semibold">{title}</p>
    </div>
  );
};

export default function StudioPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-x-hidden bg-zinc-950 px-4 pb-10 pt-28 text-white antialiased">
      <style>{css}</style>
      <div className="pointer-events-none fixed inset-0 z-0">
        <Image src={bgImage} alt="" fill priority quality={75} sizes="100vw" placeholder="blur" className="object-cover opacity-40 brightness-[0.45]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-zinc-950" />
      </div>

      <div data-aos="zoom-in" className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] text-center shadow-[0_24px_70px_-15px_rgba(0,0,0,0.8)] sm:backdrop-blur-2xl">
        <div aria-hidden="true" className="st-strip" />
        <div className="p-5 sm:p-10">
          <div className="mb-6 flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 motion-safe:animate-pulse" /> REC
            </span>
            <Timecode />
          </div>

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00bcd4]/20 bg-[#00bcd4]/10 text-[#00bcd4] motion-safe:animate-[spin_8s_linear_infinite]">
            <i className="fas fa-compact-disc text-2xl" />
          </div>
          <h1 data-aos="fade-up" className="mb-2 font-mono text-3xl font-black uppercase tracking-tighter sm:text-5xl">
            Signature Creative
          </h1>
          <h2 data-aos="fade-up" className="mb-5 text-xl font-bold uppercase tracking-widest text-[#00bcd4] sm:text-2xl">
            Studios
          </h2>
          <p data-aos="fade-up" className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Cinematography, visual storytelling and post-production. The full studio is
            in development, and new work will appear here.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {videos.map((video) => (
              <Video key={video.title} {...video} />
            ))}
          </div>

          {photos.length > 0 && (
            <div className="mt-6 flex snap-x gap-3 overflow-x-auto pb-2">
              {photos.map((src, i) => (
                <img key={src} src={src} alt={`Studio photo ${i + 1}`} loading="lazy" className="h-48 w-auto shrink-0 snap-center rounded-xl object-cover grayscale transition hover:grayscale-0" />
              ))}
            </div>
          )}

          <Link href="/" className="mt-8 inline-block w-full rounded-xl bg-gradient-to-b from-white via-zinc-200 to-zinc-400 px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-black transition active:scale-[0.98] sm:w-auto">
            <i className="fas fa-arrow-left mr-2 text-xs" /> Return to Portfolio
          </Link>
        </div>
        <div aria-hidden="true" className="st-strip" />
      </div>
    </main>
  );
}