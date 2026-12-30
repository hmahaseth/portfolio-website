"use client";
import React, { useEffect, useRef, useState } from "react";

const achievements = [
  { label: "Photography Projects", count: 3852 },
  { label: "Cinematography Projects", count: 559 },
  { label: "Websites Created or Contributed", count: 11 },
];

const css = `
.ac-card{width:240px;padding:2rem 1.5rem;text-align:center;border-radius:20px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);box-shadow:0 20px 40px -15px rgba(0,0,0,.5);transition:all .4s cubic-bezier(.16,1,.3,1);cursor:pointer}
.ac-card:hover{transform:translateY(-6px);background:rgba(255,255,255,.06);border-color:rgba(0,188,212,.4);box-shadow:0 0 35px rgba(0,188,212,.25)}
.ac-arc{stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 2.2s cubic-bezier(.3,1.2,.4,1)}
.ac-needle{transform-origin:100px 100px;transform:rotate(-90deg);transition:transform 2.2s cubic-bezier(.3,1.4,.4,1)}
.ac-on .ac-arc{stroke-dashoffset:15}
.ac-on .ac-needle{transform:rotate(63deg)}
.ac-card:hover .ac-needle{animation:ac-rev .25s ease-in-out infinite alternate}
.ac-reel{display:flex;flex-direction:column;transition:transform 2s cubic-bezier(.16,1,.3,1)}
.ac-reel span{height:1em;line-height:1em}
@keyframes ac-rev{from{transform:rotate(63deg)}to{transform:rotate(72deg)}}
@media (prefers-reduced-motion:reduce){.ac-arc,.ac-needle,.ac-reel{transition:none}.ac-card:hover .ac-needle{animation:none}}
`;

// Each digit is a vertical reel that rolls to its number
const RollingNumber = ({ value, run }) => {
  const chars = value.toLocaleString("en-US").split("");

  return (
    <div aria-hidden="true" style={{ display: "flex", justifyContent: "center", height: "1em", overflow: "hidden", fontVariantNumeric: "tabular-nums" }}>
      {chars.map((char, i) =>
        char === "," ? (
          <span key={i} style={{ lineHeight: "1em" }}>,</span>
        ) : (
          <span key={i} className="ac-reel" style={{ transform: `translateY(-${run ? 10 + Number(char) : 0}em)`, transitionDelay: `${i * 0.12}s` }}>
            {Array.from({ length: 20 }, (_, n) => (
              <span key={n}>{n % 10}</span>
            ))}
          </span>
        )
      )}
      <span style={{ lineHeight: "1em" }}>+</span>
    </div>
  );
};

const AchievementSection = () => {
  const [run, setRun] = useState(false);
  const gridRef = useRef(null);

  // Start when visible, reset when out of view so it replays
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.3) setRun(true);
      else if (!entry.isIntersecting) setRun(false);
    }, { threshold: [0, 0.3] });
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ padding: "5rem 2rem", color: "white", textAlign: "center" }}>
      <style>{css}</style>
      <h2 style={{ fontSize: "2.25rem", fontWeight: 900, letterSpacing: "-0.03em", textTransform: "uppercase", fontFamily: "var(--font-mono), monospace", marginBottom: "3rem" }}>
        Achievements
      </h2>
      <div ref={gridRef} style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "2rem", maxWidth: 1200, margin: "0 auto" }}>
        {achievements.map(({ label, count }) => (
          <div key={label} className={`ac-card ${run ? "ac-on" : ""}`}>
            <svg viewBox="0 0 200 112" width="100%" aria-hidden="true" fill="none" strokeLinecap="round">
              <path d="M20 100 A80 80 0 0 1 180 100" stroke="rgba(255,255,255,.08)" strokeWidth="8" />
              <path className="ac-arc" pathLength="100" d="M20 100 A80 80 0 0 1 180 100" stroke="#00bcd4" strokeWidth="8" />
              <path d="M36 100 A64 64 0 0 1 164 100" stroke="rgba(255,255,255,.3)" strokeWidth="6" strokeDasharray="2 14.75" strokeLinecap="butt" />
              <line className="ac-needle" x1="100" y1="100" x2="100" y2="38" stroke="white" strokeWidth="3" />
              <circle cx="100" cy="100" r="7" fill="white" />
            </svg>

            <h3 aria-label={`${count.toLocaleString("en-US")}+`} style={{ fontSize: "2.75rem", fontWeight: 800, color: "#00bcd4", margin: "1rem 0 0.5rem", fontFamily: "var(--font-sans), sans-serif" }}>
              <RollingNumber value={count} run={run} />
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#a1a1aa", fontWeight: 500, margin: 0, lineHeight: 1.4 }}>
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementSection;