"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { useSchedule } from "@/hooks/useSchedule";
import { C } from "./common";
import { Pigeon } from "./Pigeon";

/** Lit windows detected in queens.webp (x, y, w, h in the image's 1672×941 space). */
const WINDOWS: [number, number, number, number][] = [
  [93, 462, 30, 25], [174, 462, 29, 25], [256, 462, 30, 25], [374, 457, 28, 22], [450, 457, 29, 22], [521, 457, 28, 26],
  [628, 461, 30, 26], [706, 461, 29, 26], [784, 461, 30, 26], [898, 460, 29, 19], [976, 457, 29, 22], [1047, 458, 31, 28],
  [1170, 460, 29, 27], [1248, 460, 29, 27], [1326, 460, 29, 27], [93, 492, 30, 24], [174, 492, 29, 24], [256, 493, 30, 23],
  [521, 488, 28, 24], [628, 492, 30, 24], [706, 492, 29, 24], [784, 492, 30, 24], [1047, 492, 31, 25], [1170, 492, 29, 23],
  [1248, 492, 29, 24], [1326, 492, 29, 24], [175, 585, 30, 26], [374, 562, 28, 27], [450, 567, 29, 22], [708, 585, 30, 26],
  [898, 563, 29, 27], [976, 568, 29, 22], [1250, 591, 30, 25], [96, 617, 31, 26], [175, 617, 31, 26], [630, 617, 30, 26],
  [708, 617, 30, 26], [1250, 621, 30, 25],
];

/** Tree crowns cut out of the raster so they can sway independently. */
const CROWNS = [
  { src: "/scenes/home/crown-0.webp", x: 0, y: 508, w: 129, h: 135, delay: 0 },
  { src: "/scenes/home/crown-1.webp", x: 514, y: 511, w: 145, h: 131, delay: 1.7 },
  { src: "/scenes/home/crown-2.webp", x: 1093, y: 527, w: 139, h: 123, delay: 3.1 },
];

export function HomeBack() {
  const wins = useRef<(SVGRectElement | null)[]>([]);
  const order = useMemo(() => WINDOWS.map((_, i) => i), []);

  // Every few seconds a random window goes dark or comes back on (never more than a handful dark).
  useSchedule(() => {
    const el = wins.current[order[Math.floor(Math.random() * order.length)]];
    if (!el) return;
    const off = wins.current.filter((w) => w?.classList.contains("off")).length;
    if (el.classList.contains("off")) el.classList.remove("off");
    else if (off < 5) el.classList.add("off");
  }, 2200, 5500, { first: 1500 });

  return (
    <div className="home-back">
      <Image src="/queens.webp" alt="" fill priority unoptimized sizes="100vw" draggable={false} />
      <svg viewBox="0 0 1672 941" preserveAspectRatio="none" className="scene-svg" aria-hidden="true" focusable="false">
        {WINDOWS.map(([x, y, w, h], i) => (
          <g key={i} className="homewin" ref={(el) => { wins.current[i] = el as unknown as SVGRectElement; }}>
            <rect x={x - 1} y={y - 1} width={w + 2} height={h + 2} rx="3" fill={C.winOff} />
            <path d={`M${x + 4} ${y + h - 3}L${x + w * 0.5} ${y + 3}`} stroke="#7a6bc0" strokeWidth="3" strokeLinecap="round" opacity=".6" />
          </g>
        ))}
        {CROWNS.map((c) => (
          <image
            key={c.src} href={c.src} x={c.x} y={c.y} width={c.w} height={c.h}
            className="sway" style={{ transformOrigin: `${c.x + c.w / 2}px ${c.y + c.h - 4}px`, animationDelay: `${-c.delay}s` }}
          />
        ))}
        <Pigeon x={300} y={758} s={0.95} />
        <Pigeon x={1280} y={759} flip s={0.85} away={[300, -320]} />
        <Pigeon x={1210} y={388} s={0.8} flip away={[380, -260]} />
      </svg>
    </div>
  );
}
