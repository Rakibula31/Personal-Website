"use client";

import { useEffect, useRef, type RefObject } from "react";
import { artUrl, trackUrl, tracks } from "@/content/music";
import type { useSpotify } from "@/hooks/useSpotify";

type Music = ReturnType<typeof useSpotify>;

/** The bottom-left chip: a record that spins while music plays. */
export function MusicChip({ music, open, onToggle }: { music: Music; open: boolean; onToggle: () => void }) {
  const t = tracks[music.index];
  return (
    <button className={`chip row music${music.playing ? " playing" : ""}`} onClick={onToggle} aria-expanded={open} aria-controls="music-panel">
      <span className="disc" />
      <span>
        <small>{music.playing ? "Now playing" : "On repeat"}</small>
        {music.playing ? t.title : "Music queue ↑"}
      </span>
    </button>
  );
}

/**
 * The queue. It stays mounted (just moved out of sight when closed) so the Spotify player keeps
 * playing while it is closed and while the bus travels between stops.
 */
export function MusicPanel({ music, open, onClose, hidden, seen, embedRef }: { music: Music; open: boolean; onClose: () => void; hidden: boolean; seen: boolean; embedRef: RefObject<HTMLDivElement | null> }) {
  const t = tracks[music.index];
  const closeBtn = useRef<HTMLButtonElement>(null);
  const shown = open && !hidden;

  useEffect(() => {
    if (!shown) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shown, onClose]);

  return (
    <section id="music-panel" className={`music-panel${shown ? " open" : ""}`} aria-label="Music queue" aria-hidden={!shown} inert={!shown}>
      <div className="bar">
        <small>On repeat</small>
        <button ref={closeBtn} className="x" onClick={onClose} aria-label="Close music queue">✕</button>
      </div>

      <div className="now">
        {seen ? (
          // eslint-disable-next-line @next/next/no-img-element -- album art from Spotify's CDN
          <img src={artUrl(t, "medium")} alt={`${t.album} album art`} width={64} height={64} />
        ) : (
          <span className="art-ph" />
        )}
        <div>
          <b>{t.title}</b>
          <span>{t.artist}</span>
        </div>
        <div className="ctl">
          <button className="pill" onClick={music.prev} aria-label="Previous song">⏮</button>
          <button className="pill play" onClick={music.toggle} aria-label={music.playing ? "Pause" : "Play"}>{music.playing ? "⏸" : "▶"}</button>
          <button className="pill" onClick={music.next} aria-label="Next song">⏭</button>
        </div>
      </div>

      <ol className="queue">
        {tracks.map((tr, i) => (
          <li key={tr.id} className={i === music.index ? "on" : ""}>
            <button onClick={() => music.select(i)} aria-current={i === music.index ? "true" : undefined}>
              {seen ? (
                // eslint-disable-next-line @next/next/no-img-element -- album art from Spotify's CDN
                <img src={artUrl(tr, "small")} alt="" width={40} height={40} />
              ) : (
                <span className="art-ph" />
              )}
              <span><b>{tr.title}</b><em>{tr.artist}</em></span>
            </button>
            <a href={trackUrl(tr)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${tr.title} in Spotify`}>Spotify ↗</a>
          </li>
        ))}
      </ol>

      <div className="embed" ref={embedRef} />
      <p className="note" aria-live="polite">
        {music.status === "error"
          ? "Spotify couldn’t load here. Use the Spotify links to listen."
          : music.status === "idle"
            ? "Press play to load Spotify. Nothing plays until you do."
            : "Spotify plays a short preview unless you’re signed in to Spotify in this browser."}
      </p>
    </section>
  );
}
