"use client";

import type { ReactNode, KeyboardEvent } from "react";
import { play } from "@/lib/sfx";

/** What a clickable object in a scene should open. */
export type Hotspot =
  | { kind: "card"; k: number }
  | { kind: "panel" }
  | { kind: "arcade" }
  | { kind: "link"; href: string; newTab?: boolean }
  | { kind: "ride"; to: number }
  | { kind: "bench" };
export type SceneProps = { onHotspot: (h: Hotspot, el: Element) => void };

/** Palette sampled from the original Queens illustration. */
export const C = {
  ink: "#2a2752",
  sky: "#8a73e4",
  sil: "#7f5fa3",
  sil2: "#8972c6",
  brick: "#d05d64",
  brick2: "#d8724f",
  cream: "#fad896",
  trim: "#fdd7b6",
  win: "#f9e35a",
  winOff: "#4d3f8c",
  leaf: "#7fb04c",
  leaf2: "#5f9a3f",
  trunk: "#9a5a3c",
  walk: "#ceb3ea",
  walkLine: "#a58fd0",
  road: "#3d4a83",
  dash: "#fbe6bf",
  navy: "#3b4a85",
  wood: "#b8763f",
};

/** Root props every scene SVG shares: same outline weight and joins as the Queens art. */
export const sceneSvg = {
  viewBox: "0 0 1672 941",
  preserveAspectRatio: "none",
  fill: "none",
  stroke: C.ink,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  "aria-hidden": true,
  focusable: false,
  className: "scene-svg",
};

/** For scene backdrops that contain focusable objects: exposed as a labelled group, not hidden. */
export const sceneBack = { ...sceneSvg, "aria-hidden": undefined, role: "group", "aria-label": "Interactive scene: tab to the glowing objects" };

/** Deterministic pseudo-random so scenes render identically on server and client. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Sidewalk and road, matching the raster scene's ground line (sidewalk 725–770). */
export function Street() {
  const joints = Array.from({ length: 22 }, (_, i) => 80 + i * 78 + (i % 3) * 6);
  return (
    <g>
      <rect x="-10" y="725" width="1700" height="45" fill={C.walk} />
      {joints.map((x) => (
        <path key={x} d={`M${x} 727V768`} stroke={C.walkLine} strokeWidth="2" />
      ))}
      <path d="M-10 725H1690M-10 770H1690" />
      <rect x="-10" y="770" width="1700" height="180" fill={C.road} stroke="none" />
      {Array.from({ length: 22 }, (_, i) => (
        <rect key={i} x={15 + i * 77} y="848" width="40" height="9" rx="4" fill={C.dash} stroke="none" />
      ))}
    </g>
  );
}

/** A lit (or dark) window in the Queens style: cream surround, yellow glass. */
export function Win({ x, y, w = 30, h = 26, lit = true, arch = false, tone }: { x: number; y: number; w?: number; h?: number; lit?: boolean; arch?: boolean; tone?: string }) {
  const glass = lit ? tone ?? C.win : C.winOff;
  return (
    <g strokeWidth="3">
      {arch ? (
        <path d={`M${x - 5} ${y + h + 3}V${y + w / 2}A${w / 2 + 5} ${w / 2 + 5} 0 0 1 ${x + w + 5} ${y + w / 2}V${y + h + 3}Z`} fill={C.trim} />
      ) : (
        <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx="3" fill={C.trim} />
      )}
      {arch ? (
        <path d={`M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`} fill={glass} />
      ) : (
        <rect x={x} y={y} width={w} height={h} fill={glass} />
      )}
    </g>
  );
}

/** A round-crowned street tree with the little smile from the original art. Sways gently. */
export function Tree({ x, base = 722, s = 1, delay = 0 }: { x: number; base?: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M-9 0L-6 -70H8L11 0Z" fill={C.trunk} />
      <g className="sway" style={{ animationDelay: `${-delay}s`, transformOrigin: "0px -60px" }}>
        <circle cx="-34" cy="-98" r="34" fill={C.leaf} />
        <circle cx="34" cy="-98" r="34" fill={C.leaf} />
        <circle cx="0" cy="-124" r="40" fill={C.leaf} />
        <circle cx="0" cy="-86" r="40" fill={C.leaf} stroke="none" />
        <path d="M-18 -98Q-4 -88 10 -98" stroke={C.leaf2} strokeWidth="4" />
      </g>
    </g>
  );
}

export function Shrub({ x, y = 725, s = 1 }: { x: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-50 0Q-58 -34 -26 -38Q-18 -60 12 -50Q44 -52 48 -22Q58 -4 50 0Z" fill={C.leaf} />
      <path d="M-18 -18Q-4 -10 10 -18" stroke={C.leaf2} strokeWidth="3" />
    </g>
  );
}

/** Street lamp with a soft glow. */
export function Lamp({ x, y = 725, h = 250 }: { x: number; y?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy={-h} r="46" fill="#ffe9a0" opacity=".13" stroke="none" className="glow-pulse" />
      <circle cx="0" cy={-h} r="24" fill="#ffe9a0" opacity=".16" stroke="none" />
      <path d={`M0 0V${-h}`} strokeWidth="9" />
      <path d={`M0 0V${-h}`} stroke="#5b5f8f" strokeWidth="3" />
      <rect x="-14" y="-12" width="28" height="12" rx="3" fill="#5b5f8f" />
      <path d={`M-16 ${-h + 4}L-10 ${-h - 26}H10L16 ${-h + 4}Z`} fill="#ffe28a" />
      <path d={`M-18 ${-h - 26}H18L12 ${-h - 38}H-12Z`} fill="#5b5f8f" />
    </g>
  );
}

/** Interactive object. Keyboard-focusable, glows on hover, label tag floats up. */
export function Hot({
  label, bounds, onActivate, children, tag = "above", pop = false,
}: {
  label: string;
  bounds: [number, number, number, number];
  onActivate: (el: Element) => void;
  children: ReactNode;
  tag?: "above" | "below";
  pop?: boolean;
}) {
  const [x, y, w, h] = bounds;
  const tw = label.length * 12.5 + 34;
  const ty = tag === "above" ? y - 46 : y + h + 12;
  const act = (el: Element) => { play("tap"); onActivate(el); };
  return (
    <g
      className="hot"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={(e) => act(e.currentTarget)}
      onPointerEnter={() => play("hover")}
      onKeyDown={(e: KeyboardEvent<SVGGElement>) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(e.currentTarget); }
      }}
    >
      <rect className="hit" x={x} y={y} width={w} height={h} fill="transparent" stroke="none" />
      <rect className="ring" x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx="16" fill="none" stroke="#ffce59" strokeWidth="5" strokeDasharray="14 10" />
      <g className={pop ? "lift pop" : "lift"}>{children}</g>
      <path className="spark" d={`M${x + w - 6} ${y - 4}l5 -13 5 13 13 5 -13 5 -5 13 -5 -13 -13 -5Z`} fill="#ffce59" strokeWidth="3" />
      <g transform={`translate(${x + w / 2 - tw / 2} ${ty})`}>
        <g className="tag">
          <rect width={tw} height="34" rx="12" fill="#fff6da" strokeWidth="3.5" />
          <text x={tw / 2} y="23" textAnchor="middle" fill={C.ink} stroke="none" fontSize="18" fontWeight="700">{label}</text>
        </g>
      </g>
    </g>
  );
}

/** Grid of windows with a seeded lit/dark pattern; some blink on slow timers. */
export function WindowGrid({
  x, y, cols, rows, w = 26, h = 24, gx = 14, gy = 16, seed = 1, lit = 0.7, blink = 0.08, litColor, dark = C.winOff,
}: {
  x: number; y: number; cols: number; rows: number; w?: number; h?: number; gx?: number; gy?: number;
  seed?: number; lit?: number; blink?: number; litColor?: string; dark?: string;
}) {
  const r = rng(seed);
  const out: ReactNode[] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const on = r() < lit;
      const b = r() < blink;
      const d = r() * 40;
      out.push(
        <rect
          key={`${i}-${j}`}
          className={b ? "winblink" : undefined}
          style={b ? { animationDelay: `${-d}s`, animationDuration: `${30 + d}s` } : undefined}
          x={x + i * (w + gx)} y={y + j * (h + gy)} width={w} height={h} rx="2"
          fill={on ? litColor ?? C.win : dark} strokeWidth="3"
        />,
      );
    }
  }
  return <g>{out}</g>;
}
