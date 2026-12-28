# ZOMBLITZ official website

Studio site for **ZOMBLITZ**, a cartoon-style top-down zombie survival roguelite. The playable build lives at:

https://zomblitz.maroonbrass257.chatgpt.site

All Play Free / Play Now / Fullscreen Play actions use that URL.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Lucide icons plus custom illustrated SVG icons

## Project structure

```
public/
  art/                 Key art, region paintings, boss portraits, OG image, favicon
  portraits/           Transparent cartoon zombie and survivor portraits
  screenshots/         Combat captures and an illustrated camp preview
src/
  data/                Editable game data hydrated from the live build
    gameMeta.ts
    abilities.ts
    mastery.ts
    world.ts
    equipment.ts
    news.ts            Patch notes, roadmap, community copy — edit this first
  components/          Layout, hero, gameplay, arsenal, mastery, world, equipment, updates
  context/             Mute, toasts, easter eggs
  lib/audio.ts         Optional Web Audio UI sounds (muted by default)
```

## Edit game copy and data

Marcus can change site content without touching layout code:

1. Open `src/data/news.ts` for patch notes, roadmap items, and upcoming features.
2. Open `src/data/abilities.ts`, `mastery.ts`, `world.ts`, or `equipment.ts` to adjust encyclopaedia entries.
3. Keep British spelling (`Armour`, `Encyclopaedia`, `Optimised`).
4. Do not invent dates, player counts, review scores, or community stats.

News entries use `status: "live"` or `status: "upcoming"`.

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

`npm run build` runs TypeScript first, then Vite. The static site is written to `dist/`.

## Deploy

The site is a static Vite build. Upload the contents of `dist/` to any static host.

Cloudflare Pages example:

1. Build command: `npm run build`
2. Output directory: `dist`
3. Node version: 22+

Or deploy a prebuilt archive of `dist/` directly.

Keep `third-party-notices.txt` and `fonts/OFL.txt` in the deployed folder. Before changing dependencies or replacing artwork, follow the [asset and release checklist](../ASSET-SOURCES.md).

The gallery opens with an illustrated preview built from the camp art, map and icons. The UK trailer uses separate in-engine takes of combat and the Moon Reaper, with slow motion identified on screen. The voice and music are generated. Keep the demo and audio disclosures visible in every cut.

## Features

- Cinematic loading splash, sticky nav, XP scroll progress (`LVL 1 → LVL 6`)
- Hero with key art, parallax, Play Free, Share, and Fullscreen Play
- Core-loop stepper and phone mockup gallery
- Arsenal encyclopaedia with search and ability details
- Mastery build simulator (demo points only)
- World map, region effects, and 16-boss showcase
- Equipment and crate odds, rarity-specific forge preview up to SSS, and mobile pack previews
- News, roadmap, and a local suggestion board
- Optional UI sounds, reduced-motion support, keyboard access

Easter eggs: click a glowing XP crystal five times for Horde Mode, or enter the Konami code for a survivor quote.
