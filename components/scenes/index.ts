import type { ComponentType } from "react";
import type { SceneProps } from "./common";
import { HomeBack } from "./Home";
import { DowntownBack, DowntownFront } from "./Downtown";
import { ArcadeBack, ArcadeFront } from "./Arcade";
import { CampusBack, CampusFront } from "./Campus";
import { ParkBack, ParkFront } from "./Park";

export type SceneDef = {
  Back: ComponentType<SceneProps>;
  Front?: ComponentType;
  /** Sky tint at the horizon, and whether to paint a cover panel over a raster sky. */
  glow?: string;
  coverSky?: boolean;
};

/** One entry per stop, in the same order as content/stops.ts. */
export const scenes: SceneDef[] = [
  { Back: HomeBack, coverSky: true },
  { Back: DowntownBack, Front: DowntownFront, glow: "#6fa0ff" },
  { Back: ArcadeBack, Front: ArcadeFront, glow: "#ff7ad9" },
  { Back: CampusBack, Front: CampusFront, glow: "#ffc36b" },
  { Back: ParkBack, Front: ParkFront, glow: "#7be0a8" },
];
