"use client";

import { Dialog, type Origin } from "./Dialog";
import { Gallery } from "./Gallery";
import { bio, categories, cooking, coursework, facts, hiking, trailLog } from "@/content/about";
import { sceneArt } from "@/content/scenes";
import { profile, stops, tracks, type Entry } from "@/content/stops";

const spotify = (song: string, artist: string) =>
  `https://open.spotify.com/search/${encodeURIComponent(`${artist} ${song}`)}`;

const Close = ({ onClose }: { onClose: () => void }) => (
  <button className="x" onClick={onClose} aria-label="Close">✕</button>
);

/** "Where to?": every destination with its stop number, place, thumbnail and colour. */
export function StopPicker({
  open, onClose, current, onPick,
}: { open: boolean; onClose: () => void; current: number; onPick: (i: number) => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Choose a stop" className="dlg pad">
      <div className="bar">
        <small>Q31 · Queens local</small>
        <Close onClose={onClose} />
      </div>
      <h2>Where to?</h2>
      <ul className="list">
        {stops.map((s, i) => (
          <li key={s.id}>
            <button className="item dest" style={{ "--t": sceneArt[i].tone } as React.CSSProperties} onClick={() => onPick(i)} aria-current={i === current ? "location" : undefined}>
              <span className="thumb" style={{ backgroundImage: `url(${sceneArt[i].src})`, filter: sceneArt[i].filter }}><b>0{i + 1}</b></span>
              <span>{s.label}<em>{s.place}</em></span>
              <span aria-hidden="true">{i === current ? "Here" : "→"}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

/** "Open Section": the list of everything in a destination. */
export function StopPanel({
  open, onClose, stop, onOpenCard, onAllStops, onRide,
}: {
  open: boolean; onClose: () => void; stop: number;
  onOpenCard: (k: number, el: Element) => void; onAllStops: () => void; onRide: (to: number) => void;
}) {
  const s = stops[stop];
  const items: { title: string; sub: string }[] =
    stop === 3 ? categories.map((c) => ({ title: c.title, sub: c.sub })) : s.entries.map((e) => ({ title: e.title, sub: e.subtitle }));
  return (
    <Dialog open={open} onClose={onClose} label={s.label} className="dlg pad">
      <div className="bar">
        <small>Q31 · Now at {s.place}</small>
        <Close onClose={onClose} />
      </div>
      <h2>{s.label}</h2>
      {stop === 3 && <p className="bio">{bio}</p>}
      <ul className="list">
        {stop === 4 ? (
          <>
            <li><a className="item" href={`mailto:${profile.email}`}><span>Email me<em>{profile.email}</em></span><span aria-hidden="true">↗</span></a></li>
            <li><a className="item" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn<em>Rakibul Alam</em></span><span aria-hidden="true">↗</span></a></li>
            <li><a className="item" href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub<em>Rakibula31</em></span><span aria-hidden="true">↗</span></a></li>
            <li><a className="item" href={profile.resume} target="_blank" rel="noopener noreferrer"><span>Résumé<em>View PDF</em></span><span aria-hidden="true">↗</span></a></li>
            <li><button className="item" onClick={() => onRide(0)}><span>Ride again<em>Back to Hillside Ave</em></span><span aria-hidden="true">↻</span></button></li>
          </>
        ) : (
          items.map((e, k) => (
            <li key={e.title}>
              <button className="item" onClick={(ev) => onOpenCard(k, ev.currentTarget)}>
                <span>{e.title}<em>{e.sub}</em></span>
                <span aria-hidden="true">↗</span>
              </button>
            </li>
          ))
        )}
      </ul>
      <button className="pill bottom" onClick={onAllStops}>← All stops</button>
    </Dialog>
  );
}

/** One Experience or Projects entry. */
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
      <small className="meta">{e.meta}</small>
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

/** About Me categories: coursework list, hiking gallery, cooking gallery. */
export function AboutModal({
  open, onClose, index, origin, onGo, photo, onPhoto,
}: {
  open: boolean; onClose: () => void; index: number; origin: Origin; onGo: (k: number) => void;
  /** Selected photo per gallery (hiking, cooking), kept by the parent so it survives card changes. */
  photo: [number, number]; onPhoto: (gallery: 0 | 1, i: number) => void;
}) {
  const n = categories.length;
  const k = ((index % n) + n) % n;
  const c = categories[k];
  return (
    <Dialog open={open} onClose={onClose} label={c.title} className="dlg card wide" origin={origin}>
      <div className="bar">
        <small>About Me / 0{k + 1} of 0{n}</small>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <h2>{c.title}</h2>
      {k === 0 && coursework.map((g) => (
        <section key={g.heading}>
          <h3>{g.heading}</h3>
          <ul className="courses">
            {g.courses.map((x) => (
              <li key={x.title}><b>{x.code ? `${x.code} · ` : ""}{x.title}</b>{x.note ? <span>{x.note}</span> : null}</li>
            ))}
          </ul>
        </section>
      ))}
      {k === 1 && (
        <>
          <Gallery key="hiking" photos={hiking} index={photo[0]} onIndex={(i) => onPhoto(0, i)} label="Hiking photos" />
          <details className="triplog">
            <summary>My trail log</summary>
            <ul>
              {trailLog.map((t) => (
                <li key={t.place}><b>{t.place}</b>{t.region ? <span>{t.region}</span> : null}</li>
              ))}
            </ul>
          </details>
        </>
      )}
      {k === 2 && <Gallery key="cooking" photos={cooking} index={photo[1]} onIndex={(i) => onPhoto(1, i)} label="Cooking photos" />}
      <div className="bar bottom">
        <button onClick={() => onGo(k - 1)}>← {categories[(k + n - 1) % n].title}</button>
        <button onClick={() => onGo(k + 1)}>{categories[(k + 1) % n].title} →</button>
      </div>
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

/** Opened by clicking the character. */
export function HelloDialog({ open, onClose, origin, onAbout }: { open: boolean; onClose: () => void; origin: Origin; onAbout: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Hello" className="dlg card" origin={origin}>
      <div className="bar">
        <small>Hi there</small>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <h2>Hi, I’m Rakibul</h2>
      <p>{bio}</p>
      <dl className="facts">
        {facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="row links">
        <button className="pill" onClick={onAbout}>More about me →</button>
        <a className="pill" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
      </div>
    </Dialog>
  );
}
