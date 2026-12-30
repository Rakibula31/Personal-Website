"use client";

import { useEffect, useRef } from "react";
import type { Origin } from "./Dialog";
import { ArcadeInterior } from "./scenes/Arcade";

/** Full-screen arcade interior, opened from the storefront. Esc or the button returns to the street. */
export function ArcadeRoom({ open, origin, onClose, onCard }: {
  open: boolean; origin: Origin; onClose: () => void; onCard: (k: number, el: Element) => void;
}) {
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    back.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="arcade-room" role="region" aria-label="Inside the arcade" style={{ "--x": `${origin?.x ?? 0}px`, "--y": `${origin?.y ?? 0}px` } as React.CSSProperties}>
      <ArcadeInterior onCard={onCard} />
      <button ref={back} className="chip arcade-back" onClick={onClose}>← Back to the street</button>
      <p className="arcade-hint">Pick a machine to read about a project</p>
    </div>
  );
}
