"use client";

import { C, Hot, Lamp, Shrub, Street, Tree, Win, sceneSvg, sceneBack, type SceneProps } from "./common";

const STONE = "#e0a868";
const STONE_D = "#c4864f";
const HALL = "#c4624f";

function TechTower({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="Tech Tower" bounds={[740, 120, 190, 606]} onActivate={onActivate}>
      <path d="M770 725V300H900V725Z" fill={STONE} />
      <path d="M850 300H900V725H850Z" fill={STONE_D} stroke="none" opacity=".55" />
      <path d="M752 300V268H918V300Z" fill={STONE_D} />
      {/* crenellated top */}
      <path d="M752 268V232H772V248H790V232H810V248H828V232H848V248H866V232H886V248H904V232H918V268Z" fill={STONE} />
      <path d="M770 232V196H900V232Z" fill={STONE} />
      <path d="M770 196V172H784V184H800V172H818V184H836V172H854V184H870V172H886V184H900V172V196Z" fill={STONE} />
      <path d="M800 172L835 128L870 172Z" fill={STONE_D} />
      <path d="M835 128V104" strokeWidth="5" />
      <path d="M835 104H858V118H835" fill="#ffce59" strokeWidth="3.5" />
      <rect x="778" y="204" width="114" height="34" rx="4" fill="#fff6da" strokeWidth="3.5" />
      <text x="835" y="230" textAnchor="middle" fill={C.ink} stroke="none" fontSize="28" fontWeight="900" letterSpacing="6">TECH</text>
      {[320, 400, 480, 560].map((y) => (
        <g key={y}><rect x="798" y={y} width="14" height="42" rx="7" fill="#2a2752" strokeWidth="3" /><rect x="858" y={y} width="14" height="42" rx="7" fill="#2a2752" strokeWidth="3" /></g>
      ))}
      <path d="M810 640V600Q835 580 860 600V640Z" fill="#2a2752" />
    </Hot>
  );
}

function Notebook({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="Course notebook" bounds={[1440, 560, 220, 180]} onActivate={onActivate} pop>
      <path d="M1520 740V690H1580V740Z" fill="#a8a2c4" />
      <rect x="1500" y="736" width="100" height="14" rx="5" fill="#8f89ad" />
      <g transform="translate(1550 690)">
        <path d="M-100 -10L0 -22L100 -10V-110L0 -124L-100 -110Z" fill="#fff6da" />
        <path d="M0 -22V-124" />
        <path d="M-104 -6L0 -18L104 -6V-14L0 -26L-104 -14Z" fill="#d05d64" strokeWidth="3" />
        {/* left page: graph doodle */}
        <g stroke={C.ink} strokeWidth="3">
          <path d="M-70 -90L-40 -60L-72 -44M-40 -60L-14 -88" />
          <circle cx="-70" cy="-90" r="6" fill="#ffd466" /><circle cx="-40" cy="-60" r="6" fill="#6ee0ff" />
          <circle cx="-72" cy="-44" r="6" fill="#ff7ad9" /><circle cx="-14" cy="-88" r="6" fill="#3ec28f" />
        </g>
        {/* right page: notes */}
        <path d="M22 -96H84M22 -80H76M22 -64H84M22 -48H60" stroke="#8f89ad" strokeWidth="3" />
        <path d="M70 -46L96 -72" stroke="#ffce59" strokeWidth="8" />
        <path d="M96 -72L100 -76" stroke="#d05d64" strokeWidth="8" />
      </g>
    </Hot>
  );
}

function SignPost({ onCard }: { onCard: (k: number) => (el: Element) => void }) {
  const plate = (y: number, k: number, label: string, icon: React.ReactNode, c: string) => (
    <Hot label={label} bounds={[1240, y, 104, 52]} onActivate={onCard(k)} tag="above" pop>
      <path d={`M1244 ${y + 4}H1318L1342 ${y + 26}L1318 ${y + 48}H1244Z`} fill={c} />
      {icon}
    </Hot>
  );
  return (
    <g>
      <path d="M1228 740V430" strokeWidth="10" /><path d="M1228 740V430" stroke="#8f89ad" strokeWidth="4" />
      <circle cx="1228" cy="424" r="10" fill="#ffd466" />
      {plate(470, 0, "Applied Combinatorics", <g stroke={C.ink} strokeWidth="3"><path d="M1262 498L1280 484L1298 498M1280 484V510" /><circle cx="1262" cy="498" r="5" fill="#fff" /><circle cx="1298" cy="498" r="5" fill="#fff" /><circle cx="1280" cy="484" r="5" fill="#fff" /></g>, "#ff7ad9")}
      {plate(540, 1, "Computer Organization", <g stroke={C.ink} strokeWidth="3"><rect x="1264" y="560" width="30" height="26" rx="3" fill="#fff" /><path d="M1270 556V560M1279 556V560M1288 556V560M1270 586V590M1279 586V590M1288 586V590M1260 566H1264M1260 575H1264M1294 566H1298M1294 575H1298" /></g>, "#6ee0ff")}
      {plate(610, 2, "Data Structures & Algorithms", <g stroke={C.ink} strokeWidth="3"><path d="M1279 632V644M1279 644L1264 656M1279 644L1294 656" /><circle cx="1279" cy="630" r="5" fill="#fff" /><circle cx="1264" cy="658" r="5" fill="#fff" /><circle cx="1294" cy="658" r="5" fill="#fff" /></g>, "#3ec28f")}
    </g>
  );
}

function Bench({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 742)`}>
      <ellipse cx="0" cy="2" rx="62" ry="6" fill="#2a2752" opacity=".25" stroke="none" />
      <path d="M-50 -48H50M-50 -34H50" strokeWidth="7" stroke={C.ink} /><path d="M-50 -48H50M-50 -34H50" strokeWidth="3.5" stroke="#d99a5b" />
      <path d="M-50 -22H50V-12H-50Z" fill="#d99a5b" />
      <path d="M-42 -12V0M42 -12V0M-48 -48V-22M48 -48V-22" strokeWidth="5" />
    </g>
  );
}

export function CampusBack({ onHotspot }: SceneProps) {
  const card = (k: number) => (el: Element) => onHotspot({ kind: "card", k }, el);
  return (
    <svg {...sceneBack}>
      {/* distant skyline silhouettes */}
      <g stroke="none" fill={C.sil}><rect x="0" y="500" width="120" height="225" /><rect x="1500" y="470" width="190" height="255" /><rect x="1380" y="540" width="130" height="185" fill={C.sil2} /></g>

      {/* left brick hall */}
      <path d="M20 725V430H520V725Z" fill={HALL} />
      <path d="M8 430H532V408H8Z" fill={C.trim} />
      <path d="M8 408H532L270 340Z" fill="#fff6da" strokeWidth="4" />
      <circle cx="270" cy="384" r="26" fill="#fff6da" /><path d="M270 370V384L282 392" strokeWidth="4" />
      {[60, 150, 240, 330, 420].map((x) => <Win key={x} x={x} y={470} w={34} h={60} arch />)}
      {[60, 150, 330, 420].map((x) => <Win key={x} x={x} y={580} w={34} h={60} arch />)}
      <path d="M232 725V610Q270 580 308 610V725Z" fill="#2a2752" />
      <path d="M218 725H322V710H218Z" fill={C.trim} />

      {/* right hall with columns */}
      <path d="M1090 725V470H1470V725Z" fill="#fff0d0" />
      <path d="M1070 470H1490L1280 392Z" fill="#fff6da" />
      <circle cx="1280" cy="440" r="18" fill="#ffd466" />
      {[1110, 1180, 1250, 1320, 1390, 1440].map((x) => <path key={x} d={`M${x} 725V500`} strokeWidth="14" stroke={C.ink} />)}
      {[1110, 1180, 1250, 1320, 1390, 1440].map((x) => <path key={`c${x}`} d={`M${x} 725V500`} strokeWidth="6" stroke="#fff6da" />)}
      <rect x="1100" y="522" width="360" height="12" fill="#e8c88a" />
      <path d="M1180 725V600Q1280 560 1380 600V725Z" fill="#2a2752" />

      <TechTower onActivate={card(3)} />

      {/* lawn strip */}
      <rect x="-10" y="700" width="1700" height="26" fill={C.leaf} stroke="none" />
      <path d="M-10 700H1690" />

      <Street />
      <Tree x={560} s={1.1} delay={0.5} />
      <Tree x={1010} s={1.0} delay={2} />
      <Shrub x={130} /><Shrub x={400} s={0.9} /><Shrub x={1480} s={0.9} />
      <Bench x={250} /><Bench x={1120} />
      <Lamp x={700} h={230} /><Lamp x={1700} h={230} />
      <SignPost onCard={card} />
      <Notebook onActivate={(el) => onHotspot({ kind: "panel" }, el)} />
    </svg>
  );
}

export function CampusFront() {
  return (
    <svg {...sceneSvg}>
      <Tree x={40} base={950} s={1.6} delay={1.2} />
    </svg>
  );
}
