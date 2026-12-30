"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import img1 from "../../public/images/himanshubg.png";

const words = ["Himanshu", "a Student", "a Developer", "a Photographer"];
const skills = ["Web Development", "Photography", "Videography", "Cinematography"];
const orbitIcons = ["camera", "code", "clapperboard"];

const css = `
.hx-in{animation:hx-up .7s cubic-bezier(.2,.8,.2,1) both}
.hx-letter{display:inline-block;white-space:pre;animation:hx-letter .5s cubic-bezier(.3,1.5,.5,1) both}
.hx-bar{transform-origin:left;animation:hx-bar 3s linear both}
.hx-blob{position:absolute;border-radius:9999px;filter:blur(60px);background:rgba(255,255,255,.09);animation:hx-drift 12s ease-in-out infinite alternate}
.hx-ring{background:conic-gradient(transparent 35%,#fff,transparent 70%,#71717a,transparent);animation:hx-spin 6s linear infinite}
.hx-orbit{animation:hx-spin 18s linear infinite}
.hx-upright{animation:hx-spin 18s linear infinite reverse}
.hx-float{animation:hx-float 5s ease-in-out infinite}
.hx-shine{position:relative;overflow:hidden}
.hx-shine::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,#fff,transparent);animation:hx-shine 3.5s ease-in-out infinite}
.hx-marquee{display:flex;width:max-content;animation:hx-slide 30s linear infinite}
@keyframes hx-up{from{opacity:0;transform:translateY(24px)}}
@keyframes hx-letter{from{opacity:0;transform:translateY(100%) rotate(12deg)}}
@keyframes hx-bar{from{transform:scaleX(0)}}
@keyframes hx-drift{to{transform:translate(60px,40px) scale(1.3)}}
@keyframes hx-spin{to{transform:rotate(360deg)}}
@keyframes hx-float{50%{transform:translateY(-8px)}}
@keyframes hx-shine{60%,100%{left:130%}}
@keyframes hx-slide{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){[class*="hx-"],.hx-shine::after{animation:none!important}}
`;

const terminalLines = [
  { text: "$ whoami" },
  { text: "Himanshu: student, developer, photographer" },
  { text: "$ cat about.txt" },
  { text: "I shoot the story and build the place where it lives. From photography and film to fast, friendly websites, I bring a creative eye and a developer's care to every project." },
  { text: "$ ls skills/" },
  { text: skills.join(" | ") },
  { text: "$ open links" },
  { text: "> Contact on LinkedIn", href: "https://www.linkedin.com/in/royal-empire/" },
  { text: "> Download CV", href: "/Himanshu-Mahaseth-CV.pdf", download: true },
  { text: "> View my work", href: "#projects" },
];

// Prints the hero details one line at a time
const HeroTerminal = ({ open, onClose }) => {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!open) return setShown(0);
    const timer = setInterval(() => setShown((n) => Math.min(n + 1, terminalLines.length)), 280);
    return () => clearInterval(timer);
  }, [open]);

  return (
    <div className={`relative min-h-[26rem] transition-all duration-500 ease-in-out [grid-area:1/1] ${open ? "opacity-100" : "invisible opacity-0 scale-[0.6]"}`}>
      <div className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-black/80 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          <span className="ml-2 font-mono text-xs text-zinc-500">himanshu@portfolio</span>
          <button type="button" onClick={onClose} className="ml-auto rounded-lg border border-white/20 px-3 py-1 text-xs text-white hover:bg-white/10">
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed text-zinc-300 sm:p-8 sm:text-sm">
          {terminalLines.slice(0, shown).map((line) => (
            <p key={line.text} className={line.text.startsWith("$") ? "mt-4 font-bold text-white first:mt-0" : "mt-1 break-words"}>
              {line.href ? (
                <a href={line.href} download={line.download} target={line.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" onClick={line.href === "#projects" ? onClose : undefined} className="underline underline-offset-4 hover:text-white">
                  {line.text}
                </a>
              ) : (
                line.text
              )}
            </p>
          ))}
          <span className="mt-2 inline-block h-4 w-2 animate-pulse bg-white" />
        </div>
      </div>
    </div>
  );
};

const HeroSection = () => {
  const [terminal, setTerminal] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 3000);
    return () => clearInterval(timer);
  }, []);

  const word = words[index];
  const delay = (s) => ({ animationDelay: `${s}s` });
  const button =
    "w-full rounded-xl px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide transition active:scale-95 sm:w-auto";

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-24 sm:px-6 lg:px-8">
      <style>{css}</style>
      {/* The card and terminal share one spot, so the page doesn't jump */}
      <div className="grid grid-cols-1">
      {/* Blur is off on phones to avoid flicker while things animate */}
      <div className={`min-w-0 transition-all duration-500 ease-in-out [grid-area:1/1] ${terminal ? "invisible opacity-0 scale-[0.6]" : ""} relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] sm:p-10 sm:backdrop-blur-xl`}>
        <div aria-hidden="true" className="hx-blob -left-16 -top-16 -z-10 h-56 w-56" />
        <div aria-hidden="true" className="hx-blob -bottom-20 right-0 -z-10 h-64 w-64" style={delay(-6)} />

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="order-2 flex min-w-0 flex-col items-center text-center md:order-1 md:col-span-7 md:items-start md:text-left">
            <h1 aria-label="Hi, I'm Himanshu" className="hx-in w-full font-black text-white">
              <span className="block font-mono text-xl uppercase tracking-tight sm:text-2xl">Hi I’m</span>
              {/* Fixed height and no wrapping, so changing words never move the page */}
              <span aria-hidden="true" className="mt-2 block h-[1.25em] overflow-hidden whitespace-nowrap text-[clamp(1.75rem,9vw,3rem)] leading-[1.25] tracking-tight md:text-[clamp(2rem,4.5vw,3.25rem)]">
                {word.split("").map((char, i) => (
                  <span key={`${index}-${i}`} className="hx-letter" style={delay(i * 0.04)}>
                    {char}
                  </span>
                ))}
              </span>
            </h1>
            <div aria-hidden="true" className="mt-2 h-0.5 w-32 overflow-hidden rounded bg-white/10">
              <div key={index} className="hx-bar h-full bg-white" />
            </div>

            <p className="hx-in mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base" style={delay(0.15)}>
              I shoot the story and build the place where it lives. From photography and
              film to fast, friendly websites, I bring a creative eye and a developer’s
              care to every project.
            </p>

            <div className="hx-in mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start" style={delay(0.3)}>
              <a href="https://www.linkedin.com/in/royal-empire/" target="_blank" rel="noopener noreferrer" className={`hx-shine bg-gradient-to-b from-white to-zinc-400 text-black ${button}`}>
                Contact
              </a>
              <a href="/Himanshu-Mahaseth-CV.pdf" download className={`border border-white/20 bg-white/5 text-white hover:border-white/50 ${button}`}>
                Download CV
              </a>
              <a href="#projects" className={`text-zinc-300 hover:text-white ${button}`}>
                View work ↓
              </a>
              <button type="button" onClick={() => setTerminal(true)} className={`border border-white/20 font-mono text-white hover:bg-white/10 ${button}`}>
                &gt;_ Terminal
              </button>
            </div>
          </div>

          <div className="order-1 flex justify-center py-4 md:order-2 md:col-span-5">
            <div className="hx-float relative aspect-square w-[min(58vw,13rem)] md:w-full md:max-w-[18rem]">
              <div aria-hidden="true" className="hx-ring absolute -inset-1.5 rounded-full" />
              <div className="absolute inset-0 overflow-hidden rounded-full bg-zinc-950">
                <Image src={img1} alt="Himanshu Profile Picture" fill priority sizes="(max-width: 768px) 208px, 288px" className="object-cover" />
              </div>
              {orbitIcons.map((icon, i) => (
                <div key={icon} aria-hidden="true" className="hx-orbit pointer-events-none absolute -inset-1" style={delay(-i * 6)}>
                  <div className="absolute left-1/2 top-0 -ml-4 -mt-4 h-8 w-8 sm:-ml-5 sm:-mt-5 sm:h-10 sm:w-10">
                    <div className="hx-upright flex h-full w-full items-center justify-center rounded-full bg-white shadow-lg" style={delay(-i * 6)}>
                      <img src={`https://cdn.jsdelivr.net/npm/lucide-static@0.469.0/icons/${icon}.svg`} alt="" width="20" height="20" className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scrolling skills strip */}
        <div className="mt-8 overflow-hidden border-t border-white/10 pt-4">
          <ul className="hx-marquee">
            {[...skills, ...skills, ...skills, ...skills].map((skill, i) => (
              <li key={i} aria-hidden={i >= skills.length} className="whitespace-nowrap pr-8 text-xs uppercase tracking-widest text-zinc-500">
                ✦ {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <HeroTerminal open={terminal} onClose={() => setTerminal(false)} />
      </div>
    </section>
  );
};

export default HeroSection;