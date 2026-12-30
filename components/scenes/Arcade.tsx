"use client";

import type { ReactNode } from "react";
import { C, Hot, Lamp, Street, WindowGrid, sceneSvg, sceneBack, type SceneProps } from "./common";

const BRICK = "#b24d7a";
const BRICK_D = "#8f3d66";

/** A cabinet standing on the pavement. Origin: bottom-centre. */
function Cabinet({ x, color, title, children, label, onActivate }: {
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

function ToroRiseScreen() {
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

function PlatformerScreen() {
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

function AlgebraScreen() {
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

export function ArcadeBack({ onHotspot }: SceneProps) {
  const card = (k: number) => (el: Element) => onHotspot({ kind: "card", k }, el);
  return (
    <svg {...sceneBack}>
      {/* far shops */}
      <path d="M0 725V470H470V725Z" fill="#8f6bc4" />
      <path d="M0 470H470V452H0Z" fill={C.trim} />
      <path d="M90 452V424M190 452V424" strokeWidth="6" />
      <rect x="50" y="378" width="180" height="48" rx="8" fill="#1b1933" />
      <text x="140" y="413" textAnchor="middle" fill="#6ee0ff" stroke="none" fontSize="28" fontWeight="900" letterSpacing="3" className="neon">NOODLES</text>
      <path d="M30 596H250L260 640H20Z" fill="#3ec2b0" />
      <path d="M60 596L52 640M100 596L96 640M140 596L140 640M180 596L184 640M220 596L228 640" stroke={C.ink} strokeWidth="3" />
      <rect x="40" y="640" width="200" height="85" fill="#ffe9a0" />
      <WindowGrid x={290} y={500} cols={4} rows={2} w={26} h={30} gx={16} gy={50} seed={61} lit={0.7} litColor={C.win} />

      {/* the arcade itself */}
      <path d="M470 725V318Q470 300 488 300H1190Q1208 300 1208 318V725Z" fill={BRICK} />
      <path d="M470 300H1208V278H470Z" fill={C.trim} />
      <path d="M470 725V318" stroke={BRICK_D} strokeWidth="0" />
      <Sign />
      <Invader x={512} y={350} c="#6ee0ff" />
      <Invader x={1110} y={350} c="#ffd466" />
      <WindowGrid x={520} y={470} cols={2} rows={1} w={50} h={30} gx={24} seed={72} lit={1} litColor="#ffb3e6" />
      <WindowGrid x={1050} y={470} cols={2} rows={1} w={50} h={30} gx={24} seed={73} lit={1} litColor="#9de8ff" />
      <rect x="520" y="540" width="560" height="185" rx="10" fill="#1b1933" strokeWidth="5" />
      <g stroke="none">
        {[560, 650, 740, 830, 920, 1010].map((x, i) => (
          <g key={x}><rect x={x} y="580" width="56" height="100" rx="6" fill={["#ff7ad9", "#6ee0ff", "#ffd466"][i % 3]} opacity=".55" className="screen" style={{ animationDelay: `${i * 0.4}s` }} /></g>
        ))}
      </g>
      <rect x="1100" y="560" width="76" height="165" fill="#2a2752" />
      <rect x="1108" y="568" width="60" height="157" fill="#ffd466" opacity=".4" stroke="none" />

      {/* far right shop */}
      <path d="M1208 725V500H1690V725Z" fill="#7a5bb8" />
      <path d="M1208 500H1690V482H1208Z" fill={C.trim} />
      <path d="M1290 482V458M1390 482V458" strokeWidth="6" />
      <rect x="1250" y="414" width="180" height="48" rx="8" fill="#1b1933" />
      <text x="1340" y="448" textAnchor="middle" fill="#ffd466" stroke="none" fontSize="28" fontWeight="900" letterSpacing="3" className="neon">TOKENS</text>
      <WindowGrid x={1560} y={560} cols={2} rows={2} w={30} h={28} gx={20} gy={30} seed={81} lit={0.7} litColor={C.win} />

      <Street />
      {/* neon wash on the pavement */}
      <ellipse cx="830" cy="748" rx="330" ry="14" fill="#ff7ad9" opacity=".25" stroke="none" className="glow-pulse" />
      <ellipse cx="1300" cy="748" rx="180" ry="12" fill="#6ee0ff" opacity=".22" stroke="none" />

      <Cabinet x={175} color="#d05d64" title="TORORISE" label="ToroRise" onActivate={card(0)}><ToroRiseScreen /></Cabinet>
      <Cabinet x={350} color="#3b5ea8" title="PLATFORMER" label="2D Platformer" onActivate={card(1)}><PlatformerScreen /></Cabinet>
      <Cabinet x={1330} color="#449788" title="ALGEBRA" label="Algebra for Growers" onActivate={card(2)}><AlgebraScreen /></Cabinet>
      {/* claw machine, decorative */}
      <g transform="translate(1480 770)">
        <ellipse cx="0" cy="0" rx="70" ry="8" fill="#16133a" opacity=".4" stroke="none" />
        <rect x="-56" y="-220" width="112" height="220" rx="10" fill="#6592df" />
        <rect x="-44" y="-200" width="88" height="110" rx="8" fill="#12214a" />
        <path d="M0 -200V-160M-10 -150L0 -160L10 -150" strokeWidth="4" className="claw" />
        <circle cx="-22" cy="-108" r="9" fill="#ffd466" strokeWidth="3" /><circle cx="6" cy="-104" r="9" fill="#ff7ad9" strokeWidth="3" /><circle cx="30" cy="-110" r="9" fill="#6ee0ff" strokeWidth="3" />
        <rect x="-30" y="-70" width="60" height="30" rx="6" fill="#2a2752" />
      </g>
    </svg>
  );
}

export function ArcadeFront() {
  return (
    <svg {...sceneSvg}>
      <Lamp x={30} y={935} h={470} />
    </svg>
  );
}
