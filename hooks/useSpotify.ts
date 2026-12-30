"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { tracks, trackUri } from "@/content/music";

type PlaybackEvent = { data: { isPaused: boolean; isBuffering: boolean; duration: number; position: number } };
type Controller = {
  loadUri: (uri: string) => void;
  play: () => void;
  togglePlay: () => void;
  destroy: () => void;
  addListener: (name: string, cb: (e: PlaybackEvent) => void) => void;
};
type IFrameApi = {
  createController: (el: HTMLElement, opts: { uri: string; width: string; height: number }, cb: (c: Controller) => void) => void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: IFrameApi) => void;
  }
}

export type MusicStatus = "idle" | "loading" | "ready" | "error";

let apiPromise: Promise<IFrameApi> | null = null;
/** Spotify's embed script, loaded only when the visitor first asks for playback. */
function loadApi() {
  if (!apiPromise) {
    apiPromise = new Promise<IFrameApi>((resolve, reject) => {
      const timeout = setTimeout(() => { apiPromise = null; reject(new Error("timeout")); }, 12000);
      window.onSpotifyIframeApiReady = (api) => { clearTimeout(timeout); resolve(api); };
      const s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1";
      s.async = true;
      s.onerror = () => { clearTimeout(timeout); apiPromise = null; reject(new Error("blocked")); };
      document.body.appendChild(s);
    });
  }
  return apiPromise;
}

/**
 * Opt-in Spotify playback. Nothing loads until play is pressed. The controller lives for the whole
 * visit (the world never unmounts), so playback carries on across stops and while the panel is closed.
 */
export function useSpotify(host: RefObject<HTMLElement | null>) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState<MusicStatus>("idle");
  const ctrl = useRef<Controller | null>(null);
  const pending = useRef<Promise<Controller> | null>(null);
  const idx = useRef(0);
  const wantPlay = useRef(false);
  const ending = useRef(false);

  const goTo = useRef<(i: number, play: boolean) => void>(() => {});

  const ensure = useCallback((): Promise<Controller> => {
    if (ctrl.current) return Promise.resolve(ctrl.current);
    if (pending.current) return pending.current;
    setStatus("loading");
    pending.current = loadApi().then(
      (api) =>
        new Promise<Controller>((resolve, reject) => {
          const parent = host.current;
          if (!parent) return reject(new Error("no host"));
          const el = document.createElement("div");
          parent.appendChild(el);
          api.createController(el, { uri: trackUri(tracks[idx.current]), width: "100%", height: 80 }, (c) => {
            ctrl.current = c;
            c.addListener("ready", () => {
              setStatus("ready");
              if (wantPlay.current) c.play();
            });
            c.addListener("playback_update", (e) => {
              const d = e.data;
              setPlaying(!d.isPaused);
              const finished = d.isPaused && d.duration > 0 && d.position >= d.duration - 400;
              if (finished && !ending.current) {
                ending.current = true;
                goTo.current(idx.current + 1, true);
              } else if (d.position < d.duration - 1500) {
                ending.current = false;
              }
            });
            resolve(c);
          });
        }),
      (err) => { pending.current = null; throw err; },
    );
    pending.current.catch(() => { setStatus("error"); });
    return pending.current;
  }, [host]);

  useEffect(() => {
    goTo.current = (i: number, play: boolean) => {
      const n = tracks.length;
      const next = ((i % n) + n) % n;
      idx.current = next;
      setIndex(next);
      wantPlay.current = play;
      ensure().then((c) => {
        if (ctrl.current === c && c) {
          c.loadUri(trackUri(tracks[next]));
          if (play) c.play();
        }
      }, () => {});
    };
  }, [ensure]);

  const select = useCallback((i: number) => goTo.current(i, true), []);
  const next = useCallback(() => goTo.current(idx.current + 1, true), []);
  const prev = useCallback(() => goTo.current(idx.current - 1, true), []);
  const toggle = useCallback(() => {
    if (ctrl.current) {
      wantPlay.current = !playing;
      ctrl.current.togglePlay();
    } else {
      goTo.current(idx.current, true);
    }
  }, [playing]);

  useEffect(() => () => { ctrl.current?.destroy(); ctrl.current = null; pending.current = null; }, []);

  return { index, playing, status, select, next, prev, toggle };
}
