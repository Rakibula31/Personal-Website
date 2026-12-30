"use client";

import type { ReactNode } from "react";
import { C, Hot } from "./common";

/** A cabinet standing on the pavement. Origin: bottom-centre. */
export function Cabinet({ x, color, title, children, label, onActivate }: {
  x: number; color: string; title: string; children: ReactNode; label: string; onActivate: (el: Element) => void;
}) {
  return (
    <g transform={`translate(${x} 770)`}>
      <Hot label={label} bounds={[-70, -270, 140, 270]} onActivate={onActivate} pop>
        <ellipse cx="0" cy="0" rx="76" ry="8" fill="#16133a" opacity=".4" stroke="none" />
        <path d="M-60 0V-190L-48 -250H48L60 -190V0Z" fill={color} />
        <path d="M-60 -190L-48 -250H48L60 -190Z" fill="#fff6da" opacity=".16" stroke="none" />
        <rect x="-46" y="-244" width="92" height="30" rx="6" fill="#1b1933" />
        <text x="0" y="-223" textAnchor="middle" fill="#ffd466" stroke="none" fontSize="17" fontWeight="900" letterSpacing="1.5" className="marquee">{title}</text>
        <rect x="-44" y="-206" width="88" height="82" rx="8" fill="#1b1933" />
        <svg x="-40" y="-202" width="80" height="74" viewBox="0 0 80 74" overflow="hidden">{children}</svg>
        <path d="M-60 -112H60L68 -88H-68Z" fill="#2a2752" />
        <circle cx="-22" cy="-100" r="5" fill="#fd705f" strokeWidth="3" />
        <path d="M-22 -100V-112" strokeWidth="3" />
        <circle cx="14" cy="-98" r="6" fill="#ffd466" strokeWidth="3" />
        <circle cx="34" cy="-98" r="6" fill="#6ee0ff" strokeWidth="3" />
        <path d="M-40 -60H40M-40 -36H40" stroke="#fff6da" opacity=".25" strokeWidth="6" />
      </Hot>
    </g>
  );
}

export function ToroRiseScreen() {
  return (
    <g stroke="none">
      <rect width="80" height="74" fill="#12214a" />
      {[10, 22, 34, 46, 58].map((x, i) => (
        <rect key={x} className="bar" style={{ animationDelay: `${i * 0.25}s`, transformOrigin: `${x + 5}px 62px` }} x={x} y={62 - (16 + i * 7)} width="10" height={16 + i * 7} fill={i === 4 ? "#6ee0ff" : "#3ec28f"} />
      ))}
      <path d="M8 54L26 44L40 48L58 28L72 14" stroke="#ffd466" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="72" cy="14" r="5" fill="#ffd466" className="coin" />
      <text x="6" y="16" fill="#fff" fontSize="10" fontWeight="800">$ TORO</text>
    </g>
  );
}

export function PlatformerScreen() {
  return (
    <g stroke="none">
      <rect width="80" height="74" fill="#79c7ff" />
      <path d="M0 74V56Q20 46 40 56T80 52V74Z" fill="#5fa84a" />
      <rect x="6" y="48" width="26" height="6" fill="#d8724f" />
      <rect x="44" y="34" width="26" height="6" fill="#d8724f" />
      <rect x="20" y="62" width="40" height="12" fill="#8a5a3c" />
      <g className="hero">
        <rect x="8" y="36" width="9" height="12" fill="#d05d64" />
        <rect x="9" y="30" width="7" height="7" fill="#e0a77c" />
      </g>
      <circle cx="58" cy="26" r="3.5" fill="#ffd466" className="coin" />
      <rect x="64" y="12" width="8" height="8" fill="#fff" opacity=".8" />
    </g>
  );
}

export function AlgebraScreen() {
  return (
    <g stroke="none">
      <rect width="80" height="74" fill="#2f5a4a" />
      <text x="40" y="26" textAnchor="middle" fill="#e8f4ec" fontSize="14" fontFamily="monospace" fontWeight="800">2x + 3 = 7</text>
      <text x="40" y="44" textAnchor="middle" fill="#e8f4ec" fontSize="14" fontFamily="monospace" fontWeight="800" className="step s1">2x = 4</text>
      <text x="40" y="62" textAnchor="middle" fill="#ffd466" fontSize="16" fontFamily="monospace" fontWeight="800" className="step s2">x = 2 ✓</text>
    </g>
  );
}

function Sign() {
  const bulbs = Array.from({ length: 22 }, (_, i) => 646 + i * 17);
  return (
    <g>
      <rect x="620" y="320" width="420" height="112" rx="14" fill="#1b1933" strokeWidth="5" />
      <rect x="632" y="332" width="396" height="88" rx="9" fill="#2b2160" strokeWidth="3" />
      {bulbs.map((x, i) => (
        <g key={x}>
          <circle className="bulb" style={{ animationDelay: `${(i % 4) * 0.25}s` }} cx={x} cy="326" r="4.5" fill="#ffe28a" stroke="none" />
          <circle className="bulb" style={{ animationDelay: `${((i + 2) % 4) * 0.25}s` }} cx={x} cy="426" r="4.5" fill="#ffe28a" stroke="none" />
        </g>
      ))}
      <text x="830" y="402" textAnchor="middle" fontSize="76" fontWeight="900" letterSpacing="10" fill="#ff7ad9" stroke="#ff7ad9" strokeWidth="1" className="neon">ARCADE</text>
      <text x="830" y="402" textAnchor="middle" fontSize="76" fontWeight="900" letterSpacing="10" fill="#fff0fb" stroke="none" className="neon">ARCADE</text>
    </g>
  );
}

function Invader({ x, y, c }: { x: number; y: number; c: string }) {
  const px = [[2, 0], [8, 0], [3, 1], [7, 1], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [8, 3], [9, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [0, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [10, 5], [0, 6], [2, 6], [8, 6], [10, 6], [3, 7], [4, 7], [6, 7], [7, 7]];
  return <g transform={`translate(${x} ${y})`} stroke="none" fill={c}>{px.map(([a, b]) => <rect key={`${a}${b}`} x={a * 4} y={b * 4} width="4" height="4" />)}</g>;
}

/** The inside of the arcade: the three project cabinets (with their animated screens) and a claw machine. */
export function ArcadeInterior({ onCard }: { onCard: (k: number, el: Element) => void }) {
  const tiles = Array.from({ length: 30 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" role="group" aria-label="Inside the arcade: tab to a machine to read about a project">
      <defs>
        <linearGradient id="arc-wall" x2="0" y2="1"><stop stopColor="#4a2a86" /><stop offset="1" stopColor="#2b1856" /></linearGradient>
      </defs>
      <rect width="1672" height="941" fill="url(#arc-wall)" stroke="none" />
      {/* ceiling strip lights */}
      {[260, 836, 1412].map((x) => (
        <g key={x}><rect x={x - 150} y="40" width="300" height="20" rx="10" fill="#ffedb8" /><path d={`M${x - 150} 62H${x + 150}L${x + 230} 300H${x - 230}Z`} fill="#ffedb8" opacity=".07" stroke="none" /></g>
      ))}
      {/* back wall */}
      <path d="M0 640H1672" strokeWidth="8" stroke="#1b1933" />
      <path d="M0 300H1672" stroke="#6d3fb8" strokeWidth="10" />
      <Sign />
      <Invader x={150} y={420} c="#6ee0ff" /><Invader x={1480} y={420} c="#ffd466" /><Invader x={150} y={520} c="#ff7ad9" /><Invader x={1480} y={520} c="#6ee0ff" />
      {/* floor */}
      <rect y="640" width="1672" height="301" fill="#241442" stroke="none" />
      {tiles.map((i) => <path key={i} d={`M${i * 120 - 300} 941L${i * 56 + 300} 640`} stroke="#5a37a0" strokeWidth="2" opacity=".5" />)}
      <path d="M0 740H1672M0 850H1672" stroke="#5a37a0" strokeWidth="2" opacity=".5" />
      <ellipse cx="836" cy="800" rx="640" ry="40" fill="#ff7ad9" opacity=".12" stroke="none" className="glow-pulse" />
      <g transform="translate(836 915) scale(1.6) translate(-836 -770)">
        <Cabinet x={520} color="#d05d64" title="TORORISE" label="ToroRise" onActivate={(el) => onCard(0, el)}><ToroRiseScreen /></Cabinet>
        <Cabinet x={836} color="#3b5ea8" title="PLATFORMER" label="2D Platformer" onActivate={(el) => onCard(1, el)}><PlatformerScreen /></Cabinet>
        <Cabinet x={1152} color="#449788" title="ALGEBRA" label="Algebra for Growers" onActivate={(el) => onCard(2, el)}><AlgebraScreen /></Cabinet>
        {/* claw machine and change machine: scenery */}
        <g transform="translate(1316 770)">
          <ellipse cx="0" cy="0" rx="70" ry="8" fill="#16133a" opacity=".4" stroke="none" />
          <rect x="-56" y="-220" width="112" height="220" rx="10" fill="#6592df" />
          <rect x="-44" y="-200" width="88" height="110" rx="8" fill="#12214a" />
          <path d="M0 -200V-160M-10 -150L0 -160L10 -150" strokeWidth="4" className="claw" />
          <circle cx="-22" cy="-108" r="9" fill="#ffd466" strokeWidth="3" /><circle cx="6" cy="-104" r="9" fill="#ff7ad9" strokeWidth="3" /><circle cx="30" cy="-110" r="9" fill="#6ee0ff" strokeWidth="3" />
          <rect x="-30" y="-70" width="60" height="30" rx="6" fill="#2a2752" />
        </g>
        <g transform="translate(356 770)">
          <ellipse cx="0" cy="0" rx="60" ry="8" fill="#16133a" opacity=".4" stroke="none" />
          <rect x="-46" y="-190" width="92" height="190" rx="10" fill="#8a5fd0" />
          <rect x="-34" y="-172" width="68" height="46" rx="6" fill="#1b1933" />
          <text y="-142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffd466" stroke="none" className="marquee">TOKENS</text>
          <rect x="-26" y="-106" width="52" height="12" rx="3" fill="#1b1933" /><rect x="-26" y="-70" width="52" height="40" rx="6" fill="#2a2752" />
        </g>
      </g>
    </svg>
  );
}
