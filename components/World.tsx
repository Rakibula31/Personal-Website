"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bus, Shelter, Tablet } from "./Sprites";
import { Kid } from "./Kid";
import { originOf, type Origin } from "./Dialog";
import { AboutDialog, CardModal, ContactLinks, MusicQueue, StopPanel, StopPicker } from "./Panels";
import { Sky } from "./scenes/Sky";
import { Traffic } from "./scenes/Traffic";
import { scenes } from "./scenes";
import type { Hotspot } from "./scenes/common";
import { useRide } from "@/hooks/useRide";
import { useKid } from "@/hooks/useKid";
import { useParallax } from "@/hooks/useParallax";
import { prefersReducedMotion } from "@/hooks/useSchedule";
import { play, sfx } from "@/lib/sfx";
import { profile, stops } from "@/content/stops";

export function World() {
  const [stop, setStop] = useState(0); // where the kid actually is
  const [scene, setScene] = useState(0); // which environment is on screen
  const [dest, setDest] = useState(0);
  const [riding, setRiding] = useState(false);
  const [picker, setPicker] = useState(false);
  const [panel, setPanel] = useState(false);
  const [card, setCard] = useState<{ k: number; origin: Origin } | null>(null);
  const [music, setMusic] = useState<Origin | false>(false);
  const [about, setAbout] = useState<Origin | false>(false);
  const [sound, setSound] = useState(false);
  const [pan, setPan] = useState(1); // portrait only: 0 left, 1 centre, 2 right

  const stage = useRef<HTMLDivElement>(null);
  const bus = useRef<HTMLDivElement>(null);
  const kid = useRef<HTMLButtonElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const stopRef = useRef(0);
  const refs = useMemo(() => ({ bus, kid, street: bg, fade }), []);

  useParallax(stage);
  const { sitting, act, wave, stand } = useKid(kid, riding);

  const { ride, land } = useRide(refs, {
    onStart: () => setRiding(true),
    onScene: (i) => setScene(i),
    onLand: (i) => {
      setRiding(false);
      setStop(i);
      stopRef.current = i;
      setScene(i);
      history.replaceState(null, "", i ? `#${stops[i].id}` : location.pathname);
      setPan(1);
      play("chime");
    },
  });

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from storage and the URL */
    setSound(sfx.restore());
    const i = stops.findIndex((s) => s.id === location.hash.slice(1));
    if (i > 0) {
      target.current = i;
      stopRef.current = i;
      setStop(i);
      setScene(i);
      setDest(i);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Back/forward or a pasted hash changes the stop instantly.
  useEffect(() => {
    const onHash = () => {
      const i = Math.max(0, stops.findIndex((s) => s.id === location.hash.slice(1)));
      if (i === stopRef.current) return;
      target.current = i;
      stopRef.current = i;
      setStop(i);
      setScene(i);
      setDest(i);
      setPanel(false);
      setCard(null);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const skip = useCallback(() => {
    setScene(target.current);
    land(target.current);
  }, [land]);

  useEffect(() => {
    if (!riding) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [riding, skip]);

  const choose = () => { if (!riding) { play("open"); setPicker(true); } };
  const go = (i: number) => {
    setPicker(false);
    setPanel(false);
    setCard(null);
    target.current = i;
    setDest(i);
    play("tap");
    stand();
    ride(stopRef.current, i);
  };

  const onHotspot = useCallback((h: Hotspot, el: Element) => {
    if (target.current !== stopRef.current) return; // a ride is in progress
    if (h.kind === "card") {
      setPanel(false);
      setCard({ k: h.k, origin: originOf(el) });
    } else {
      setPanel(true);
    }
    play("open");
  }, []);

  const clickKid = (e: React.MouseEvent<HTMLButtonElement>) => {
    const origin = originOf(e.currentTarget);
    play("hello");
    if (prefersReducedMotion()) return setAbout(origin);
    wave();
    setTimeout(() => setAbout(origin), 850);
  };

  const touchX = useRef<number | null>(null);
  const nudge = (d: number) => { setPan((p) => Math.max(0, Math.min(2, p + d))); play("tap"); };

  const toggleSound = () => { const on = !sound; setSound(on); sfx.set(on); };

  const def = scenes[scene];
  const Back = def.Back;
  const Front = def.Front;
  const place = stops[scene];
  const status = riding
    ? `Next stop • ${stops[dest].label}`
    : stop ? `Now at ${stops[stop].place} · Q31` : profile.tagline;

  return (
    <div
      className={`world${riding ? " riding" : ""}`}
      style={{ "--pfx": [0.06, 0.45, 0.92][pan] } as React.CSSProperties}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null || picker || panel || card) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 60) nudge(dx < 0 ? 1 : -1);
      }}
    >
      <div ref={stage} className="stage">
        <div ref={bg} className="bgwrap">
          {!def.coverSky && (
            <div className="layer l-sky" key={`sky-${scene}`}><Sky glow={def.glow} /></div>
          )}
          <div className="layer l-back" key={`back-${scene}`}><Back onHotspot={onHotspot} /></div>
          {def.coverSky && <div className="layer l-sky" key="sky-cover"><Sky cover /></div>}
          <div className="layer l-mid"><Traffic where="mid" enabled={!riding} /></div>
        </div>

        <div className="layer l-sprites">
          <div className="sprite shelter"><Shelter dest={place.sign} mode={riding ? "arriving" : "idle"} /></div>
          <button
            ref={kid}
            className={`sprite kid${sitting ? " pose-sit" : ""}${act ? ` act-${act}` : ""}`}
            onClick={clickKid}
            aria-label="Open About Me"
          >
            <span className="kid-tag">About me</span>
            <Kid />
          </button>
          <button className="sprite tablet" onClick={choose} disabled={riding} aria-label="Open the stop menu">
            <span className="hint">Tap for stops ↓</span>
            <Tablet />
          </button>
          <div ref={bus} className="sprite bus"><Bus /></div>
        </div>

        <div className="layer l-front">
          {Front && <Front />}
          <Traffic where="front" enabled={!riding} />
        </div>
      </div>
      <div ref={fade} className="fade" />
      <button className="chip pan pan-l" onClick={() => nudge(-1)} disabled={pan === 0} aria-label="Look left">◀</button>
      <button className="chip pan pan-r" onClick={() => nudge(1)} disabled={pan === 2} aria-label="Look right">▶</button>

      <div className="intro">
        <p key={`t-${stop}`} className={stop ? "title fades" : "title"} aria-hidden="true">{stop ? stops[stop].place : profile.name}</p>
        <span aria-live="polite">{status}</span>
      </div>
      {!riding && (
        <p className="welcome" key={`w-${stop}`}>{stops[stop].welcome}</p>
      )}

      <header>
        <button className="chip row brand" onClick={choose}><b>Q31</b><span>Last Bus Home</span></button>
        <div className="row">
          <a className="pill" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          <button className="chip" onClick={choose}>Stops ☰</button>
        </div>
      </header>
      <footer>
        <div className="row">
          <button className="chip row music" onClick={(e) => { play("open"); setMusic(originOf(e.currentTarget)); }}>
            <span className="disc" />
            <span><small>On repeat</small>Music queue ↑</span>
          </button>
          <button className="chip snd" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"}>
            {sound ? "🔊" : "🔈"}<span className="hide-narrow">Sound {sound ? "on" : "off"}</span>
          </button>
          {stop > 0 && !riding && (
            <button className="pill browse" onClick={() => { play("open"); setPanel(true); }}>
              Open {stops[stop].label} ↗
            </button>
          )}
        </div>
        <div className="row"><ContactLinks /></div>
      </footer>
      {riding && <button className="pill skip" onClick={skip}>Skip ride →</button>}

      <StopPicker open={picker} onClose={() => setPicker(false)} current={stop} onPick={go} />
      <StopPanel
        open={panel && !riding && !card}
        onClose={() => { setPanel(false); play("close"); }}
        stop={stop}
        onOpenCard={(k, _o, el) => setCard({ k, origin: originOf(el) })}
        onAllStops={() => { setPanel(false); setPicker(true); }}
      />
      <CardModal
        open={card !== null && !riding}
        onClose={() => { setCard(null); play("close"); }}
        stop={stop}
        index={card?.k ?? 0}
        origin={card?.origin ?? null}
        onGo={(k) => setCard((c) => c && { ...c, k })}
      />
      <MusicQueue open={music !== false} onClose={() => setMusic(false)} origin={music || null} />
      <AboutDialog open={about !== false} onClose={() => setAbout(false)} origin={about || null} />
    </div>
  );
}
