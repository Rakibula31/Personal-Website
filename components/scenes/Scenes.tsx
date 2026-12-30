"use client";

import type { ReactNode } from "react";
import { C, Hot, rng, type SceneProps } from "./common";
import { Cloud, ShootingStar } from "./Sky";
import { Pigeon } from "./Pigeon";
import type { Lanes } from "./Traffic";
import { sceneArt } from "@/content/scenes";
import { profile } from "@/content/stops";

/** Where the sidewalk is in each illustration (image px at 1672×941), for pedestrians, pigeons and cars. */
export const lanes: Lanes[] = [
  { ped: 836, far: 915, near: 941 },
  { ped: 785, far: 872, near: 936 },
  { ped: 785, far: 872, near: 936 },
  { ped: 830, far: 905, near: 941 },
  { ped: 785, far: 872, near: 936 },
];

const STARS: Record<number, [number, number][]> = {
  2: [[320, 54], [708, 82], [1286, 52], [1618, 72], [54, 182], [914, 184], [1346, 162]],
  4: [[324, 56], [716, 80], [1288, 56], [1616, 72], [104, 224], [924, 192], [1348, 166]],
};
const CLOUDS: Record<number, { fill: string; items: { y: number; s: number; dur: number; delay: number }[] }> = {
  0: { fill: "#f3a487", items: [{ y: 40, s: 1, dur: 240, delay: 60 }, { y: 150, s: 0.8, dur: 300, delay: 200 }] },
  1: { fill: "#ffffff", items: [{ y: 30, s: 1, dur: 220, delay: 30 }, { y: 130, s: 0.85, dur: 280, delay: 150 }, { y: 60, s: 1.1, dur: 340, delay: 260 }] },
  2: { fill: "#6c1f9c", items: [{ y: 70, s: 1, dur: 260, delay: 90 }, { y: 150, s: 0.8, dur: 320, delay: 230 }] },
  3: { fill: "#f4b23d", items: [{ y: 60, s: 1, dur: 250, delay: 100 }, { y: 130, s: 0.8, dur: 310, delay: 20 }] },
};

/** Ambient life painted over the illustration: drifting clouds, twinkling stars, shimmering water, string lights. */
function Ambient({ i }: { i: number }) {
  const r = rng(11 + i);
  const stars = STARS[i];
  const clouds = CLOUDS[i];
  return (
    <svg viewBox="0 0 1672 941" preserveAspectRatio="none" className="scene-svg" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      <defs>
        <linearGradient id="ss-tail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={C.cream} /><stop offset="1" stopColor={C.cream} stopOpacity="0" /></linearGradient>
      </defs>
      {clouds && clouds.items.map((c, k) => <Cloud key={k} {...c} fill={clouds.fill} />)}
      {stars && stars.map(([x, y], k) => (
        <path key={k} className="twinkle" style={{ animationDelay: `${-r() * 4}s` }} d={`M${x - 9} ${y}H${x + 9}M${x} ${y - 9}V${y + 9}`} stroke="#ffe28a" strokeWidth="4" />
      ))}
      {stars && <ShootingStar />}
      {i === 1 && Array.from({ length: 12 }, (_, k) => (
        <circle key={k} className="drop" style={{ animationDelay: `${-r() * 2.4}s`, animationDuration: `${1.8 + r()}s` }} cx={170 + r() * 420} cy={650} r={4 + r() * 3} fill="#e8fbff" />
      ))}
      {i === 4 && Array.from({ length: 16 }, (_, k) => (
        <rect key={k} className="shimmer" style={{ animationDelay: `${-r() * 5}s` }} x={20 + r() * 1560} y={592 + r() * 100} width={36 + r() * 50} height="6" rx="3" fill={k % 2 ? "#5ad3f0" : "#f9e04b"} />
      ))}
      {i === 3 && [[68, 358], [388, 698], [738, 1018], [1058, 1338], [1378, 1658]].flatMap(([a, b], k) =>
        Array.from({ length: 6 }, (_, j) => (
          <circle key={`${k}-${j}`} className="twinkle" style={{ animationDelay: `${-r() * 3}s` }} cx={a + 22 + ((b - a - 44) / 5) * j} cy={546 + Math.sin(j * 1.05) * 6} r="5" fill="#fff0a8" />
        )),
      )}
      {i === 0 && <><Pigeon x={250} y={834} s={0.95} /><Pigeon x={1250} y={836} flip s={0.85} away={[300, -320]} /></>}
      {i === 2 && <Pigeon x={230} y={790} s={0.9} away={[300, -320]} />}
      {i === 3 && <Pigeon x={1190} y={830} flip s={0.85} away={[300, -320]} />}
    </svg>
  );
}

/* ---------------- Interactive objects ---------------- */

const WOOD = "#b8763f";
const CREAM = "#fff6da";

function Board({ x, base = 752, accent, title, label, icon, onActivate }: {
  x: number; base?: number; accent: string; title: string; label: string; icon: ReactNode; onActivate: (el: Element) => void;
}) {
  return (
    <g transform={`translate(${x} ${base})`}>
      <Hot label={label} bounds={[-88, -192, 176, 192]} onActivate={onActivate} pop>
        <ellipse rx="76" ry="7" fill="#16133a" opacity=".3" stroke="none" />
        <path d="M-46 0V-70M46 0V-70" strokeWidth="11" stroke={C.ink} />
        <path d="M-46 0V-70M46 0V-70" strokeWidth="5" stroke={WOOD} />
        <rect x="-74" y="-182" width="148" height="118" rx="11" fill={CREAM} />
        <path d="M-74 -154V-171Q-74 -182 -63 -182H63Q74 -182 74 -171V-154Z" fill={accent} />
        <text y="-161" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="1" fill={CREAM} stroke="none">{title}</text>
        <g>{icon}</g>
      </Hot>
    </g>
  );
}

const iconC1 = (<g><rect x="-34" y="-142" width="68" height="44" rx="7" fill="#fff" /><path d="M-34 -126H34" strokeWidth="9" stroke="#2a2752" /><path d="M-26 -106Q0 -124 26 -108" stroke="#d03027" strokeWidth="6" /></g>);
const iconIBM = (<g stroke="none" fill="#4b8fd9">{[-140, -125, -110, -95].map((y) => <rect key={y} x="-34" y={y} width="68" height="9" rx="2" />)}</g>);
const iconUB = (<g><path d="M-26 -108L0 -136L26 -112L0 -96Z" strokeWidth="3" />{[[-26, -108], [0, -136], [26, -112], [0, -96]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="8" fill="#3a6fd0" />)}</g>);
const iconTA = (<g><rect x="-36" y="-142" width="72" height="48" rx="5" fill="#2f5a4a" /><path d="M-26 -128H8M-26 -116H20M-26 -104H-2" stroke="#e8f4ec" strokeWidth="4" /><path d="M22 -128l8 8-8 8" stroke="#ffd466" strokeWidth="4" /></g>);

export function ExperienceHot({ onHotspot }: SceneProps) {
  const card = (k: number) => (el: Element) => onHotspot({ kind: "card", k }, el);
  return (
    <svg {...hotSvg}>
      <Board x={215} accent="#d03027" title="CAPITAL ONE" label="Capital One" icon={iconC1} onActivate={card(0)} />
      <Board x={1170} accent="#4b8fd9" title="IBM" label="IBM" icon={iconIBM} onActivate={card(1)} />
      <Board x={1320} accent="#3a6fd0" title="UB RESEARCH" label="UB Research" icon={iconUB} onActivate={card(2)} />
      <Board x={1470} accent="#2f7a5f" title="CS TA" label="CS Teaching Assistant" icon={iconTA} onActivate={card(3)} />
    </svg>
  );
}

export function ProjectsHot({ onHotspot }: SceneProps) {
  return (
    <svg {...hotSvg}>
      <Hot label="Enter the arcade" bounds={[1372, 468, 296, 300]} onActivate={(el) => onHotspot({ kind: "arcade" }, el)}>
        <rect x="1384" y="478" width="276" height="290" rx="14" fill="#ff7ad9" opacity=".16" stroke="none" className="glow-pulse" />
      </Hot>
    </svg>
  );
}

function Stand({ x, base, label, onActivate, children }: { x: number; base: number; label: string; onActivate: (el: Element) => void; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${base})`}>
      <Hot label={label} bounds={[-90, -230, 180, 230]} onActivate={onActivate} pop>
        <ellipse rx="80" ry="7" fill="#16133a" opacity=".3" stroke="none" />
        {children}
      </Hot>
    </g>
  );
}

export function AboutHot({ onHotspot }: SceneProps) {
  const card = (k: number) => (el: Element) => onHotspot({ kind: "card", k }, el);
  return (
    <svg {...hotSvg}>
      {/* Coursework: a chalkboard A-frame */}
      <Stand x={240} base={832} label="Coursework" onActivate={card(0)}>
        <path d="M-56 0L-40 -150M56 0L40 -150" strokeWidth="10" stroke={C.ink} /><path d="M-56 0L-40 -150M56 0L40 -150" strokeWidth="4" stroke={WOOD} />
        <path d="M-62 -42H62L54 -196H-54Z" fill="#2f5a4a" strokeWidth="7" />
        <path d="M-62 -42H62L54 -196H-54Z" fill="none" stroke={WOOD} strokeWidth="3" />
        <text y="-128" textAnchor="middle" fontSize="42" fontWeight="800" fill="#e8f4ec" stroke="none">∑ π</text>
        <path d="M-34 -96H30M-34 -78H12" stroke="#e8f4ec" strokeWidth="4" opacity=".8" />
      </Stand>
      {/* Hiking: a trail signpost and a pack */}
      <Stand x={1215} base={832} label="Hiking" onActivate={card(1)}>
        <path d="M0 0V-210" strokeWidth="14" stroke={C.ink} /><path d="M0 0V-210" strokeWidth="7" stroke={WOOD} />
        <path d="M-62 -190H34L52 -174L34 -158H-62Z" fill="#e0b35e" /><text x="-14" y="-168" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.ink} stroke="none">TRAIL</text>
        <path d="M62 -140H-30L-48 -124L-30 -108H62Z" fill="#9fcf8a" /><text x="16" y="-118" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.ink} stroke="none">SUMMIT</text>
        <g transform="translate(46 0)"><rect x="-4" y="-62" width="46" height="60" rx="14" fill="#d37947" /><rect x="6" y="-34" width="26" height="22" rx="6" fill="#ed9b62" /><path d="M10 -62Q22 -86 34 -62" fill="none" strokeWidth="5" /></g>
      </Stand>
      {/* Cooking: a stove, a pot and steam */}
      <Stand x={1485} base={832} label="Cooking" onActivate={card(2)}>
        <rect x="-52" y="-70" width="104" height="70" rx="10" fill="#6592df" /><circle cx="-26" cy="-46" r="7" fill={CREAM} strokeWidth="3" /><circle cx="0" cy="-46" r="7" fill={CREAM} strokeWidth="3" />
        <rect x="-44" y="-124" width="88" height="56" rx="12" fill="#d05d64" /><path d="M-48 -112H48" strokeWidth="6" />
        <path d="M-44 -118H-62M44 -118H62" strokeWidth="6" />
        <path className="steam" d="M-14 -138Q-24 -158 -12 -176" stroke="#fff6da" strokeWidth="6" /><path className="steam s2" d="M14 -138Q4 -160 16 -180" stroke="#fff6da" strokeWidth="6" />
      </Stand>
    </svg>
  );
}

function Post({ x, base = 790, label, color, glyph, onActivate }: { x: number; base?: number; label: string; color: string; glyph: ReactNode; onActivate: (el: Element) => void }) {
  return (
    <g transform={`translate(${x} ${base})`}>
      <Hot label={label} bounds={[-70, -200, 140, 200]} onActivate={onActivate} pop>
        <ellipse rx="60" ry="6" fill="#16133a" opacity=".35" stroke="none" />
        <path d="M0 0V-96" strokeWidth="13" stroke={C.ink} /><path d="M0 0V-96" strokeWidth="6" stroke="#adb9d4" />
        <rect x="-60" y="-194" width="120" height="104" rx="14" fill={color} strokeWidth="5" />
        <rect x="-50" y="-184" width="100" height="84" rx="8" fill="#fff6da" opacity=".16" stroke="none" />
        <g>{glyph}</g>
      </Hot>
    </g>
  );
}

const glyphText = (t: string, size = 40) => <text y={-124} textAnchor="middle" fontSize={size} fontWeight="900" fill="#fff6da" stroke="none">{t}</text>;

export function ContactHot({ onHotspot }: SceneProps) {
  const open = (href: string, newTab = true) => (el: Element) => onHotspot({ kind: "link", href, newTab }, el);
  return (
    <svg {...hotSvg}>
      <Post x={165} label="Email" color="#d05d64" onActivate={open(`mailto:${profile.email}`, false)} glyph={<g><rect x="-34" y="-168" width="68" height="46" rx="6" fill="#fff6da" /><path d="M-34 -166L0 -140L34 -166" strokeWidth="4" /></g>} />
      <Post x={305} label="LinkedIn" color="#2f6db3" onActivate={open(profile.linkedin)} glyph={glyphText("in", 56)} />
      <g transform="translate(470 790) scale(0.85 1)">
        <Hot label="Waterfront bench" bounds={[-135, -205, 270, 205]} onActivate={(el) => onHotspot({ kind: "bench" }, el)}>
          <ellipse rx="125" ry="7" fill="#16133a" opacity=".3" stroke="none" />
          <path d="M-100 0V-96M100 0V-96" strokeWidth="14" stroke={C.ink} /><path d="M-100 0V-96M100 0V-96" strokeWidth="7" stroke="#8a93b8" />
          <rect x="-122" y="-117" width="244" height="22" rx="8" fill="#ed965a" /><path d="M-118 -106H118" stroke={C.ink} strokeWidth="3" opacity=".5" />
          <rect x="-116" y="-196" width="232" height="14" rx="6" fill="#ffc477" /><rect x="-116" y="-172" width="232" height="14" rx="6" fill="#ffc477" /><path d="M-100 -196V-117M100 -196V-117" strokeWidth="9" stroke="#8a93b8" />
        </Hot>
      </g>
      <Post x={1180} label="GitHub" color="#3a3d52" onActivate={open(profile.github)} glyph={glyphText("</>", 36)} />
      <Post x={1320} label="Résumé" color="#e79775" onActivate={open(profile.resume)} glyph={<g><rect x="-26" y="-170" width="52" height="64" rx="5" fill="#fff6da" /><path d="M-16 -154H16M-16 -142H16M-16 -130H6" strokeWidth="4" /></g>} />
      <Post x={1460} label="Ride again" color="#4f9a88" onActivate={(el) => onHotspot({ kind: "ride", to: 0 }, el)} glyph={glyphText("↻", 60)} />
    </svg>
  );
}

const hotSvg = {
  viewBox: "0 0 1672 941",
  preserveAspectRatio: "none",
  fill: "none",
  stroke: C.ink,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  role: "group",
  "aria-label": "Interactive objects: tab to move between them",
  className: "scene-svg",
};

const hots = [null, ExperienceHot, ProjectsHot, AboutHot, ContactHot];

/** One destination: the v9 illustration (with its brightness baseline), ambient life, then the clickable objects. */
export function SceneArt({ i, onHotspot }: { i: number } & SceneProps) {
  const a = sceneArt[i];
  const Hots = hots[i];
  return (
    <div className="art" data-stop={i} style={{ "--feet": a.feet } as React.CSSProperties}>
      <div className="art-bg" style={{ filter: a.filter }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed static art; next/image adds nothing here */}
        <img src={a.src} alt="" draggable={false} />
        <Ambient i={i} />
      </div>
      {Hots && <div className="art-hot"><Hots onHotspot={onHotspot} /></div>}
    </div>
  );
}
