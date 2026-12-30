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
| `content/stops.ts` | All copy: stops, entries, About Me, links. **Edit this to update the site.** |
| `components/World.tsx` | Layered stage, journey state, hotspots, dialogs |
| `components/scenes/` | One illustrated environment per stop: `Home` (animated overlays on `queens.webp`), `Downtown`, `Arcade`, `Campus`, `Park`; shared `Sky`, `Traffic`, `Pigeon` and building blocks in `common.tsx` |
| `components/Kid.tsx` | The character, built from separate parts (legs, arms, head, eyes) |
| `components/Sprites.tsx` | Bus shelter with the arrival board, tablet and bus |
| `hooks/useKid.ts` | Personality: blinking, looking at the cursor, idle actions, sitting |
| `hooks/useRide.ts` | The cancellable bus-ride timeline |
| `hooks/useParallax.ts` | Pointer parallax (independent depth layers) |
| `lib/sfx.ts` | Synthesized sound effects, off by default |
| `app/world.css` | Layout, character poses and scene animation |
| `public/queens.webp`, `public/scenes/home/` | Queens street and the tree crowns cut out of it |
| `design/bus-reference/` | Original HTML prototype, kept for reference only |

Stops are deep-linkable (`/#projects`). `app/page.tsx` also renders the same
content as plain HTML for crawlers, screen readers and no-JS.

## Adding a destination

1. Add an entry to `content/stops.ts`.
2. Draw a scene in `components/scenes/` (see `Arcade.tsx`): keep the sidewalk at y 725–770 so the shelter, kid and bus line up, and wrap clickable objects in `<Hot>`.
3. Register it in `components/scenes/index.ts`.
