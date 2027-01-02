"use client";
import React, { useEffect, useState } from "react";
import { Saira_Semi_Condensed } from "next/font/google";

const font = Saira_Semi_Condensed({ subsets: ["latin"], weight: ["600"] });

// ===== EDIT THE GAUGES HERE =====
const SPEED = { id: "speed", max: 200, step: 20, minor: 10, idle: 0, unit: "mph" };
const RPM = { id: "rpm", max: 8, step: 1, minor: 0.5, idle: 0.8, redline: 6.5, unit: "1/min x 1000", badge: "SCS" };
const FUEL = { id: "fuel", max: 1, step: 0.5, minor: 0.25, idle: 0.6, sweep: 80, labels: ["0", "1/2", "1"], unit: "fuel", small: true };
const TEMP = { id: "temp", max: 2, step: 1, minor: 0.5, idle: 0.9, sweep: 80, labels: ["160", "250", "340"], unit: "°F", small: true };
const DURATION = 3800; // ms before the loader starts to fade
// ================================

const point = (deg, r) => {
  const rad = (deg * Math.PI) / 180;
  return [(100 + r * Math.sin(rad)).toFixed(2), (100 - r * Math.cos(rad)).toFixed(2)];
};
const arc = (from, to, r) =>
  `M ${point(from, r)} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${point(to, r)}`;

const Gauge = ({ id, max, step, minor, idle, unit, redline, badge, labels, small, sweep = 120 }) => {
  const angle = (v) => -sweep + (v / max) * sweep * 2;
  const glow = `url(#glow-${id})`;
  return (
    <svg viewBox="0 0 200 214" className={small ? "ic-small" : "ic-big"} aria-hidden="true">
      <defs>
        <filter id={`glow-${id}`} filterUnits="userSpaceOnUse" x="-10" y="-10" width="220" height="234" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="blur" />
          <feComponentTransfer in="blur" result="soft">
            <feFuncA type="linear" slope="0.55" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="soft" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`chrome-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9e9ee" />
          <stop offset=".25" stopColor="#5b5b63" />
          <stop offset=".5" stopColor="#b9b9c2" />
          <stop offset=".75" stopColor="#34343a" />
          <stop offset="1" stopColor="#a6a6ae" />
        </linearGradient>
        <radialGradient id={`face-${id}`}>
          <stop offset="0" stopColor="#3a0508" />
          <stop offset=".45" stopColor="#120305" />
          <stop offset="1" stopColor="#050506" />
        </radialGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".2" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`cap-${id}`} cx=".35" cy=".3">
          <stop offset="0" stopColor="#55555c" />
          <stop offset=".35" stopColor="#17171a" />
          <stop offset="1" stopColor="#030303" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="100" r="97" fill={`url(#face-${id})`} />
      <circle cx="100" cy="100" r="98.5" fill="none" stroke="#08080a" strokeWidth="3" />
      <circle cx="100" cy="100" r="95" fill="none" stroke={`url(#chrome-${id})`} strokeWidth={small ? 5 : 3.5} />
      <circle cx="100" cy="100" r="92.5" fill="none" stroke="#000" strokeWidth="2" />
      <circle cx="100" cy="100" r="78" fill="none" stroke="#fff" strokeOpacity=".09" />

      <g className="ic-glow" filter={glow}>
        {Array.from({ length: Math.round(max / minor) + 1 }, (_, i) => {
          const value = i * minor;
          const major = Number.isInteger(value / step);
          const color = redline && value >= redline ? (value >= max - 0.5 ? "#ff2a12" : "#ffc21a") : "#fff";
          const [x1, y1] = point(angle(value), 91);
          const [x2, y2] = point(angle(value), major ? 81 : 85);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={major ? 2.6 : 1.3} strokeLinecap="round" />;
        })}
        {redline && <path d={arc(angle(redline), sweep, 94)} fill="none" stroke="#ff8a10" strokeWidth="1.8" />}
        {Array.from({ length: Math.round(max / step) + 1 }, (_, i) => {
          const [x, y] = point(angle(i * step), small ? 58 : 68);
          return (
            <text key={i} x={x} y={y} fill="#fff" fontSize={small ? 22 : 13.5} textAnchor="middle" dominantBaseline="central">
              {labels ? labels[i] : i * step}
            </text>
          );
        })}
        <text x="100" y={small ? 160 : 62} fill="#fff" fontSize={small ? 22 : 11} textAnchor="middle">{unit}</text>
        {badge && <text x="100" y="150" fill="#fff" fontSize="18" fontStyle="italic" textAnchor="middle">{badge}</text>}
        {!small && <path d={arc(145, 215, 106)} fill="none" stroke="#2f7fc4" strokeWidth="3" strokeLinecap="round" />}
      </g>

      <g filter={glow}>
        <g className="ic-needle" style={{ "--zero": `${-sweep}deg`, "--full": `${sweep}deg`, "--idle": `${angle(idle)}deg` }}>
          <polygon points="96.8,100 99.4,12 100.6,12 103.2,100" fill="#ff2410" />
          <line x1="100" y1="92" x2="100" y2="16" stroke="#ffd0a0" strokeWidth="1" />
        </g>
      </g>
      {/* Glossy centre cap */}
      <circle cx="100" cy="100" r={small ? 20 : 16} fill={`url(#cap-${id})`} stroke="#8e1016" strokeWidth="1.5" filter={glow} />

      {/* Glass reflection over the dial */}
      <path d="M 14 88 C 20 38 56 10 100 10 C 144 10 180 38 186 88 C 140 66 60 66 14 88 Z" fill={`url(#glass-${id})`} />
      <path d={arc(-68, -22, 90)} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

const css = `
.ic{position:fixed;inset:0;z-index:10001;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:radial-gradient(ellipse 80% 35% at 50% 12%,#2a0a0c,#000 70%);color:#fff;cursor:pointer;transition:opacity .5s}
.ic-out{opacity:0;pointer-events:none}
.ic::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 22%,rgba(255,255,255,.055) 34%,rgba(255,255,255,.015) 44%,transparent 45%,transparent 68%,rgba(255,255,255,.03) 74%,transparent 82%)}
.ic-visor{width:min(94vw,1200px);height:70px;margin-bottom:-30px;border-radius:50% 50% 0 0/100% 100% 0 0;border-top:3px solid #3b3134;background:linear-gradient(180deg,rgba(255,190,180,.13),transparent);box-shadow:0 -10px 30px -12px rgba(255,40,30,.45)}
.ic-big,.ic-small{filter:drop-shadow(0 14px 18px #000)}
.ic-hazard{display:flex;align-items:center;gap:clamp(24px,12vw,150px);animation:ic-blink .7s 1s steps(1) infinite}
.ic-arrow{width:38px;fill:#22e255;filter:drop-shadow(0 0 5px #22e25599)}
@keyframes ic-blink{50%{opacity:.12}}
.ic-row{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;column-gap:1vw;width:100%}
.ic-big{width:min(34vw,360px);height:auto}
.ic-small{width:min(13vw,140px);height:auto}
.ic-park{align-self:center;display:flex;flex-direction:column;align-items:center;gap:6px;color:#ff3a2a;font-size:15px}
.ic-p{width:28px;height:28px;border:2px solid;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 5px #ff2a1a88}
.ic-info{display:flex;align-items:baseline;justify-content:space-between;gap:24px;width:min(88vw,700px);padding:10px 4px;border-top:1px solid #2f7fc4;font-size:16px;text-shadow:0 0 3px #fff5}
.ic-info b{font-size:28px}
.ic-needle{transform-origin:100px 100px;transform:rotate(var(--idle));animation:ic-sweep 2.4s .8s cubic-bezier(.45,0,.55,1) backwards}
@keyframes ic-sweep{0%{transform:rotate(var(--zero))}45%,55%{transform:rotate(var(--full))}100%{transform:rotate(var(--idle))}}
.ic-glow,.ic-park,.ic-info{animation:ic-on .7s .4s backwards}
@keyframes ic-on{0%{opacity:.05}30%{opacity:.9}45%{opacity:.2}100%{opacity:1}}
@media (max-width:640px){.ic-big{width:48vw}.ic-small{width:24vw;order:2}.ic-park{order:3;width:100%}}
.ic-wait *:not(.ic,.ic *){animation-play-state:paused !important}
@media (prefers-reduced-motion:reduce){.ic,.ic-hazard,.ic-glow,.ic-park,.ic-info,.ic-needle{animation:none;transition:none}}
`;

export default function StudioLayout({ children }) {
  const [phase, setPhase] = useState("on"); // on -> out -> done
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 800 : DURATION;
    const timer = setTimeout(() => setPhase("out"), wait);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase !== "out") return;
    const timer = setTimeout(() => setPhase("done"), 500);
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <div className={phase === "on" ? "ic-wait" : undefined}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {phase !== "done" && (
        <div role="status" aria-label="Loading. Tap to skip." onClick={() => setPhase("out")} className={`ic ${font.className} ${phase === "out" ? "ic-out" : ""}`}>
          <div className="ic-visor" aria-hidden="true" />
          <div className="ic-hazard" aria-hidden="true">
            <svg viewBox="0 0 40 30" className="ic-arrow"><path d="M2 15 18 2V9H38V21H18V28Z" /></svg>
            <svg viewBox="0 0 40 30" className="ic-arrow"><path d="M38 15 22 2V9H2V21H22V28Z" /></svg>
          </div>
          <div className="ic-row">
            <Gauge {...FUEL} />
            <Gauge {...SPEED} />
            <div className="ic-park" aria-hidden="true">
              <span className="ic-p">P</span>
            </div>
            <Gauge {...RPM} />
            <Gauge {...TEMP} />
          </div>
          <div className="ic-info">
            <span>{time}</span>
            <span><b>0</b> {SPEED.unit}</span>
            <span>Signature Creative Studios</span>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}