import { createRef, type RefObject } from "react";

/** Every moving piece of the bus and its interior, shared between the components and useRide. */
export type BusParts = {
  bus: RefObject<HTMLDivElement | null>;
  body: RefObject<SVGSVGElement | null>;
  rider: RefObject<SVGGElement | null>;
  doorL: RefObject<SVGGElement | null>;
  doorR: RefObject<SVGGElement | null>;
  wheels: RefObject<SVGUseElement | null>[];
  cabin: RefObject<HTMLDivElement | null>;
  shell: RefObject<HTMLDivElement | null>;
  from: RefObject<HTMLDivElement | null>;
  to: RefObject<HTMLDivElement | null>;
  nod: RefObject<SVGGElement | null>;
  eyes: RefObject<SVGGElement | null>;
  straps: RefObject<SVGGElement | null>;
};

/** One bus per page: a module-level set of refs keeps the animation hook and the SVG components in step. */
export const busParts: BusParts = {
  bus: createRef(), body: createRef(), rider: createRef(), doorL: createRef(), doorR: createRef(),
  wheels: [createRef(), createRef()],
  cabin: createRef(), shell: createRef(), from: createRef(), to: createRef(),
  nod: createRef(), eyes: createRef(), straps: createRef(),
};

/** Look a part up by name (a plain function, so JSX can attach it as a ref without reading it during render). */
export function part<K extends Exclude<keyof BusParts, "wheels">>(k: K): BusParts[K] {
  return busParts[k];
}
export const wheelRef = (i: number) => busParts.wheels[i];
