"use client";

import { C, Hot, Lamp, Shrub, Street, Tree, WindowGrid, rng, sceneSvg, sceneBack, type SceneProps } from "./common";

const GLASS = "#4f6cc0";
const GLASS_DARK = "#3a4f9a";

/** Far skyline: flat silhouettes with a scatter of tiny lit windows. */
function FarSkyline() {
  const r = rng(11);
  const towers: [number, number, number][] = [
    [0, 90, 380], [80, 70, 300], [150, 110, 420], [270, 80, 340], [350, 70, 250], [430, 100, 400], [540, 90, 300],
    [1060, 100, 360], [1150, 80, 430], [1230, 110, 320], [1350, 90, 400], [1440, 80, 300], [1520, 110, 370], [1630, 70, 330],
  ];
  return (
    <g stroke="none">
      {towers.map(([x, w, top], i) => (
        <g key={i}>
          <rect x={x} y={top} width={w} height={725 - top} fill={i % 2 ? C.sil : C.sil2} />
          {Array.from({ length: 14 }, (_, k) => (
            <rect key={k} x={x + 8 + r() * (w - 22)} y={top + 14 + r() * (725 - top - 60)} width="7" height="9" fill="#b7a4e6" opacity=".7" />
          ))}
        </g>
      ))}
    </g>
  );
}

/** The tall glass tower behind the bus shelter, with a blinking beacon. */
function CentreTower() {
  return (
    <g>
      <path d="M672 725V190L694 168H946L968 190V725Z" fill={GLASS} />
      <path d="M672 190L694 168H946L968 190Z" fill={GLASS_DARK} />
      <path d="M812 168V80M806 100H818" strokeWidth="5" />
      <circle cx="812" cy="76" r="8" fill="#fd705f" className="beacon" />
      <WindowGrid x={690} y={214} cols={8} rows={13} w={20} h={22} gx={12} gy={14} seed={5} lit={0.62} blink={0.12} litColor="#ffe9a0" dark="#3f5aa8" />
      <path d="M672 520H968" strokeWidth="5" />
      <path d="M600 725V430L672 400V725Z" fill={GLASS_DARK} />
      <path d="M968 400L1040 430V725H968Z" fill={GLASS_DARK} />
      <WindowGrid x={614} y={450} cols={2} rows={10} w={20} h={18} gx={12} gy={10} seed={9} lit={0.5} litColor="#ffe9a0" dark="#33468c" />
      <WindowGrid x={984} y={450} cols={2} rows={10} w={20} h={18} gx={12} gy={10} seed={21} lit={0.5} litColor="#ffe9a0" dark="#33468c" />
    </g>
  );
}

function CapitalOne({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="Capital One" bounds={[70, 250, 270, 478]} onActivate={onActivate}>
      <path d="M70 725V320H340V725Z" fill="#3b5ea8" />
      <path d="M104 320V270Q104 252 122 252H288Q306 252 306 270V320Z" fill="#2f4c8f" />
      <WindowGrid x={90} y={400} cols={6} rows={7} w={26} h={24} gx={12} gy={14} seed={31} lit={0.6} blink={0.1} litColor="#ffe9a0" dark="#5d86c9" />
      <rect x="70" y="330" width="270" height="52" fill="#d3433d" />
      <text x="205" y="367" textAnchor="middle" fill="#fff" stroke="none" fontSize="30" fontWeight="800" letterSpacing="3">CAPITAL ONE</text>
      <path d="M70 330H340M70 382H340" />
      <path d="M150 725V650Q150 632 168 632H242Q260 632 260 650V725Z" fill="#2a2752" />
      <path d="M142 632H268L276 614H134Z" fill="#d3433d" />
      <path d="M205 632V725" />
    </Hot>
  );
}

function IBM({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="IBM" bounds={[1110, 340, 270, 388]} onActivate={onActivate}>
      <path d="M1110 725V372Q1110 360 1124 360H1366Q1380 360 1380 372V725Z" fill="#5c8ed8" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M1110 ${424 + i * 30}H1380`} stroke="#bcd4f5" strokeWidth="9" strokeLinecap="butt" opacity=".75" />
      ))}
      <rect x="1150" y="376" width="190" height="62" rx="10" fill="#1f3a78" />
      <text x="1245" y="424" textAnchor="middle" fill="#fff" stroke="none" fontSize="46" fontWeight="900" letterSpacing="8">IBM</text>
      <rect x="1130" y="520" width="42" height="205" fill="#2a2752" />
      <WindowGrid x={1196} y={500} cols={4} rows={5} w={30} h={24} gx={16} gy={20} seed={44} lit={0.55} blink={0.1} litColor="#ffe9a0" dark="#3f6fc0" />
      <path d="M1110 360H1380" />
    </Hot>
  );
}

function Buffalo({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="University at Buffalo" bounds={[1410, 430, 262, 298]} onActivate={onActivate}>
      <path d="M1410 725V470H1690V725Z" fill={C.brick} />
      <path d="M1410 470H1690V452H1410Z" fill={C.trim} />
      <rect x="1450" y="486" width="190" height="52" rx="8" fill="#2b5fb8" />
      <text x="1545" y="523" textAnchor="middle" fill="#fff" stroke="none" fontSize="30" fontWeight="800" letterSpacing="2">UB LAB</text>
      <g transform="translate(1585 626)">
        <path d="M-12 -26V-6L-26 18Q-28 26 -20 26H20Q28 26 26 18L12 -6V-26Z" fill="#9bd5ec" strokeWidth="3.5" />
        <path d="M-18 8H18" stroke="#fd705f" strokeWidth="5" />
        <circle cx="-4" cy="14" r="3" className="bubble" fill="#fff" stroke="none" />
        <circle cx="6" cy="10" r="2" className="bubble b2" fill="#fff" stroke="none" />
      </g>
      <WindowGrid x={1440} y={570} cols={2} rows={3} w={30} h={26} gx={24} gy={20} seed={52} lit={0.75} litColor={C.win} />
      <path d="M1640 725V640Q1640 622 1658 622Q1676 622 1676 640V725Z" fill="#2a2752" />
    </Hot>
  );
}

function CsLab({ onActivate }: { onActivate: (el: Element) => void }) {
  return (
    <Hot label="CS Teaching Assistant" bounds={[352, 470, 190, 258]} onActivate={onActivate}>
      <path d="M352 725V500H540V725Z" fill={C.brick2} />
      <path d="M344 500H548V482H344Z" fill={C.trim} />
      <rect x="372" y="528" width="150" height="100" rx="6" fill="#2f5a4a" strokeWidth="5" />
      <text x="384" y="560" fill="#e8f4ec" stroke="none" fontSize="18" fontFamily="monospace" fontWeight="700">def debug():</text>
      <text x="400" y="584" fill="#e8f4ec" stroke="none" fontSize="18" fontFamily="monospace" fontWeight="700">  fix(bug)</text>
      <path d="M384 604H462" stroke="#ffce59" strokeWidth="4" />
      <rect x="380" y="650" width="134" height="34" rx="8" fill="#fff6da" />
      <text x="447" y="674" textAnchor="middle" fill={C.ink} stroke="none" fontSize="17" fontWeight="800">OFFICE HOURS</text>
      <path d="M440 725V700H456V725" />
    </Hot>
  );
}

function Cart() {
  return (
    <g transform="translate(1000 738)">
      <rect x="-50" y="-70" width="100" height="44" rx="8" fill="#d8724f" />
      <path d="M-58 -70Q0 -112 58 -70Z" fill="#fff6da" />
      <path d="M-30 -92L-18 -70M0 -98V-70M30 -92L18 -70" stroke="#d3433d" strokeWidth="5" />
      <path d="M-44 -26V-6M44 -26V-6" />
      <circle cx="-30" cy="-2" r="12" fill={C.ink} /><circle cx="30" cy="-2" r="12" fill={C.ink} />
      <path className="steam" d="M-10 -108Q-18 -124 -8 -136" stroke="#fff" strokeWidth="4" opacity=".7" />
      <path className="steam s2" d="M8 -108Q0 -124 10 -136" stroke="#fff" strokeWidth="4" opacity=".7" />
    </g>
  );
}

export function DowntownBack({ onHotspot }: SceneProps) {
  const card = (k: number) => (el: Element) => onHotspot({ kind: "card", k }, el);
  return (
    <svg {...sceneBack}>
      <FarSkyline />
      <CentreTower />
      <CapitalOne onActivate={card(0)} />
      <CsLab onActivate={card(3)} />
      <IBM onActivate={card(1)} />
      <Buffalo onActivate={card(2)} />
      <Street />
      <Tree x={346} s={0.9} delay={1} />
      <Tree x={1096} s={0.9} delay={2.5} />
      <Shrub x={560} />
      <Cart />
      <Lamp x={1400} />
    </svg>
  );
}

export function DowntownFront() {
  return (
    <svg {...sceneSvg}>
      <Lamp x={30} y={935} h={470} />
    </svg>
  );
}
