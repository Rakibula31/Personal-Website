"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./useSchedule";

export type Act = "phone" | "adjust" | "wave" | null;

const IDLE_BEFORE_SIT = 45_000;

/**
 * The character's personality: randomized blinking, looking at the cursor, idle
 * actions (phone, headphones), waving, and sitting down after a long idle.
 */
export function useKid(kid: RefObject<HTMLElement | null>, riding: boolean) {
  const [sitting, setSitting] = useState(false);
  const [act, setAct] = useState<Act>(null);
  const last = useRef(0);
  const sitAt = useRef(0);
  const actTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduced = useRef(false);

  const doAct = useCallback((a: Exclude<Act, null>, ms: number) => {
    clearTimeout(actTimer.current);
    setAct(a);
    actTimer.current = setTimeout(() => setAct(null), ms);
  }, []);

  /** On his feet and idle actions cancelled: called when a bus is called. */
  const stand = useCallback(() => {
    clearTimeout(actTimer.current);
    last.current = Date.now();
    sitAt.current = 0;
    setAct(null);
    setSitting(false);
  }, []);

  const wave = useCallback(() => {
    last.current = Date.now();
    setSitting(false);
    doAct("wave", 1300);
  }, [doAct]);

  // Look at the cursor: normalised offset written as CSS variables.
  useEffect(() => {
    const el = kid.current;
    if (!el) return;
    reduced.current = prefersReducedMotion();
    last.current = Date.now();
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (reduced.current) return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.45);
        const dy = (e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight * 0.45);
        el.style.setProperty("--lx", Math.max(-1, Math.min(1, dx)).toFixed(3));
        el.style.setProperty("--ly", Math.max(-1, Math.min(1, dy)).toFixed(3));
      });
    };
    const onActive = () => {
      last.current = Date.now();
      if (sitAt.current && Date.now() - sitAt.current > 1500) { sitAt.current = 0; setSitting(false); }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    for (const ev of ["pointermove", "pointerdown", "keydown", "touchstart"]) window.addEventListener(ev, onActive, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      for (const ev of ["pointermove", "pointerdown", "keydown", "touchstart"]) window.removeEventListener(ev, onActive);
      cancelAnimationFrame(raf);
    };
  }, [kid]);

  // Randomised blinking (sometimes twice).
  useEffect(() => {
    const el = kid.current;
    if (!el || prefersReducedMotion()) return;
    let t: ReturnType<typeof setTimeout>;
    const blink = (double: boolean) => {
      el.setAttribute("data-blink", "1");
      setTimeout(() => {
        el.removeAttribute("data-blink");
        if (double) setTimeout(() => blink(false), 120);
      }, 130);
    };
    const loop = () => {
      t = setTimeout(() => { blink(Math.random() < 0.2); loop(); }, 1800 + Math.random() * 4800);
    };
    loop();
    return () => clearTimeout(t);
  }, [kid]);

  // Idle behaviour: occasional phone check / headphone adjust, then sit down.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        if (!riding && !document.hidden && !sitting) doAct(Math.random() < 0.55 ? "phone" : "adjust", 2800);
        loop();
      }, 9000 + Math.random() * 9000);
    };
    loop();
    const sit = setInterval(() => {
      if (!riding && !sitting && !document.hidden && Date.now() - last.current > IDLE_BEFORE_SIT) {
        clearTimeout(actTimer.current);
        setAct(null);
        setSitting(true);
        sitAt.current = Date.now();
      }
    }, 1000);
    return () => { clearTimeout(t); clearInterval(sit); };
  }, [riding, sitting, doAct]);

  useEffect(() => () => clearTimeout(actTimer.current), []);

  return { sitting, act, wave, stand };
}
