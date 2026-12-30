"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { BusParts } from "@/components/bus/parts";
import { attr, clearStyle, setStyle } from "@/lib/dom";

type Refs = {
  parts: BusParts;
  stage: RefObject<HTMLElement | null>;
  kid: RefObject<HTMLElement | null>;
  shelter: RefObject<HTMLElement | null>;
  tablet: RefObject<HTMLElement | null>;
};

type Callbacks = {
  onStart: (to: number) => void;
  /** Called once, while the cabin fully covers the street: swap the scene underneath. */
  onScene: (to: number) => void;
  onLand: (to: number) => void;
};

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => x * x * (3 - 2 * x);

/** Milliseconds from select to landing. The timeline is a pure function of t, so skipping or cancelling can reset everything. */
export const RIDE_MS = 7310;

/**
 * The bus journey, ported from the v9 reference and driven by requestAnimationFrame:
 * bus arrives and kneels, doors open, the character boards, the camera zooms into his window,
 * the cabin takes over (scenery slides past, next stop lit up), the camera pulls back at the
 * new stop and he steps off. Each ride has an id; land() invalidates it and resets every element.
 */
export function useRide(refs: Refs, cb: Callbacks) {
  const seq = useRef(0);
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  });

  const reset = useCallback(() => {
    const { parts, kid, shelter, tablet } = refs;
    clearStyle(parts.bus.current, "transform", "translate", "transform-origin");
    clearStyle(parts.body.current, "transform");
    clearStyle(kid.current, "translate", "opacity");
    clearStyle(kid.current?.querySelector("svg"), "transform");
    attr(kid.current, "data-walk", null);
    clearStyle(shelter.current, "translate");
    clearStyle(tablet.current, "translate");
    attr(parts.cabin.current, "hidden", "");
    clearStyle(parts.cabin.current, "opacity");
    clearStyle(parts.to.current, "opacity");
    clearStyle(parts.from.current, "transform");
    clearStyle(parts.to.current, "transform");
    attr(parts.shell.current, "style", null);
    attr(parts.doorL.current, "transform", null);
    attr(parts.doorR.current, "transform", null);
    attr(parts.rider.current, "transform", null);
    clearStyle(parts.rider.current, "opacity");
    attr(parts.nod.current, "transform", null);
    attr(parts.eyes.current, "transform", null);
    attr(parts.straps.current, "transform", null);
    parts.wheels.forEach((w) => attr(w.current, "transform", null));
  }, [refs]);

  const land = useCallback(
    (to: number) => {
      seq.current++;
      reset();
      cbRef.current.onLand(to);
    },
    [reset],
  );

  /** Stop mid-ride (e.g. a hash change) without landing. */
  const cancel = useCallback(() => {
    seq.current++;
    reset();
  }, [reset]);

  const ride = useCallback(
    (from: number, to: number) => {
      const { parts, kid, shelter, tablet, stage } = refs;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const bus = parts.bus.current;
      const k = kid.current;
      const st = stage.current;
      if (!bus || !k || !st || from === to || reduced) {
        cbRef.current.onScene(to);
        return land(to);
      }
      const id = ++seq.current;
      cbRef.current.onStart(to);
      const kidSvg = k.querySelector("svg");
      let switched = false;
      const start = performance.now();

      const frame = (now: number) => {
        if (id !== seq.current) return;
        const t = now - start;
        const p = (at: number, len: number) => clamp((t - at) / len);
        const smooth = (at: number, len: number) => ease(p(at, len));

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const sr = st.getBoundingClientRect();
        const w = bus.offsetWidth;
        const u = w / 72;
        const px = w / 800;
        const busCx = sr.left + bus.offsetLeft; // screen x of the bus's anchor (its centre) at rest

        const travel = smooth(2510, 2500);
        const enter = Math.pow(1 - p(0, 1000), 2.2);
        const exit = Math.pow(p(6260, 1050), 2.3);
        const inFrom = -(busCx + w / 2) - vw * 0.25; // fully off-screen left
        const outTo = vw - (busCx - w / 2) + vw * 0.15; // fully off-screen right
        const shift = inFrom * enter + outTo * exit + u * 8 * Math.sin(Math.PI * travel);
        const kneel = smooth(790, 250) - smooth(2330, 300) + smooth(4590, 270) - smooth(6120, 210);
        const zoom = smooth(2330, 535) - smooth(4570, 530);

        // Camera: scale the bus about its doorway window and bring that window to screen centre.
        const target = Math.min(5.4, (vh * 3.05) / 850 / (px * 0.638));
        setStyle(bus, {
          "transform-origin": "62.125% 35%",
          transform: `translateX(-50%) scale(${1 + zoom * (target - 1)})`,
          translate: `${shift + zoom * (vw * 0.5 - (busCx + 97 * px) - shift)}px ${zoom * (vh * 0.469 - (sr.top + bus.offsetTop + 98 * px))}px`,
        });
        setStyle(parts.body.current, { transform: `translateY(${kneel * 2 * px}px)` });

        // Cabin: opaque while the camera is at the window, with a short crossfade either side.
        const cabinOn = smooth(2790, 110) - smooth(4520, 110);
        const cabin = parts.cabin.current;
        if (cabinOn > 0) {
          attr(cabin, "hidden", null);
          setStyle(cabin, { opacity: cabinOn });
          setStyle(parts.shell.current, { transform: `translateX(-50%) scale(${1 + 0.025 * Math.sin(Math.PI * travel)})` });
          setStyle(parts.from.current, { transform: `translate3d(${-travel * 36}%,0,0)` });
          setStyle(parts.to.current, { transform: `translate3d(${-travel * 36}%,0,0)`, opacity: smooth(3320, 820) });
          attr(parts.nod.current, "transform", `rotate(${1.6 * Math.sin(t / 195)} 51 86)`);
          attr(parts.eyes.current, "transform", `translate(0 58) scale(1 ${1 - 0.94 * Math.sin(Math.PI * p(3790, 170))}) translate(0 -58)`);
          attr(parts.straps.current, "transform", `skewX(${3 * Math.sin(t / 260)})`);
        } else {
          attr(cabin, "hidden", "");
        }

        // The street itself: the shelter and tablet slide away with the old stop and back with the new one.
        const old = travel < 0.5;
        if (!old && !switched) {
          switched = true;
          cbRef.current.onScene(to);
        }
        const away = (old ? -travel : 1 - travel) * vw * 1.7;
        setStyle(shelter.current, { translate: `${away}px` });
        setStyle(tablet.current, { translate: `${away}px` });

        // Doors and wheels.
        const door = smooth(975, 305) - smooth(2115, 305) + smooth(4830, 290) - smooth(5950, 300);
        attr(parts.doorL.current, "transform", `translate(${-door * 63} 0)`);
        attr(parts.doorR.current, "transform", `translate(${door * 63} 0)`);
        const distance = shift + travel * vw * 2.46;
        parts.wheels.forEach((el, i) => attr(el.current, "transform", `rotate(${(distance * 57.296) / (41 * px)} ${i ? 491 : 151} 230)`));

        // The character: walks to the doorway and up the step, rides, then steps off and walks home.
        const off = t >= 4800;
        const step = off ? 1 - p(5130, 810) : p(1290, 810);
        const walk = ease(Math.min(1, step * 1.21));
        const lift = ease(clamp((step - 0.62) / 0.38));
        const scale = 1 - 0.22 * lift;
        const dx = bus.offsetLeft + 225 * px - k.offsetLeft;
        const dy = 5.5 * u - 85 * px + k.offsetHeight * 0.044 * scale;
        const phase = walk * Math.PI * 4;
        const hop = Math.abs(Math.sin(phase));
        setStyle(k, { translate: `${dx * walk}px ${lift * dy - hop * u * 0.25}px` });
        setStyle(kidSvg, { transform: `scale(${(off && step > 0.01 ? -1 : 1) * scale},${scale})` });
        attr(k, "data-walk", (t > 1290 && t < 2100) || (t > 5130 && t < 5940) ? "1" : null);
        const aboard = t >= 2100 && t < 5130;
        setStyle(k, { opacity: aboard ? 0 : 1 });
        setStyle(parts.rider.current, { opacity: aboard ? 1 : 0 });
        const seat = smooth(2100, 480) - smooth(4610, 520);
        const flip = t < 4800 ? 1 : -1;
        const rx = 625 - 128 * seat;
        const ry = 82 - 17 * seat + Math.sin(phase) * 0.7;
        attr(parts.rider.current, "transform", `translate(${rx - flip * 33.81} ${ry}) scale(${flip * 0.638} 0.638)`);

        if (t >= RIDE_MS) return land(to);
        requestAnimationFrame(frame);
      };
      frame(start); // first frame synchronously, so the bus is off-screen before React shows it
    },
    [refs, land],
  );

  return { ride, land, cancel };
}
