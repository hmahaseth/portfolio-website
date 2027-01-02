"use client";
import React from "react";

// "Himanshu" and its underline, written as one unbroken line
const SIGNATURE =
  "M18 55C28 30 62 28 58 55C54 85 44 115 36 130C38 105 55 88 75 84C90 80 112 34 108 32C102 34 92 80 86 112C83 134 96 134 104 122" +
  "C114 110 120 100 124 92C121 105 114 128 122 130C130 132 136 120 140 110" +
  "C146 98 154 88 158 92C162 96 154 118 150 130C156 112 168 90 176 92C184 94 174 120 172 130C178 112 190 90 198 92C206 94 192 130 204 130C212 130 218 118 222 110" +
  "C228 96 246 86 256 94C244 84 224 100 224 116C224 136 246 132 256 94C252 108 244 130 254 130C262 130 268 118 272 110" +
  "C278 98 284 90 288 92C292 96 284 118 280 130C286 112 300 90 308 92C316 94 302 130 314 130C322 130 328 118 332 110" +
  "C340 100 346 92 350 88C350 100 364 108 362 120C360 134 340 134 334 124C344 134 366 130 376 112" +
  "C392 90 418 45 412 34C404 26 392 70 382 130C388 112 402 90 410 92C418 94 404 130 416 130C424 130 430 118 434 108" +
  "C438 100 440 96 442 92C438 108 430 130 442 130C452 130 462 108 468 92C464 108 456 130 468 130C476 130 484 122 490 114" +
  "C505 100 510 150 440 156C340 164 180 146 60 164";

const css = `
.ld{animation:ld-fade .4s 2.6s forwards}
.ld-sign{stroke-dasharray:100 100;animation:ld-sign 2.2s .1s cubic-bezier(.4,.1,.6,.9) both}
.ld-dot{animation:ld-dot .2s 2.2s both}
@keyframes ld-sign{from{stroke-dashoffset:100;opacity:0}1%{opacity:1}to{stroke-dashoffset:0}}
@keyframes ld-dot{from{opacity:0}}
@keyframes ld-fade{to{opacity:0}}
@media (prefers-reduced-motion:reduce){.ld,.ld-sign,.ld-dot{animation:none}}
`;

export default function Loader() {
  return (
    <div role="status" aria-label="Loading Himanshu's portfolio" className="ld fixed inset-0 z-50 flex select-none items-center justify-center bg-black">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <svg viewBox="0 0 540 190" aria-hidden="true" className="w-[min(92vw,720px)] overflow-visible">
        <g transform="translate(24 0) skewX(-10)">
          <path className="ld-sign" d={SIGNATURE} pathLength="100" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle className="ld-dot" cx="130" cy="74" r="3" fill="#fff" />
        </g>
      </svg>
    </div>
  );
}