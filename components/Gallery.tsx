"use client";

import { useState } from "react";
import type { Photo } from "@/content/about";

/** A photo viewer driven by content/about.ts. Entries without a src show a labelled placeholder. */
export function Gallery({ photos, captions = true, folder }: { photos: Photo[]; captions?: boolean; folder: string }) {
  const [i, setI] = useState(0);
  const n = photos.length;
  const p = photos[i];
  const go = (d: number) => setI((x) => (x + d + n) % n);
  return (
    <div className="gallery">
      <figure>
        {p.src ? (
          // eslint-disable-next-line @next/next/no-img-element -- user-supplied gallery photo
          <img src={p.src} alt={p.alt ?? p.title} />
        ) : (
          <div className="ph" role="img" aria-label={`${p.title}: photo not added yet`}>
            <svg viewBox="0 0 80 50" aria-hidden="true"><rect x="5" y="3" width="70" height="44" rx="4" /><circle cx="56" cy="16" r="6" /><path d="M6 41L29 17 46 35 55 28 74 44" /></svg>
            <span>Photo coming soon</span>
            <small>Add a file to public/photos/{folder}/</small>
          </div>
        )}
        {captions && <figcaption><b>{p.title}</b>{p.place ? <span>{p.place}</span> : null}</figcaption>}
      </figure>
      {n > 1 && (
        <>
          <div className="bar nav">
            <button className="pill" onClick={() => go(-1)} aria-label="Previous photo">←</button>
            <span>{i + 1} / {n}</span>
            <button className="pill" onClick={() => go(1)} aria-label="Next photo">→</button>
          </div>
          <ul className="thumbs">
            {photos.map((t, k) => (
              <li key={t.title}>
                <button className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={t.title} aria-current={k === i}>{t.title}</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
