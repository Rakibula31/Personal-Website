"use client";

import { Dialog, type Origin } from "./Dialog";
import { about, profile, stops, tracks, type Entry } from "@/content/stops";

const spotify = (song: string, artist: string) =>
  `https://open.spotify.com/search/${encodeURIComponent(`${artist} ${song}`)}`;

export function StopPicker({
  open, onClose, current, onPick,
}: { open: boolean; onClose: () => void; current: number; onPick: (i: number) => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Choose a stop" className="dlg pad">
      <div className="bar">
        <small>Q31 · Queens local</small>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <h2>Where to?</h2>
      <ul className="list">
        {stops.map((s, i) => (
          <li key={s.id}>
            <button className="item" onClick={() => onPick(i)}>
              <b>0{i + 1}</b>
              <span>{s.label}<em>{s.blurb}</em></span>
              <span aria-hidden="true">{i === current ? "Here" : "→"}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

export function StopPanel({
  open, onClose, stop, onOpenCard, onAllStops,
}: {
  open: boolean; onClose: () => void; stop: number;
  onOpenCard: (k: number, origin: Origin, el: Element) => void; onAllStops: () => void;
}) {
  const s = stops[stop];
  return (
    <Dialog open={open} onClose={onClose} label={s.label} className="dlg pad">
      <div className="bar">
        <small>Q31 · Now at {s.label}</small>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <h2>{s.label}</h2>
      <ul className="list">
        {s.entries.map((e, k) => (
          <li key={e.title}>
            <button className="item" onClick={(ev) => onOpenCard(k, null, ev.currentTarget)}>
              <span>{e.title}<em>{e.subtitle}</em></span>
              <span aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>
      <button className="pill bottom" onClick={onAllStops}>← All stops</button>
    </Dialog>
  );
}

export function CardModal({
  open, onClose, stop, index, origin, onGo,
}: {
  open: boolean; onClose: () => void; stop: number; index: number; origin: Origin; onGo: (k: number) => void;
}) {
  const s = stops[stop];
  const n = s.entries.length;
  if (n === 0) return null;
  const e: Entry = s.entries[((index % n) + n) % n] ?? s.entries[0];
  const k = s.entries.indexOf(e);
  return (
    <Dialog open={open} onClose={onClose} label={e.title} className="dlg card" origin={origin}>
      <div className="bar">
        <small>{s.label} / 0{k + 1} of 0{n}</small>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <h2>{e.title}</h2>
      {stop === 4 ? (
        <div className="paper" aria-hidden="true">
          <div>
            <svg viewBox="0 0 80 50"><rect x="5" y="3" width="70" height="44" rx="4" /><circle cx="56" cy="16" r="6" /><path d="M6 41L29 17 46 35 55 28 74 44" /></svg>
          </div>
          {e.meta}
        </div>
      ) : (
        <small className="meta">{e.meta}</small>
      )}
      {e.sections.map((sec) => (
        <section key={sec.heading}>
          <h3>{sec.heading}</h3>
          <p>{sec.body}</p>
        </section>
      ))}
      {n > 1 && (
        <div className="bar bottom">
          <button onClick={() => onGo(k - 1)}>← Previous</button>
          <button onClick={() => onGo(k + 1)}>{s.entries[(k + 1) % n].title} →</button>
        </div>
      )}
    </Dialog>
  );
}

export function MusicQueue({ open, onClose, origin }: { open: boolean; onClose: () => void; origin: Origin }) {
  return (
    <Dialog open={open} onClose={onClose} label="Waiting music" className="dlg card" origin={origin}>
      <div className="bar">
        <small>On repeat · Sample picks</small>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <h2>Waiting music</h2>
      <p>Open a track in Spotify search.</p>
      <ul className="list">
        {tracks.map((t) => (
          <li key={t.song}>
            <a className="item" target="_blank" rel="noopener noreferrer" href={spotify(t.song, t.artist)}>
              <span>{t.song}<em>{t.artist}</em></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

export function ContactLinks() {
  return (
    <>
      <a className="pill" href={`mailto:${profile.email}`}>Contact ↗</a>
      <a className="pill hide-narrow" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a className="pill hide-narrow" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
    </>
  );
}

export function AboutDialog({ open, onClose, origin }: { open: boolean; onClose: () => void; origin: Origin }) {
  return (
    <Dialog open={open} onClose={onClose} label="About Rakibul" className="dlg card" origin={origin}>
      <div className="bar">
        <small>About me</small>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <h2>{about.heading}</h2>
      {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
      <dl className="facts">
        {about.facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="row links">
        <a className="pill" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
        <a className="pill" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a className="pill" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a className="pill" href={`mailto:${profile.email}`}>Email ↗</a>
      </div>
    </Dialog>
  );
}
