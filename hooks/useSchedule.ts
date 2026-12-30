"use client";

import { useEffect, useRef } from "react";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Runs fn at random intervals between min and max ms; skips ticks while the tab is hidden. */
export function useSchedule(fn: () => void, min: number, max: number, opts: { enabled?: boolean; first?: number } = {}) {
  const { enabled = true, first } = opts;
  const ref = useRef(fn);
  useEffect(() => { ref.current = fn; });
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    let t: ReturnType<typeof setTimeout>;
    const next = (initial?: number) => {
      t = setTimeout(() => {
        if (!document.hidden) ref.current();
        next();
      }, initial ?? min + Math.random() * (max - min));
    };
    next(first);
    return () => clearTimeout(t);
  }, [enabled, min, max, first]);
}
