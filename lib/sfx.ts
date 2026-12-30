/**
 * Tiny synthesized sound effects. Off by default; the visitor opts in with the
 * footer toggle. Every call site already goes through play(), so swapping in
 * recorded audio later only touches this file.
 */
export type Sfx = "tap" | "hover" | "open" | "close" | "pop" | "coo" | "chime" | "hello" | "beep";

let ctx: AudioContext | null = null;
let enabled = false;

export const sfx = {
  get enabled() { return enabled; },
  set(on: boolean) {
    enabled = on;
    try { localStorage.setItem("sfx", on ? "1" : "0"); } catch { /* private mode */ }
    if (on) play("pop");
  },
  restore() {
    try { enabled = localStorage.getItem("sfx") === "1"; } catch { enabled = false; }
    return enabled;
  },
};

function tone(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0, slideTo?: number) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export function play(name: Sfx) {
  if (!enabled || typeof window === "undefined") return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
  } catch { return; }
  switch (name) {
    case "hover": tone(880, 0.06, "sine", 0.025); break;
    case "tap": tone(520, 0.08, "triangle", 0.07); break;
    case "open": tone(440, 0.09, "triangle", 0.06); tone(660, 0.12, "triangle", 0.06, 0.07); break;
    case "close": tone(660, 0.08, "triangle", 0.05); tone(440, 0.1, "triangle", 0.05, 0.06); break;
    case "pop": tone(300, 0.12, "sine", 0.09, 0, 700); break;
    case "coo": tone(260, 0.14, "triangle", 0.06, 0, 220); tone(240, 0.16, "triangle", 0.06, 0.16, 200); break;
    case "hello": tone(600, 0.1, "sine", 0.07); tone(800, 0.14, "sine", 0.07, 0.1); break;
    case "beep": tone(1200, 0.05, "square", 0.02); break;
    case "chime": tone(784, 0.5, "sine", 0.07); tone(988, 0.6, "sine", 0.06, 0.18); tone(1319, 0.8, "sine", 0.05, 0.36); break;
  }
}
