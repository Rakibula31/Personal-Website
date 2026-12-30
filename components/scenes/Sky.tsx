"use client";

import { useRef } from "react";
import { useSchedule } from "@/hooks/useSchedule";
import { C, rng } from "./common";

const STAR_POS: [number, number][] = [[295, 64], [693, 96], [524, 154], [70, 231], [903, 198], [1260, 62], [1330, 176], [1560, 77], [120, 130], [1100, 120], [780, 40]];
const CLOUDS = [
  { y: 70, s: 1, dur: 210, delay: 20 },
  { y: 160, s: 0.8, dur: 260, delay: 140 },
  { y: 40, s: 1.25, dur: 320, delay: 230 },
  { y: 195, s: 0.7, dur: 240, delay: 70 },
  { y: 110, s: 0.9, dur: 290, delay: 190 },
];

export function Cloud({ y, s, dur, delay, fill }: { y: number; s: number; dur: number; delay: number; fill: string }) {
  return (
    <g className="cloud" style={{ animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}>
      <g transform={`translate(0 ${y}) scale(${s})`} fill={fill} stroke="none">
        <circle cx="38" cy="30" r="22" />
        <circle cx="76" cy="20" r="28" />
        <circle cx="116" cy="30" r="22" />
        <rect x="16" y="30" width="122" height="22" rx="11" />
      </g>
    </g>
  );
}

export function ShootingStar() {
  const pos = useRef<SVGGElement>(null);
  const star = useRef<SVGGElement>(null);
  useSchedule(() => {
    const p = pos.current, s = star.current;
    if (!p || !s) return;
    p.setAttribute("transform", `translate(${500 + Math.random() * 1000} ${25 + Math.random() * 110})`);
    s.animate(
      [
        { opacity: 0, transform: "translate(0px,0px)" },
        { opacity: 1, offset: 0.15 },
        { opacity: 1, offset: 0.7 },
        { opacity: 0, transform: "translate(-340px,170px)" },
      ],
      { duration: 1100, easing: "ease-in" },
    );
  }, 16000, 38000, { first: 5000 });
  return (
    <g ref={pos}>
      <g ref={star} opacity="0">
        <path d="M0 0L90 -45" stroke="url(#ss-tail)" strokeWidth="5" />
        <path d="M0 -9V9M-9 0H9" stroke={C.cream} strokeWidth="4" />
      </g>
    </g>
  );
}

/**
 * The sky layer: drifting clouds, twinkling stars, a moon and the odd shooting
 * star. In `cover` mode it paints a flat panel (same colour as the raster sky)
 * to hide the baked-in clouds so these ones can move.
 */
export function Sky({ cover = false, glow, base = C.sky }: { cover?: boolean; glow?: string; base?: string }) {
  const r = rng(7);
  return (
    <svg viewBox="0 0 1672 941" preserveAspectRatio="none" className="scene-svg" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      <defs>
        <linearGradient id="ss-tail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.cream} />
          <stop offset="1" stopColor={C.cream} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cover-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={base} />
          <stop offset="1" stopColor={base} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="horizon" cx="0.5" cy="1" r="0.7">
          <stop offset="0" stopColor={glow ?? base} stopOpacity=".55" />
          <stop offset="1" stopColor={glow ?? base} stopOpacity="0" />
        </radialGradient>
      </defs>
      {cover ? (
        <>
          <rect x="-5" y="-5" width="1685" height="222" fill={base} />
          <rect x="-5" y="215" width="1685" height="14" fill="url(#cover-fade)" />
        </>
      ) : (
        <>
          <rect x="-5" y="-5" width="1685" height="760" fill={base} />
          <rect x="-5" y="250" width="1685" height="500" fill="url(#horizon)" />
        </>
      )}
      {STAR_POS.map(([x, y], i) => (
        <path key={i} className="twinkle" style={{ animationDelay: `${-r() * 4}s` }} d={`M${x - 8} ${y}H${x + 8}M${x} ${y - 8}V${y + 8}`} stroke={C.cream} strokeWidth="4" />
      ))}
      <path d="M1432 48A52 52 0 1 0 1468 124A44 44 0 1 1 1432 48Z" fill="#fadc96" />
      {CLOUDS.map((c, i) => <Cloud key={i} {...c} fill="#c3aafa" />)}
      <ShootingStar />
    </svg>
  );
}
