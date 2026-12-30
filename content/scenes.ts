/**
 * Per-destination art direction, taken from the v9 reference: which illustration,
 * its brightness/saturation baseline, where the sidewalk sits, and the accent colours.
 * Index order matches content/stops.ts.
 */
export type SceneArt = {
  src: string;
  /** CSS filter baseline from v9. */
  filter: string;
  /** Where characters stand, as a fraction of the 1672×941 illustration's height. */
  feet: number;
  /** Fill used where the stage extends past the illustration (matches its road/sky). */
  fill: string;
  /** Sky colour at the top of the illustration (shown above the stage in portrait). */
  sky: string;
  /** Accent colour (buttons, tablet, shelter roof) and its darker shade. */
  tone: string;
  deep: string;
  hour: string;
  night: boolean;
};

export const sceneArt: SceneArt[] = [
  { src: "/scenes/s0.webp", sky: "#fdd673", filter: "brightness(.85) saturate(.75)", feet: 0.888, fill: "#36373b", tone: "#e8b774", deep: "#995c43", hour: "Sunrise", night: false },
  { src: "/scenes/s1.webp", sky: "#00daf7", filter: "brightness(.81) saturate(.59)", feet: 0.834, fill: "#253546", tone: "#8cc9ae", deep: "#397b73", hour: "Midday", night: false },
  { src: "/scenes/s2.webp", sky: "#ae0481", filter: "brightness(.85) saturate(.65)", feet: 0.834, fill: "#390943", tone: "#dfa1bc", deep: "#874d70", hour: "Dusk", night: true },
  { src: "/scenes/s3.webp", sky: "#c12433", filter: "brightness(.84) saturate(.72)", feet: 0.88, fill: "#132c31", tone: "#e79775", deep: "#954938", hour: "Sunset", night: false },
  { src: "/scenes/s4.webp", sky: "#001038", filter: "brightness(.94) saturate(.76)", feet: 0.834, fill: "#051937", tone: "#94bad8", deep: "#405982", hour: "Midnight", night: true },
];

/** Sprites share this baseline (fraction of stage height from the top). */
export const GROUND = 0.81;
