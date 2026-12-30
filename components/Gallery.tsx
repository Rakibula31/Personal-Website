"use client";

import { useEffect, useRef } from "react";
import type { Photo } from "@/content/about";

/**
 * One large framed photo in its own proportions, a title and caption, arrows, a counter and
 * thumbnails. Arrow keys and horizontal swipes also move through the set. The selected index
 * lives with the parent so it survives moving between cards.
 */
export function Gallery({ photos, index, onIndex, label }: { photos: Photo[]; index: number; onIndex: (i: number) => void; label: string }) {
  const n = photos.length;
  const i = ((index % n) + n) % n;
  const p = photos[i];
  const go = (d: number) => onIndex((i + d + n) % n);
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SUMMARY")) return;
      e.preventDefault();
      goRef.current(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const touchX = useRef(0);
  const frame = Math.min(p.width / p.height, 1.5);

  return (
    <div className="gallery" role="group" aria-roledescription="gallery" aria-label={label}>
      <figure>
        <div
          className="frame"
          style={{ aspectRatio: `${p.width} / ${p.height}`, "--ar": frame } as React.CSSProperties}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and optimised; keyed so each photo fades in */}
          <img key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} decoding="async" draggable={false} />
        </div>
        <figcaption aria-live="polite">
          <b>{p.title}</b>
          {p.caption ? <span>{p.caption}</span> : null}
        </figcaption>
      </figure>
      <div className="bar nav">
        <button className="pill" onClick={() => go(-1)} aria-label="Previous photo">←</button>
        <span aria-live="polite">{i + 1} / {n}</span>
        <button className="pill" onClick={() => go(1)} aria-label="Next photo">→</button>
      </div>
      <ul className="thumbs">
        {photos.map((t, k) => (
          <li key={t.src}>
            <button className={k === i ? "on" : ""} onClick={() => onIndex(k)} aria-label={`${t.title}, photo ${k + 1} of ${n}`} aria-pressed={k === i}>
              {/* eslint-disable-next-line @next/next/no-img-element -- 160px thumbnail */}
              <img src={t.thumb} alt="" width={80} height={80} loading="lazy" decoding="async" draggable={false} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
