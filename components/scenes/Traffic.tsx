"use client";

import { useRef, useState } from "react";
import { useSchedule } from "@/hooks/useSchedule";
import { C } from "./common";

type Ped = { coat: string; pants: string; hair: string; skin: string; hat?: string; bag?: string };
const PEDS: Ped[] = [
  { coat: "#d8724f", pants: "#30365b", hair: "#292133", skin: "#bb774f", bag: "#ffce59" },
  { coat: "#6592df", pants: "#4b4573", hair: "#7a431a", skin: "#e0a77c", hat: "#fff6da" },
  { coat: "#fff6da", pants: "#22203e", hair: "#292133", skin: "#8a5a3c", bag: "#d05d64" },
  { coat: "#449788", pants: "#787b80", hair: "#d9a03a", skin: "#f0c8a0", hat: "#d05d64" },
];

function Tube({ d, w, color }: { d: string; w: number; color: string }) {
  return (
    <>
      <path d={d} stroke={C.ink} strokeWidth={w + 7} />
      <path d={d} stroke={color} strokeWidth={w} />
    </>
  );
}

/** A small background pedestrian with a walk cycle. Origin at the feet. */
function Pedestrian({ p }: { p: Ped }) {
  return (
    <g className="ped">
      <ellipse cx="0" cy="2" rx="24" ry="5" fill="#2a2752" opacity=".25" stroke="none" />
      <g className="ped-bob">
        <g className="ped-leg a" style={{ transformOrigin: "-6px -50px" }}><Tube d="M-6 -50V-6" w={10} color={p.pants} /><path d="M-18 -2H0" stroke="#fff6da" strokeWidth="9" /></g>
        <g className="ped-leg b" style={{ transformOrigin: "6px -50px" }}><Tube d="M6 -50V-6" w={10} color={p.pants} /><path d="M-4 -2H14" stroke="#fff6da" strokeWidth="9" /></g>
        {p.bag && <rect x="-24" y="-96" width="14" height="34" rx="6" fill={p.bag} strokeWidth="3.5" />}
        <rect x="-17" y="-100" width="34" height="54" rx="12" fill={p.coat} strokeWidth="4" />
        <g className="ped-arm a" style={{ transformOrigin: "0px -92px" }}><Tube d="M0 -92L2 -62" w={8} color={p.coat} /></g>
        <circle cx="0" cy="-118" r="17" fill={p.skin} strokeWidth="4" />
        <path d={p.hat ? "M-18 -122Q-16 -142 0 -142Q16 -142 18 -122Z" : "M-17 -122Q-18 -138 0 -137Q18 -138 17 -118Q10 -126 0 -124Q-10 -124 -17 -122Z"} fill={p.hat ?? p.hair} strokeWidth="3.5" />
        <path d="M6 -118V-114" strokeWidth="4" />
      </g>
    </g>
  );
}

type Car = { body: string; roof: string; taxi?: boolean };
const CARS: Car[] = [
  { body: "#ffce59", roof: "#ffce59", taxi: true },
  { body: "#d05d64", roof: "#d05d64" },
  { body: "#6592df", roof: "#6592df" },
  { body: "#fff6da", roof: "#fff6da" },
  { body: "#ffce59", roof: "#ffce59", taxi: true },
];

/** Side-on cartoon sedan, facing right, origin at the bottom of the wheels. */
function CarArt({ c }: { c: Car }) {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="110" ry="8" fill="#16133a" opacity=".35" stroke="none" />
      <path d="M-108 -22V-44Q-108 -56 -94 -58L-52 -64L-34 -92Q-30 -98 -22 -98H34Q42 -98 48 -90L64 -66L96 -60Q110 -58 110 -44V-22Z" fill={c.body} strokeWidth="4.5" />
      <path d="M-44 -64L-28 -88H30L46 -64Z" fill="#9bd5ec" strokeWidth="4" />
      <path d="M8 -88V-64" strokeWidth="4" />
      <path d="M-20 -80L-6 -68" stroke="#fff" opacity=".6" strokeWidth="4" />
      {c.taxi && <><rect x="-14" y="-112" width="34" height="14" rx="4" fill="#fff6da" strokeWidth="3.5" /><path d="M-6 -105H12" stroke={C.ink} strokeWidth="3" /></>}
      <rect x="96" y="-50" width="14" height="12" rx="3" fill="#fff6a0" strokeWidth="3" />
      <rect x="-110" y="-48" width="10" height="12" rx="3" fill="#fd705f" strokeWidth="3" />
      <path d="M-108 -34H110" strokeWidth="3" opacity=".5" />
      {[-62, 64].map((x) => (
        <g key={x} transform={`translate(${x} -20)`}>
          <circle r="22" fill={C.ink} strokeWidth="3" />
          <g className="wheel"><circle r="12" fill="#adb9d4" strokeWidth="3" /><path d="M0 -9V9M-9 0H9" strokeWidth="3" /></g>
        </g>
      ))}
    </g>
  );
}

/**
 * Occasional pedestrians and passing cars. `where` picks the layer: "mid" is
 * behind the character (pedestrians, far-lane cars); "front" is in front of him.
 */
export type Lanes = { ped: number; far: number; near: number };

export function Traffic({ where, enabled, lanes }: { where: "mid" | "front"; enabled: boolean; lanes: Lanes }) {
  const pedRef = useRef<SVGGElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const pedBusy = useRef(false);
  const carBusy = useRef(false);
  const [pedIdx, setPedIdx] = useState(0);
  const [carIdx, setCarIdx] = useState(where === "front" ? 0 : 2);

  const move = (g: SVGGElement | null, y: number, dir: 1 | -1, ms: number, busy: { current: boolean }, scale = 1) => {
    if (!g || busy.current) return;
    busy.current = true;
    const from = dir === 1 ? -280 : 1950;
    const to = dir === 1 ? 1950 : -280;
    g.style.visibility = "visible";
    g.animate(
      [
        { transform: `translate(${from}px,${y}px) scale(${dir * scale},${scale})` },
        { transform: `translate(${to}px,${y}px) scale(${dir * scale},${scale})` },
      ],
      { duration: ms, easing: "linear" },
    ).finished.then(() => { g.style.visibility = "hidden"; busy.current = false; }, () => { busy.current = false; });
  };

  // Pedestrians (mid layer only)
  useSchedule(() => {
    setPedIdx((i) => (i + 1) % PEDS.length);
    const dir = Math.random() < 0.5 ? 1 : -1;
    move(pedRef.current, lanes.ped, dir, 20000 + Math.random() * 6000, pedBusy, 0.98);
  }, 12000, 26000, { enabled: enabled && where === "mid", first: 6000 });

  // Cars: far lane behind the kid (mid, driving left) and near lane in front (driving right)
  useSchedule(() => {
    setCarIdx((i) => (i + 1) % CARS.length);
    if (where === "front") move(carRef.current, lanes.near, 1, 7500 + Math.random() * 1500, carBusy);
    else move(carRef.current, lanes.far, -1, 9500 + Math.random() * 1500, carBusy, 0.85);
  }, where === "front" ? 20000 : 28000, where === "front" ? 42000 : 55000, { enabled, first: where === "front" ? 9000 : 18000 });

  return (
    <svg viewBox="0 0 1672 941" preserveAspectRatio="none" className="scene-svg" aria-hidden="true" focusable="false" fill="none" stroke={C.ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {where === "mid" && (
        <g ref={pedRef} style={{ visibility: "hidden" }}>
          <Pedestrian p={PEDS[pedIdx]} />
        </g>
      )}
      <g ref={carRef} style={{ visibility: "hidden" }} className="car">
        <CarArt c={CARS[carIdx]} />
      </g>
    </svg>
  );
}
