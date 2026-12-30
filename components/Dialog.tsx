"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type Origin = { x: number; y: number } | null;

/** Offset from viewport centre to the middle of an element, for the zoom-out animation. */
export function originOf(el: Element | null): Origin {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return {
    x: r.x + r.width / 2 - window.innerWidth / 2,
    y: r.y + r.height / 2 - window.innerHeight / 2,
  };
}

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  origin?: Origin;
  children: ReactNode;
};

/** Thin wrapper over the native <dialog>: focus trap, Esc and backdrop-click close. */
export function Dialog({ open, onClose, label, className, origin, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.style.setProperty("--x", `${origin?.x ?? 0}px`);
      d.style.setProperty("--y", `${origin?.y ?? 0}px`);
      d.showModal();
      d.scrollTop = 0;
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, origin]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        const d = ref.current;
        if (!d || e.target !== d) return;
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
      }}
    >
      {open && children}
    </dialog>
  );
}
