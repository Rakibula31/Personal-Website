"use client";

import { C, Hot, Street, Tree, Shrub, rng, sceneSvg, sceneBack, type SceneProps } from "./common";
import { Pigeon } from "./Pigeon";

const GRASS = "#6fb25a";
const GRASS_D = "#5f9a3f";

function Mountains() {
  return (
    <g stroke="none">
      <path d="M0 560L140 430L260 520L420 360L560 500L700 420L860 520L1000 380L1150 500L1300 330L1460 480L1600 400L1700 460V725H0Z" fill={C.sil2} />
      <path d="M0 620L180 520L340 600L520 480L700 600L900 500L1080 600L1260 470L1440 590L1700 500V725H0Z" fill={C.sil} />
      {/* granite dome with a little trail */}
      <path d="M1220 560Q1300 380 1420 470Q1500 520 1560 590Z" fill="#9d8bd6" />
    </g>
  );
}

function Hills() {
  return (
    <g>
      <path d="M-10 640Q200 560 420 620T860 610T1300 600T1690 620V725H-10Z" fill={GRASS_D} />
      <path d="M-10 690Q300 640 640 680T1300 670T1690 680V725H-10Z" fill={GRASS} />
      <path d="M-10 690Q300 640 640 680T1300 670T1690 680" />
      <path d="M-10 640Q200 560 420 620T860 610T1300 600T1690 620" />
    </g>
  );
}

function Court({ x, w, color }: { x: number; w: number; color: string }) {
  return (
    <g>
      <path d={`M${x} 722L${x + 16} 690H${x + w - 16}L${x + w} 722Z`} fill={color} />
      <path d={`M${x + w / 2} 690V722M${x + 30} 706H${x + w - 30}`} stroke="#fff6da" strokeWidth="3" />
    </g>
  );
}

function Basketball({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="Basketball" bounds={[60, 330, 330, 395]} onActivate={onActivate}>
      <Court x={60} w={330} color="#d8724f" />
      {/* chain-link fence */}
      <path d="M60 722V560M390 722V560M60 560H390" strokeWidth="5" />
      <path d="M60 584L390 700M60 620L330 722M60 680L200 722" stroke="#bfb6e0" strokeWidth="2" opacity=".7" />
      {/* hoop */}
      <path d="M300 722V440" strokeWidth="11" /><path d="M300 722V440" stroke="#8f89ad" strokeWidth="4" />
      <path d="M300 470H244" strokeWidth="8" />
      <rect x="226" y="386" width="20" height="104" rx="5" fill="#fff6da" />
      <rect x="230" y="420" width="12" height="40" rx="2" fill="none" strokeWidth="3" />
      <path d="M226 466H190" stroke="#fd705f" strokeWidth="8" />
      <path className="net" d="M192 470L198 506L216 506L222 470M198 482H216" strokeWidth="2.5" stroke="#fff" opacity=".9" />
      <g className="ball-bounce">
        <circle cx="140" cy="690" r="18" fill="#e8873a" strokeWidth="3.5" />
        <path d="M122 690H158M140 672V708M127 678Q140 690 127 702M153 678Q140 690 153 702" strokeWidth="2.5" />
      </g>
    </Hot>
  );
}

function Pickleball({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="Pickleball" bounds={[1110, 560, 330, 165]} onActivate={onActivate}>
      <Court x={1110} w={330} color="#4aa0c8" />
      <path d="M1170 722V610M1380 722V610" strokeWidth="7" />
      <path d="M1170 618H1380V660H1170Z" fill="#fff" fillOpacity=".25" strokeWidth="3" />
      <path d="M1170 618H1380" strokeWidth="7" stroke="#fff6da" />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${1182 + i * 16} 620V658`} stroke="#fff6da" strokeWidth="1.5" opacity=".7" />)}
      <g className="ball-hop"><circle cx="1240" cy="640" r="9" fill="#ffe85a" strokeWidth="3" /></g>
      <g transform="translate(1135 676) rotate(-20)"><rect x="-12" y="-26" width="24" height="30" rx="10" fill="#d05d64" strokeWidth="3.5" /><path d="M0 4V22" strokeWidth="7" /></g>
    </Hot>
  );
}

function Picnic({ onActivate }: { onActivate: (el: Element) => void }) {
  const r = rng(5);
  return (
    <Hot label="Cooking" bounds={[420, 560, 190, 170]} onActivate={onActivate}>
      <path d="M440 724L458 668H592L610 724Z" fill="#b8763f" />
      <path d="M452 668H598L604 642H446Z" fill="#fff6da" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={448 + i * 22} y="644" width="11" height="22" fill="#d05d64" stroke="none" opacity={i % 2 ? 0 : 0.95} />)}
      <path d="M440 724L428 724M610 724L622 724" strokeWidth="6" />
      <ellipse cx="530" cy="640" rx="30" ry="8" fill="#2a2752" opacity=".2" stroke="none" />
      {/* pot with steam */}
      <path d="M492 640V618H532V640Z" fill="#5b5f8f" /><path d="M486 618H538" strokeWidth="6" />
      <path className="steam" d="M502 608Q494 592 504 580" stroke="#fff" strokeWidth="4" opacity=".75" />
      <path className="steam s2" d="M520 608Q512 592 522 580" stroke="#fff" strokeWidth="4" opacity=".75" />
      {/* basket */}
      <path d="M552 640V622Q552 612 562 612H586Q596 612 596 622V640Z" fill="#d99a5b" /><path d="M556 612Q574 592 592 612" strokeWidth="4" />
      {/* string lights */}
      <path d="M430 560Q520 600 610 560" strokeWidth="3" />
      {[0.12, 0.3, 0.5, 0.7, 0.88].map((t, i) => (
        <circle key={i} className="bulb" style={{ animationDelay: `${r() * 2}s` }} cx={430 + t * 180} cy={560 + Math.sin(t * Math.PI) * 28 + 6} r="6" fill="#ffe28a" strokeWidth="2.5" />
      ))}
    </Hot>
  );
}

function Trail({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <>
      <path className="trail" d="M1250 700Q1330 660 1290 620T1350 560T1330 500T1380 450" stroke="#fff6da" strokeWidth="5" strokeDasharray="4 14" opacity=".85" />
      <Hot label="Hiking" bounds={[1490, 520, 160, 205]} onActivate={onActivate}>
        <path d="M1530 725V540" strokeWidth="11" /><path d="M1530 725V540" stroke="#9a5a3c" strokeWidth="5" />
        <path d="M1510 556H1622L1642 578L1622 600H1510Z" fill="#d99a5b" />
        <text x="1566" y="584" textAnchor="middle" fill={C.ink} stroke="none" fontSize="15" fontWeight="900">CLOUDS REST</text>
        <path d="M1536 622H1632V648H1536L1518 635Z" fill="#fff6da" />
        <text x="1584" y="641" textAnchor="middle" fill={C.ink} stroke="none" fontSize="13" fontWeight="900">OLD RAG</text>
        <g transform="translate(1596 700)"><path d="M-10 -22H6V-6Q16 -4 16 4H-12V-8Z" fill="#8a5a3c" strokeWidth="3.5" /><path d="M-10 -22H6" stroke="#fff6da" strokeWidth="4" /></g>
      </Hot>
    </>
  );
}

function Fireflies() {
  const r = rng(17);
  return (
    <g stroke="none">
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} className="firefly" style={{ animationDelay: `${-r() * 8}s`, animationDuration: `${6 + r() * 5}s` }} cx={80 + r() * 1500} cy={520 + r() * 190} r="4" fill="#fff6a0" />
      ))}
    </g>
  );
}

export function ParkBack({ onHotspot }: SceneProps) {
  const card = (k: number) => (el: Element) => onHotspot({ kind: "card", k }, el);
  return (
    <svg {...sceneBack}>
      <Mountains />
      <Hills />
      <Tree x={400} s={1.15} delay={0.8} />
      <Tree x={1100} s={1.0} delay={2.2} />
      <Tree x={1460} s={0.9} delay={1.4} />
      <Trail onActivate={card(0)} />
      <g transform="translate(-40 0)"><Basketball onActivate={card(1)} /></g>
      <Pickleball onActivate={card(2)} />
      <g transform="translate(-64 0)"><Picnic onActivate={card(3)} /></g>
      <Shrub x={20} /><Shrub x={1665} s={0.9} />
      <Street />
      <Fireflies />
      <Pigeon x={760} y={760} s={0.95} />
      <Pigeon x={1180} y={760} flip s={0.8} />
    </svg>
  );
}

export function ParkFront() {
  return (
    <svg {...sceneSvg}>
      <Tree x={1640} base={950} s={1.5} delay={0.6} />
    </svg>
  );
}
