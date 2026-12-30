"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, useSchedule } from "@/hooks/useSchedule";
import { play } from "@/lib/sfx";

/**
 * A pigeon that pecks, and flies off when clicked, returning later from the
 * other side. Purely decorative, so it is hidden from assistive tech.
 */
export function Pigeon({ x, y, flip = false, s = 1, away = [260, -300] }: { x: number; y: number; flip?: boolean; s?: number; away?: [number, number] }) {
  const root = useRef<SVGGElement>(null);
  const body = useRef<SVGGElement>(null);
  const gone = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dir = flip ? -1 : 1;
  useEffect(() => () => clearTimeout(timer.current), []);

  const fly = () => {
    const el = root.current;
    if (!el || gone.current) return;
    gone.current = true;
    play("coo");
    if (prefersReducedMotion()) {
      // No flight: just hide it for a while.
      el.style.opacity = "0";
      timer.current = setTimeout(() => { el.style.opacity = "1"; gone.current = false; }, 12000);
      return;
    }
    el.classList.add("flying");
    el.animate(
      [
        { transform: "translate(0px,0px)", opacity: 1 },
        { transform: `translate(${(-dir * away[0]) / 6}px,-40px)`, opacity: 1, offset: 0.2 },
        { transform: `translate(${-dir * away[0]}px,${away[1]}px)`, opacity: 0 },
      ],
      { duration: 1500, easing: "cubic-bezier(.4,0,.8,.6)", fill: "forwards" },
    ).finished.then(() => {
      el.classList.remove("flying");
      timer.current = setTimeout(() => {
        // Return, landing from above on the far side.
        el.classList.add("flying");
        el.animate(
          [
            { transform: `translate(${dir * away[0]}px,${away[1]}px)`, opacity: 0 },
            { transform: `translate(${dir * 30}px,-30px)`, opacity: 1, offset: 0.7 },
            { transform: "translate(0px,0px)", opacity: 1 },
          ],
          { duration: 1700, easing: "ease-out", fill: "forwards" },
        ).finished.then(() => { el.classList.remove("flying"); gone.current = false; }, () => {});
      }, 9000 + Math.random() * 9000);
    }, () => {});
  };

  // Occasional peck.
  useSchedule(() => {
    const b = body.current;
    if (!b || gone.current) return;
    b.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(14deg)", offset: 0.3 }, { transform: "rotate(0deg)", offset: 0.5 }, { transform: "rotate(12deg)", offset: 0.7 }, { transform: "rotate(0deg)" }], { duration: 900 });
  }, 2500, 7000);

  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <g ref={root} className="pigeon" onClick={fly}>
        <rect x="-34" y="-58" width="68" height="62" fill="transparent" stroke="none" />
        <ellipse cx="0" cy="2" rx="22" ry="4" fill="#2a2752" opacity=".25" stroke="none" />
        <path d="M-6 -12V0M8 -12V0M-12 0H-2M2 0H12" stroke="#d8724f" strokeWidth="3" />
        <g ref={body} style={{ transformOrigin: "10px -24px" }}>
          <path d="M-26 -22Q-24 -40 -4 -40Q16 -42 22 -30L26 -34Q30 -38 32 -30Q30 -20 22 -16Q6 -8 -12 -12Q-22 -14 -26 -22Z" fill="#a9a6c9" strokeWidth="3.5" />
          <path className="wing" d="M-16 -28Q-4 -36 10 -26Q4 -16 -12 -18Z" fill="#8280ad" strokeWidth="3" style={{ transformOrigin: "-8px -28px" }} />
          <circle cx="20" cy="-38" r="9" fill="#a9a6c9" strokeWidth="3.5" />
          <path d="M28 -39L38 -37L28 -34Z" fill="#ffce59" strokeWidth="2.5" />
          <circle cx="23" cy="-40" r="1.8" fill="#2a2752" stroke="none" />
          <path d="M-4 -42Q4 -46 12 -44" stroke="#c9c7e2" strokeWidth="3" />
        </g>
      </g>
    </g>
  );
}
