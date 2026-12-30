"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Shelter, Tablet } from "./Sprites";
import { Kid } from "./Kid";
import { BusExterior } from "./bus/BusExterior";
import { BusInterior } from "./bus/BusInterior";
import { busParts as parts, part } from "./bus/parts";
import { ArcadeRoom } from "./ArcadeRoom";
import { originOf, type Origin } from "./Dialog";
import { AboutModal, CardModal, HelloDialog, StopPanel, StopPicker } from "./Panels";
import { MusicChip, MusicPanel } from "./MusicPlayer";
import { SceneArt, lanes } from "./scenes/Scenes";
import { Traffic } from "./scenes/Traffic";
import type { Hotspot } from "./scenes/common";
import { useRide } from "@/hooks/useRide";
import { useSpotify } from "@/hooks/useSpotify";
import { useKid } from "@/hooks/useKid";
import { useParallax } from "@/hooks/useParallax";
import { prefersReducedMotion } from "@/hooks/useSchedule";
import { play, sfx } from "@/lib/sfx";
import { aliases, profile, stops } from "@/content/stops";
import { sceneArt } from "@/content/scenes";

const idFromHash = () => {
  const h = location.hash.slice(1);
  const i = stops.findIndex((s) => s.id === (aliases[h] ?? h));
  return i < 0 ? 0 : i;
};

export function World() {
  const [stop, setStop] = useState(0); // where the character actually is
  const [scene, setScene] = useState(0); // which environment is on screen
  const [route, setRoute] = useState({ from: 0, to: 0 });
  const [riding, setRiding] = useState(false);
  const [picker, setPicker] = useState(false);
  const [panel, setPanel] = useState(false);
  const [card, setCard] = useState<{ k: number; origin: Origin } | null>(null);
  const [musicOpen, setMusicOpen] = useState(false);
  const [musicSeen, setMusicSeen] = useState(false); // album art is fetched only once the queue has been opened
  const embedRef = useRef<HTMLDivElement>(null);
  const music = useSpotify(embedRef);
  const [hello, setHello] = useState<Origin | false>(false);
  const [arcade, setArcade] = useState<Origin | false>(false);
  const [sound, setSound] = useState(false);
  const [pan, setPan] = useState(1); // portrait only: 0 left, 1 centre, 2 right
  const [bench, setBench] = useState(false);
  const [hint, setHint] = useState(true);
  const [photo, setPhoto] = useState<[number, number]>([0, 0]); // selected photo in the hiking and cooking galleries

  const stage = useRef<HTMLDivElement>(null);
  const kid = useRef<HTMLButtonElement>(null);
  const shelter = useRef<HTMLDivElement>(null);
  const tablet = useRef<HTMLButtonElement>(null);
  const target = useRef(0);
  const stopRef = useRef(0);
  const refs = useMemo(() => ({ parts, stage, kid, shelter, tablet }), []);

  useParallax(stage);
  const { sitting, act, wave, stand } = useKid(kid, riding);

  const arrive = useCallback((i: number, push: boolean) => {
    stopRef.current = i;
    target.current = i;
    setStop(i);
    setScene(i);
    setBench(false);
    setPan(1);
    if (push) {
      const hash = `#${stops[i].id}`;
      if (location.hash !== hash) history.pushState(null, "", hash);
    }
  }, []);

  const { ride, land, cancel } = useRide(refs, {
    onStart: () => setRiding(true),
    onScene: (i) => setScene(i),
    onLand: (i) => {
      setRiding(false);
      arrive(i, true);
      play("chime");
    },
  });

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from storage and the URL */
    setSound(sfx.restore());
    const i = idFromHash();
    if (i > 0) {
      arrive(i, false);
      const want = `#${stops[i].id}`;
      if (location.hash !== want) history.replaceState(null, "", want); // old #courses / #activities links
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [arrive]);

  // Back/forward or a pasted hash jumps straight to that stop (and abandons any ride in progress).
  useEffect(() => {
    const onHash = () => {
      const i = idFromHash();
      if (i === stopRef.current && !riding) return;
      cancel();
      setRiding(false);
      setPanel(false);
      setCard(null);
      setArcade(false);
      setPicker(false);
      arrive(i, false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [arrive, cancel, riding]);

  const skip = useCallback(() => land(target.current), [land]);

  useEffect(() => {
    if (!riding) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [riding, skip]);

  const choose = () => {
    if (riding) return;
    play("open");
    setHint(false);
    setPicker(true);
  };

  const go = (i: number) => {
    if (riding) return;
    setPicker(false);
    setPanel(false);
    setCard(null);
    setArcade(false);
    if (i === stopRef.current) {
      if (i > 0) setPanel(true);
      return;
    }
    target.current = i;
    setRoute({ from: stopRef.current, to: i });
    setBench(false);
    play("tap");
    stand();
    ride(stopRef.current, i);
  };

  const onHotspot = useCallback((h: Hotspot, el: Element) => {
    if (target.current !== stopRef.current) return; // a ride is in progress
    play("open");
    if (h.kind === "card") {
      setPanel(false);
      setCard({ k: h.k, origin: originOf(el) });
    } else if (h.kind === "panel") {
      setPanel(true);
    } else if (h.kind === "arcade") {
      setArcade(originOf(el));
    } else if (h.kind === "link") {
      if (h.newTab === false) window.location.href = h.href;
      else window.open(h.href, "_blank", "noopener,noreferrer");
    } else if (h.kind === "ride") {
      go(h.to);
    } else if (h.kind === "bench") {
      const k = kid.current;
      const moving = !prefersReducedMotion();
      if (moving) {
        k?.setAttribute("data-walk", "1");
        k?.setAttribute("data-face", bench ? "right" : "left");
        setTimeout(() => { k?.removeAttribute("data-walk"); k?.removeAttribute("data-face"); }, 1400);
      }
      setBench((b) => !b);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- go and bench are read at click time
  }, [bench, riding]);

  const clickKid = (e: React.MouseEvent<HTMLButtonElement>) => {
    const origin = originOf(e.currentTarget);
    play("hello");
    setBench(false);
    if (prefersReducedMotion()) return setHello(origin);
    wave();
    setTimeout(() => setHello(origin), 850);
  };

  const touchX = useRef<number | null>(null);
  const nudge = (d: number) => { setPan((p) => Math.max(0, Math.min(2, p + d))); play("tap"); };
  const toggleSound = () => { const on = !sound; setSound(on); sfx.set(on); };

  const art = sceneArt[scene];
  const place = stops[scene];
  const dest = stops[route.to];
  const last = stop === stops.length - 1;
  const status = riding ? `Next stop • ${dest.place} / ${dest.label}` : stop ? place.place : profile.tagline;
  const overlayOpen = picker || panel || card !== null || arcade !== false;

  return (
    <div
      className={`world${riding ? " riding" : ""}`}
      data-stop={scene}
      style={{ "--pfx": [0.06, 0.45, 0.92][pan], "--lfx": pan === 1 ? (scene === 2 ? 0.85 : 0.5) : [0.04, 0.5, 0.96][pan], "--tone": art.tone, "--deep": art.deep, "--light": art.filter, "--fill": art.fill, "--sky": art.sky } as React.CSSProperties}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null || overlayOpen) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 60) nudge(dx < 0 ? 1 : -1);
      }}
    >
      <div ref={stage} className="stage">
        <div className="bgwrap">
          <div className="layer l-back" key={`back-${scene}`}><SceneArt i={scene} onHotspot={onHotspot} /></div>
          <div className="layer l-mid"><Traffic where="mid" enabled={!riding} lanes={lanes[scene]} /></div>
        </div>

        <div className="layer l-sprites">
          <div ref={shelter} className="sprite shelter"><Shelter dest={place.sign} mode={riding ? "arriving" : "idle"} /></div>
          <button
            ref={kid}
            className={`sprite kid${sitting || bench ? " pose-sit" : ""}${bench ? " at-bench" : ""}${act ? ` act-${act}` : ""}`}
            onClick={clickKid}
            aria-label="Say hi to Rakibul"
          >
            <span className="kid-tag">Say hi</span>
            <Kid />
          </button>
          <button ref={tablet} className="sprite tablet" onClick={choose} disabled={riding} aria-label="Open the stop menu">
            {hint && <span className="hint">Tap for stops ↓</span>}
            <Tablet />
          </button>
          <div ref={part("bus")} className="sprite bus"><BusExterior led={riding ? `Q31  ${dest.sign}` : "Q31 QUEENS LOCAL"} /></div>
        </div>

        <div className="layer l-front">
          <Traffic where="front" enabled={!riding} lanes={lanes[scene]} />
        </div>
      </div>

      <BusInterior fromArt={sceneArt[route.from].src} toArt={sceneArt[route.to].src} board={dest.sign} />

      <button className="chip pan pan-l" onClick={() => nudge(-1)} disabled={pan === 0} aria-label="Look left">◀</button>
      <button className={`chip pan pan-r${pan === 1 ? " nudge" : ""}`} onClick={() => nudge(1)} disabled={pan === 2} aria-label="Look right">▶</button>

      <div className="intro">
        {!riding && <p key={`t-${stop}`} className="title" aria-hidden="true">{stop ? stops[stop].label : profile.name}</p>}
        <span aria-live="polite">{status}</span>
        {stop > 0 && !riding && (
          <button className="pill open" onClick={() => { play("open"); setPanel(true); }}>Open {stops[stop].label} ↗</button>
        )}
      </div>

      <header>
        <button className="chip row brand" onClick={choose}><b>Q31</b><span>Last Bus Home</span></button>
        <div className="row">
          <a className="pill" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          <button className="chip" onClick={choose}>Stops ☰</button>
        </div>
      </header>
      <footer>
        <div className="row">
          <MusicChip music={music} open={musicOpen} onToggle={() => { play("open"); setMusicSeen(true); setMusicOpen((o) => !o); }} />
          <button className="chip snd" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"}>
            {sound ? "🔊" : "🔈"}
          </button>
        </div>
        <button className="pill onward" onClick={() => go(last ? 0 : stop + 1)}>
          {last ? "Ride home ↻" : `Next · ${stops[stop + 1].label} →`}
        </button>
      </footer>
      <MusicPanel music={music} open={musicOpen} onClose={() => setMusicOpen(false)} hidden={riding} seen={musicSeen} embedRef={embedRef} />
      {riding && <button className="pill skip" onClick={skip}>Skip ride →</button>}

      <StopPicker open={picker} onClose={() => setPicker(false)} current={stop} onPick={go} />
      <StopPanel
        open={panel && !riding && !card}
        onClose={() => { setPanel(false); play("close"); }}
        stop={stop}
        onOpenCard={(k, el) => setCard({ k, origin: originOf(el) })}
        onAllStops={() => { setPanel(false); setPicker(true); }}
        onRide={(to) => { setPanel(false); go(to); }}
      />
      <CardModal
        open={card !== null && !riding && stop !== 3}
        onClose={() => { setCard(null); play("close"); }}
        stop={stop}
        index={card?.k ?? 0}
        origin={card?.origin ?? null}
        onGo={(k) => setCard((c) => c && { ...c, k })}
      />
      <AboutModal
        open={card !== null && !riding && stop === 3}
        onClose={() => { setCard(null); play("close"); }}
        index={card?.k ?? 0}
        origin={card?.origin ?? null}
        onGo={(k) => setCard((c) => c && { ...c, k })}
        photo={photo}
        onPhoto={(g, i) => setPhoto((p) => (g === 0 ? [i, p[1]] : [p[0], i]))}
      />
      <ArcadeRoom
        open={arcade !== false && !riding && stop === 2}
        origin={arcade || null}
        onClose={() => { setArcade(false); play("close"); }}
        onCard={(k, el) => setCard({ k, origin: originOf(el) })}
      />
      <HelloDialog
        open={hello !== false}
        onClose={() => setHello(false)}
        origin={hello || null}
        onAbout={() => { setHello(false); go(3); }}
      />
    </div>
  );
}
