"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/hooks/useSchedule";
import { play } from "@/lib/sfx";

/** Hand-drawn SVG sprites. Stroke styling comes from .sprite svg in world.css. */

export type BoardMode = "idle" | "arriving";

/** The electronic arrival board: cycles messages and counts down minutes. */
function ArrivalSign({ dest, mode }: { dest: string; mode: BoardMode }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setTick((n) => n + 1), 3200);
    return () => clearInterval(t);
  }, []);

  const mins = 7 - (Math.floor(tick / 3) % 8);
  const eta = mins <= 0 ? "DUE" : `${mins} MIN`;
  const msgs = [`Q31 • ${dest}`, mode === "arriving" ? "ARRIVING NOW" : `ARRIVES ${eta}`, "Q31 QUEENS LOCAL"];
  const text = mode === "arriving" ? "Q31 ARRIVING ●" : msgs[tick % msgs.length];

  useEffect(() => { if (tick > 0 && mode === "idle") play("beep"); }, [tick, mode]);

  return (
    <g>
      <rect x="43" y="48" width="278" height="39" rx="4" fill="#1b1933" />
      <clipPath id="sign-clip"><rect x="46" y="50" width="272" height="35" rx="3" /></clipPath>
      <g clipPath="url(#sign-clip)">
        <text
          key={text}
          className={`led${mode === "arriving" ? " led-blink" : ""}`}
          x="182" y="74" fill="var(--tone)" stroke="none" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold"
        >
          {text}
        </text>
        <rect x="46" y="50" width="272" height="35" fill="url(#led-dots)" stroke="none" opacity=".35" />
      </g>
      <defs>
        <pattern id="led-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#1b1933" stroke="none" />
        </pattern>
      </defs>
    </g>
  );
}

export function Shelter({ dest, mode }: { dest: string; mode: BoardMode }) {
  return (
    <svg viewBox="0 0 380 268" aria-hidden="true" focusable="false">
      <ellipse cx="191" cy="257" rx="208" ry="14" fill="#302956" opacity=".3" stroke="none" />
      <path d="M22 256V30H344V256Z" fill="#96d6e6" fillOpacity=".84" />
      <path d="M55 126L110 71M54 154L137 71M197 206L294 109M250 185L302 133" stroke="#fff" opacity=".5" strokeWidth="9" />
      <path d="M23 250H341M125 28V247M236 28V247" strokeWidth="7" />
      <path fill="var(--deep)" d="M14 33H29V258H14ZM337 33H352V258H337Z" />
      <path d="M6 39L20 8Q22 4 36 4H330Q344 4 348 10L362 39Z" fill="var(--tone)" />
      <rect x="4" y="32" width="360" height="14" rx="5" fill="var(--deep)" />
      <ArrivalSign dest={dest} mode={mode} />
      <path d="M63 214V253M203 214V253" strokeWidth="11" />
      <rect x="40" y="174" width="190" height="34" rx="6" fill="#ed965a" />
      <rect x="35" y="209" width="200" height="14" rx="5" fill="#ffc477" />
      <path d="M44 191H227" />
    </svg>
  );
}

export function Tablet() {
  return (
    <svg viewBox="0 0 90 160" aria-hidden="true" focusable="false">
      <path d="M39 72H52V147H39Z" fill="#636686" />
      <rect x="22" y="145" width="49" height="10" rx="4" fill="#414761" />
      <rect x="4" y="5" width="82" height="98" rx="12" fill="#373753" />
      <rect x="11" y="12" width="68" height="80" rx="6" fill="#fffadc" />
      <path d="M24 28H48V52H65V77" stroke="#e67049" strokeWidth="6" />
      <g fill="#ffcf6d">
        <circle cx="24" cy="28" r="6" />
        <circle cx="48" cy="52" r="6" />
        <circle cx="65" cy="77" r="6" />
      </g>
    </svg>
  );
}
