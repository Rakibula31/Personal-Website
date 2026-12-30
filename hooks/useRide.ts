"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

type Refs = {
  bus: RefObject<HTMLElement | null>;
  kid: RefObject<HTMLElement | null>;
  street: RefObject<HTMLElement | null>;
  fade: RefObject<HTMLElement | null>;
};

type Callbacks = {
  /** The bus has taken the kid away: swap the scene behind the fade. */
  onScene: (stop: number) => void;
  onStart: (stop: number) => void;
  onLand: (stop: number) => void;
};

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const done = (a: Animation) => a.finished.then(() => undefined, () => undefined);

/**
 * The bus journey as one cancellable timeline. Each ride gets an id; starting a
 * new ride or calling land() bumps the counter so any in-flight steps stop.
 */
export function useRide(refs: Refs, cb: Callbacks) {
  const seq = useRef(0);
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  });

  const cancelAnimations = useCallback(() => {
    for (const r of [refs.bus, refs.kid, refs.street, refs.fade]) {
      r.current?.getAnimations().forEach((a) => a.cancel());
    }
    refs.bus.current?.classList.remove("open");
    refs.kid.current?.removeAttribute("data-walk");
    refs.kid.current?.removeAttribute("data-face");
  }, [refs]);

  const land = useCallback(
    (stop: number) => {
      seq.current++;
      cancelAnimations();
      cbRef.current.onLand(stop);
    },
    [cancelAnimations],
  );

  const ride = useCallback(
    async (from: number, to: number) => {
      const bus = refs.bus.current;
      const kid = refs.kid.current;
      const street = refs.street.current;
      const fade = refs.fade.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!bus || !kid || !street || !fade || from === to || reduced) {
        cbRef.current.onScene(to);
        return land(to);
      }

      const id = ++seq.current;
      const live = () => id === seq.current;
      cbRef.current.onStart(to);

      const drive = (a: string, b: string, ms: number, easing: string) =>
        done(bus.animate([{ translate: a }, { translate: b }], { duration: ms, easing, fill: "forwards" }));

      const board = async (reverse: boolean) => {
        const x = bus.getBoundingClientRect();
        const k = kid.getBoundingClientRect();
        const dx = x.left + x.width * 0.78 - k.left - k.width / 2;
        kid.setAttribute("data-walk", "1");
        if (reverse) kid.setAttribute("data-face", "left");
        await done(
          kid.animate(
            [
              { transform: "translateX(-50%)", opacity: 1 },
              { transform: `translate(calc(-50% + ${dx}px),-4px)`, opacity: 1, offset: 0.6 },
              { transform: `translate(calc(-50% + ${dx}px),-22px) scale(.8)`, opacity: 0 },
            ],
            { duration: 950, easing: "ease-in-out", fill: "forwards", direction: reverse ? "reverse" : "normal" },
          ),
        );
        kid.removeAttribute("data-walk");
        kid.removeAttribute("data-face");
      };

      // Bus arrives, kid boards, bus leaves.
      await drive("-120vw", "0px", 850, "ease-out");
      if (!live()) return;
      bus.classList.add("open");
      await wait(270);
      if (!live()) return;
      await board(false);
      if (!live()) return;
      bus.classList.remove("open");
      await wait(280);
      if (!live()) return;
      await drive("0px", "130vw", 740, "ease-in");
      if (!live()) return;

      // Time passes: dip to ink, swap the scene underneath.
      fade.animate([{ opacity: 0 }, { opacity: 0.6, offset: 0.5 }, { opacity: 0 }], { duration: 680 });
      street.animate([{ transform: "scale(1)" }, { transform: "scale(1.04)", offset: 0.5 }, { transform: "scale(1)" }], { duration: 680 });
      await wait(330);
      if (!live()) return;
      cbRef.current.onScene(to);

      // Bus arrives at the new stop, kid steps off.
      await drive("-120vw", "0px", 740, "ease-out");
      if (!live()) return;
      bus.classList.add("open");
      await wait(260);
      if (!live()) return;
      await board(true);
      if (!live()) return;
      bus.classList.remove("open");
      await drive("0px", "130vw", 650, "ease-in");
      if (live()) land(to);
    },
    [refs, land],
  );

  return { ride, land };
}
