# Rakibul Alam — Last Bus Home

Personal site: a cartoon Queens street, a bus shelter, and the Q31. Tap the stop
tablet, pick a stop, and ride the bus to Experience, Projects, Courses or Activities.

Live: https://rakibula.vercel.app/

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · plain CSS. Animations are CSS
plus the Web Animations API, with no animation library.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things live

| Path | What |
|---|---|
| `content/stops.ts` | Stops, Experience and Projects entries, links |
| `content/about.ts` | About Me: bio, coursework, hiking and cooking galleries, trail log. **To add photos, drop `<name>.webp` and `<name>-thumb.webp` into `public/photos/<hiking or cooking>/` and add an entry.** |
| `content/scenes.ts` | Per-destination art: illustration, brightness baseline, sidewalk line, colours |
| `components/World.tsx` | Layered stage, journey state, hotspots, dialogs |
| `components/scenes/` | `Scenes.tsx` places each v9 illustration with ambient animation and its clickable objects; `Arcade.tsx` is the arcade interior; shared `Sky`, `Traffic`, `Pigeon`, `Hot` |
| `components/bus/` | The blue-and-gold bus, cabin and seated character |
| `components/Gallery.tsx` | The photo viewer (arrows, keys, swipe, thumbnails) |
| `components/Kid.tsx` | The character, built from separate parts (legs, arms, head, eyes) |
| `components/Sprites.tsx` | Bus shelter with the arrival board, and the tablet |
| `hooks/useKid.ts` | Personality: blinking, looking at the cursor, idle actions, sitting |
| `hooks/useRide.ts` | The cancellable bus-ride timeline (ported from the reference) |
| `hooks/useParallax.ts` | Pointer parallax (independent depth layers) |
| `lib/sfx.ts` | Synthesized sound effects, off by default |
| `app/world.css` | Layout, character poses and scene animation |
| `public/scenes/`, `public/photos/` | The five destination illustrations and the gallery photographs |
| `design/bus-reference/` | The finalized HTML reference, kept for comparison only |

Stops are deep-linkable (`/#projects`). `app/page.tsx` also renders the same
content as plain HTML for crawlers, screen readers and no-JS.

## Adding a destination

1. Add an entry to `content/stops.ts`.
2. Add its illustration to `content/scenes.ts` (set `feet` to where the sidewalk sits) and its objects to `components/scenes/Scenes.tsx`, wrapping clickable objects in `<Hot>`.
3. Register it in `components/scenes/index.ts`.
