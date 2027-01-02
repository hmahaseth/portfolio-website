"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bebas_Neue } from "next/font/google";

const display = Bebas_Neue({ subsets: ["latin"], weight: "400" });

// ===== EDIT YOUR CONTENT HERE =====
const EMAIL = "contact@himanshumahaseth.com.np";

// Video: add the YouTube id. Photo: add a direct image link in src.
// wide: true makes a tile span two columns.
const gallery = [
  { type: "film", title: "Showreel", id: "", wide: true },
  { type: "film", title: "Event Film", id: "" },
  { type: "photo", title: "Portraits", src: "" },
  { type: "photo", title: "Behind the Scenes", src: "" },
  { type: "photo", title: "Street Frames", src: "" },
];
// ==================================

const filters = [
  ["all", "Everything"],
  ["film", "Films"],
  ["photo", "Photos"],
];

const css = `
.st-bar{position:fixed;left:0;right:0;height:50vh;background:#000;z-index:50;pointer-events:none;animation:st-open 1.4s .3s cubic-bezier(.7,0,.2,1) forwards}
@keyframes st-open{to{height:0;visibility:hidden}}
.st-dialog::backdrop{background:rgba(0,0,0,.96)}
.st-word{display:inline-block;opacity:0;animation:st-rise .9s cubic-bezier(.2,.8,.2,1) forwards}
.st-tile{opacity:0;animation:st-rise .8s ease-out forwards}
.st-tilt{transition:transform .2s ease-out}
.st-grain{position:fixed;inset:-50%;pointer-events:none;z-index:40;opacity:.09;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:st-grain .6s steps(4) infinite}
@keyframes st-grain{25%{transform:translate(3%,-4%)}50%{transform:translate(-4%,2%)}75%{transform:translate(2%,3%)}}
.st-backdrop{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse 80% 55% at 50% -5%,rgba(232,165,48,.22),transparent 70%),radial-gradient(circle at 100% 100%,rgba(232,165,48,.1),transparent 45%),radial-gradient(circle at 0% 70%,rgba(255,255,255,.07),transparent 40%),linear-gradient(180deg,#141414,#050505 60%,#000)}
.st-star{position:fixed;border-radius:50%;background:#fff;pointer-events:none;animation:st-twinkle 3s ease-in-out infinite alternate}
.st-clap{transform-origin:6px 100%;animation:st-clap .5s ease-in}
.st-spark{position:absolute;left:50%;top:40%;pointer-events:none;animation:st-burst .8s ease-out forwards}
.st-film{background:#000;padding:14px 6px;border-radius:8px;position:relative}
.st-film::before,.st-film::after{content:"";position:absolute;left:8px;right:8px;height:6px;background:repeating-linear-gradient(90deg,#ddd 0 8px,transparent 8px 18px)}
.st-film::before{top:4px}.st-film::after{bottom:4px}
@keyframes st-twinkle{from{opacity:.1;transform:scale(.6)}to{opacity:.9;transform:scale(1.3)}}
@keyframes st-clap{0%,100%{transform:rotate(0)}50%{transform:rotate(-28deg)}}
@keyframes st-burst{to{transform:translate(var(--dx),var(--dy)) rotate(180deg);opacity:0}}
.st-eroded{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='e'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.09' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -12 0 0 0 7.6'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23e)'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='e'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.09' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -12 0 0 0 7.6'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23e)'/%3E%3C/svg%3E");-webkit-mask-size:300px;mask-size:300px}
.st-shoot,.st-shoot *:not(dialog,dialog *){cursor:none}
.st-dark{position:fixed;inset:0;z-index:9998;pointer-events:none;background:radial-gradient(circle 190px at var(--cx,50%) var(--cy,50%),transparent 0,transparent 55%,rgba(0,0,0,.97) 100%)}
.st-finder{position:fixed;left:var(--cx,50%);top:var(--cy,50%);z-index:9999;width:180px;height:120px;margin:-60px 0 0 -90px;pointer-events:none;--c:linear-gradient(#fff,#fff);background:var(--c) 0 0/24px 2px,var(--c) 0 0/2px 24px,var(--c) 100% 0/24px 2px,var(--c) 100% 0/2px 24px,var(--c) 0 100%/24px 2px,var(--c) 0 100%/2px 24px,var(--c) 100% 100%/24px 2px,var(--c) 100% 100%/2px 24px,var(--c) 50% 50%/14px 1px,var(--c) 50% 50%/1px 14px;background-repeat:no-repeat}
.st-flash{position:fixed;inset:0;z-index:9999;pointer-events:none;background:#fff;opacity:0;animation:st-flash .35s ease-out}
@keyframes st-flash{from{opacity:.85}}
.st-light{position:fixed;inset:0;pointer-events:none;background:radial-gradient(450px circle at var(--x,50%) var(--y,30%),rgba(232,165,48,.16),transparent 70%)}
.st-sweep{position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.12) 50%,transparent 65%);animation:st-sweep 3s ease-in-out infinite}
.st-eq{width:5px;height:36px;background:#fff;border-radius:4px;transform-origin:bottom;animation:st-eq .8s ease-in-out infinite alternate}
.st-track{display:flex;width:max-content;animation:st-marquee 20s linear infinite}
.st-zoom{animation:st-zoom .5s ease-out}
.st-progress{height:3px;background:#e8a530;transform-origin:left;animation:st-grow 3.5s linear forwards}
@keyframes st-rise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes st-sweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes st-eq{from{transform:scaleY(.2)}}
@keyframes st-marquee{to{transform:translateX(-50%)}}
@keyframes st-zoom{from{opacity:0;transform:scale(.9)}}
@keyframes st-grow{from{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.st-flash,.st-bar,.st-spark,.st-grain,.st-sweep,.st-light,.st-progress{display:none}.st-word,.st-tile{animation:none;opacity:1}.st-eq,.st-track,.st-zoom,.st-star,.st-clap{animation:none}}
`;

const isReady = (item) => Boolean(item.id || item.src);
const thumb = (item) =>
  item.type === "film" ? `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg` : item.src;

// 3D tilt that follows the mouse
const tilt = (e) => {
  if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
};

const Tile = ({ item, onOpen, order }) => {
  const ready = isReady(item);
  return (
    <div className={`st-tile st-film ${item.wide ? "sm:col-span-2" : ""}`} style={{ animationDelay: `${order * 0.15}s` }}>
    <div className="st-tilt" onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>
    <button
      type="button"
      disabled={!ready}
      onClick={onOpen}
      className={`group relative block w-full aspect-[4/3] overflow-hidden rounded-md bg-neutral-900 text-left ring-white transition-shadow hover:shadow-[0_0_40px_rgba(232,165,48,.5)] focus-visible:outline-none focus-visible:ring-2 ${item.wide ? "sm:aspect-[8/3]" : ""}`}
    >
      {ready ? (
        <img src={thumb(item)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105" />
      ) : (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-neutral-800 to-black text-sm text-neutral-400">
          <span aria-hidden="true" className="flex items-end gap-1">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span key={i} className="st-eq" style={{ animationDelay: `-${i * 0.23}s` }} />
            ))}
          </span>
          Coming soon
          <span aria-hidden="true" className="st-sweep" />
        </span>
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-[#e8a530] opacity-0 mix-blend-multiply transition duration-500 group-enabled:group-hover:opacity-80 group-disabled:group-hover:opacity-50" />
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent p-4 pt-10">
        <span className={`${display.className} text-2xl tracking-wide`}>{item.title}</span>
        {ready && <i aria-hidden="true" className={`fas ${item.type === "film" ? "fa-play" : "fa-expand"} text-white`} />}
      </span>
    </button>
    </div>
    </div>
  );
};

// Full screen viewer: arrows, swipe, Esc and photo slideshow
const Viewer = ({ items, index, setIndex }) => {
  const ref = useRef(null);
  const touchX = useRef(0);
  const [auto, setAuto] = useState(false);
  const item = items[index];
  const move = (step) => setIndex((index + step + items.length) % items.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog.close();
    };
  }, []);

  useEffect(() => {
    if (!auto || item.type !== "photo") return;
    const timer = setTimeout(() => move(1), 3500);
    return () => clearTimeout(timer);
  }, [auto, index]);

  const control = "rounded-full border border-white/20 px-5 py-2 text-sm hover:bg-white/10";

  return (
    <dialog
      ref={ref}
      aria-label={item.title}
      onCancel={(e) => {
        e.preventDefault();
        setIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
      }}
      className="st-dialog m-auto w-[min(94vw,64rem)] bg-transparent text-white"
    >
      <div key={index} className="st-zoom">
      {item.type === "film" ? (
        <iframe
          key={item.id}
          className="aspect-video w-full"
          src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1`}
          title={item.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <img src={item.src} alt={item.title} className="mx-auto max-h-[75vh] w-auto" />
      )}
      </div>
      {auto && item.type === "photo" && <div key={`bar-${index}`} className="st-progress mt-2" />}
      <p className="mt-3 text-center text-sm text-neutral-300">
        {item.title}, {index + 1} of {items.length}
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button type="button" className={control} onClick={() => move(-1)}>Previous</button>
        <button type="button" className={control} onClick={() => move(1)}>Next</button>
        {item.type === "photo" && (
          <button type="button" className={control} onClick={() => setAuto(!auto)}>
            {auto ? "Pause slideshow" : "Play slideshow"}
          </button>
        )}
        <button type="button" className={control} onClick={() => setIndex(null)}>Close</button>
      </div>
    </dialog>
  );
};

// Click the clapperboard: it claps, counts the take and throws sparks
const Clapper = () => {
  const [take, setTake] = useState(0);
  const stripes = "repeating-linear-gradient(115deg,#fff 0 18px,#000 18px 36px)";
  return (
    <button type="button" onClick={() => setTake(take + 1)} aria-label="Clap the clapperboard" className="relative mx-auto mt-8 block w-44 -rotate-3 transition hover:rotate-0 hover:scale-105">
      <span key={take} className={`block h-6 rounded-sm border border-white/60 ${take ? "st-clap" : ""}`} style={{ background: stripes }} />
      <span className={`${display.className} block rounded-b-lg border border-white/60 bg-black py-4 text-3xl tracking-wide`}>
        {take ? `Action! Take ${take}` : "Tap to clap"}
      </span>
      {take > 0 &&
        Array.from({ length: 12 }, (_, i) => (
          <span key={`${take}-${i}`} aria-hidden="true" className={`st-spark text-2xl ${i % 2 ? "text-[#e8a530]" : "text-white"}`} style={{ "--dx": `${Math.round(Math.cos(i * 0.524) * 150)}px`, "--dy": `${Math.round(Math.sin(i * 0.524) * 110)}px` }}>
            ✦
          </span>
        ))}
    </button>
  );
};

// Camera mode: the page goes dark and the viewfinder lights what it points at
const CameraMode = () => {
  const [on, setOn] = useState(false);
  const [shots, setShots] = useState(0);
  const layer = useRef(null);

  useEffect(() => {
    if (!on) return;
    const aim = (e) => {
      const point = e.touches ? e.touches[0] : e;
      layer.current.style.setProperty("--cx", `${point.clientX}px`);
      layer.current.style.setProperty("--cy", `${point.clientY}px`);
    };
    const shoot = (e) => {
      aim(e);
      if (!e.target.closest("[data-camera]")) setShots((n) => n + 1);
    };
    const exit = (e) => e.key === "Escape" && setOn(false);
    const main = document.querySelector("main");
    main.classList.add("st-shoot");
    window.addEventListener("pointermove", aim);
    window.addEventListener("pointerdown", shoot);
    window.addEventListener("touchmove", aim, { passive: true });
    window.addEventListener("keydown", exit);
    return () => {
      main.classList.remove("st-shoot");
      window.removeEventListener("pointermove", aim);
      window.removeEventListener("pointerdown", shoot);
      window.removeEventListener("touchmove", aim);
      window.removeEventListener("keydown", exit);
    };
  }, [on]);

  return (
    <>
      <button
        type="button"
        data-camera
        aria-pressed={on}
        onClick={() => {
          setOn(!on);
          setShots(0);
        }}
        className={`rounded-full border border-white/40 bg-black px-6 py-3 font-bold ${on ? "fixed bottom-6 left-1/2 z-[10000] -translate-x-1/2" : "mx-auto mt-6 block"}`}
      >
        <i aria-hidden="true" className="fas fa-camera mr-2" />
        {on ? `Exit camera (${shots} shots)` : "Camera mode"}
      </button>
      {on && (
        <div ref={layer} aria-hidden="true">
          <div className="st-dark" />
          <div className="st-finder">
            <span className="absolute left-2 top-2 flex items-center gap-1 text-xs font-bold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#e8a530]" /> REC
            </span>
          </div>
          {shots > 0 && <div key={shots} className="st-flash" />}
        </div>
      )}
    </>
  );
};

export default function StudioPage() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const shown = gallery.filter((g) => filter === "all" || g.type === filter);
  const playable = shown.filter(isReady);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "Signature Creative Studios", url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
      }
    } catch {}
  };
  const spotlight = (e) => {
    e.currentTarget.style.setProperty("--x", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY}px`);
  };

  return (
    <main onPointerMove={spotlight} className="relative min-h-screen overflow-x-hidden bg-black px-4 pb-16 pt-28 text-white antialiased">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div aria-hidden="true" className="st-bar top-0" />
      <div aria-hidden="true" className="st-bar bottom-0" />

      <div aria-hidden="true" className="st-backdrop" />

      <div aria-hidden="true" className="st-light" />
      <div aria-hidden="true" className="st-grain" />
      {Array.from({ length: 45 }, (_, i) => (
        <span key={i} aria-hidden="true" className="st-star" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 97}%`, width: (i % 3) + 1, height: (i % 3) + 1, animationDelay: `-${(i % 7) * 0.6}s` }} />
      ))}

      <div className="relative mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <h1 className={`${display.className} text-[clamp(3.5rem,12vw,9rem)] leading-[0.9]`}>
            {["Welcome to my", "Cinematic", "Universe"].map((line, i) => (
              <span key={line} className={`st-word block ${i === 0 ? "text-[0.45em]" : ""} ${line === "Cinematic" ? "st-eroded" : ""}`} style={{ animationDelay: `${0.8 + i * 0.25}s` }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-5 max-w-md text-neutral-300">
            Cinematography, visual storytelling and post-production.
          </p>
          <Clapper />
          <CameraMode />
        </header>

        <div aria-hidden="true" className="relative left-1/2 mb-12 h-32 w-screen -translate-x-1/2">
          {[["top-8 -rotate-3 bg-[#e8a530] text-black", "normal"], ["top-12 rotate-2 bg-white text-black", "reverse"]].map(([look, direction]) => (
            <div key={direction} className={`absolute -left-4 -right-4 overflow-hidden py-2 shadow-xl ${look}`}>
              <div className={`st-track ${display.className} text-2xl tracking-wide`} style={{ animationDirection: direction }}>
                {[0, 1].map((n) => (
                  <span key={n} className="whitespace-pre">{"Lights   ✦   Camera   ✦   Action   ✦   ".repeat(6)}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div role="group" aria-label="Filter gallery" className="mb-6 flex justify-center gap-2">
          {filters.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${filter === key ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {shown.map((item) => (
            <Tile key={`${filter}-${item.title}`} order={shown.indexOf(item)} item={item} onOpen={() => setOpen(playable.indexOf(item))} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {EMAIL && (
            <a href={`mailto:${EMAIL}?subject=Project enquiry`} className="rounded-full bg-white px-8 py-3 font-bold text-black">
              Book a shoot
            </a>
          )}
          <button type="button" onClick={share} className="rounded-full border border-white/25 px-8 py-3 font-bold hover:bg-white/10">
            {copied ? "Link copied" : "Share this page"}
          </button>
          <Link href="/" className="rounded-full border border-white/25 px-8 py-3 font-bold hover:bg-white/10">
            Return to portfolio
          </Link>
        </div>
      </div>

      {open !== null && <Viewer items={playable} index={open} setIndex={setOpen} />}
    </main>
  );
}