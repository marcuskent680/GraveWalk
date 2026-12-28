# Zomblitz

Shared source for the **Zomblitz** game and its official website, organised so Grok Bot and ChatGPT/Codex can work on the same codebase.

Zomblitz is a cartoon-style top-down zombie survival roguelite: 100 campaign chapters, 8 mini-bosses, 16 final bosses, 30 abilities, 60 evolutions, 36 mastery trees, 330 equipment items, and permanent gear progression.

## Live links

- **Playable game:** [https://zomblitz.maroonbrass257.chatgpt.site](https://zomblitz.maroonbrass257.chatgpt.site)
- **Official website:** [https://www.zomblitz.com](https://www.zomblitz.com)

## Repository layout

```
game/
  index.html              Playable HTML5 game with embedded sprites and effects
  audio/                  Original lobby, forest, ice, desert and boss music
  data/game-data.json     Structured extract of live game data
                          (chapters, bosses, abilities, evolutions,
                          mastery trees, equipment, regions)

website/                  Official site (React + TypeScript + Vite + Tailwind CSS + Framer Motion)
  src/data/               Editable game copy and encyclopaedia data
  public/                 Artwork, portraits, screenshots, favicons
```

Serve `game/` as a static directory with `audio/` next to `index.html`. Use `game/data/game-data.json` as the structured reference for chapters, bosses, abilities, evolutions, mastery, equipment, and regions.

Music starts on the first interaction. Set music and effects levels in Settings or during a pause. These levels stay on the device. The master mute preference travels with a save. Run `node game/tests/progression.cjs`, `node game/tests/audio.cjs` and `node game/tests/combat.cjs` to check progression, the shop, daily rewards, combat cues, audio settings and save migration.

## Daily missions and gear

Three missions rotate at local midnight. Progress carries between chapters and trials on the same device. Claim 10, 20 and 30 diamonds in Missions before the reset. Daily supplies and permanent milestones are separate.

| Crate | Single | Ten | Rarity odds |
| --- | ---: | ---: | --- |
| Field | 160 | 1,280 | 70% Uncommon, 30% Rare |
| Elite | 480 | 3,840 | 55% Rare, 40% Epic, 5% Legendary |
| Ultra | 800 | 6,400 | 70% Epic, 25% Legendary, 5% Ultra |

Prices are in diamonds. After the rarity roll, an owned piece has half the weight of an unowned piece. Ownership updates after every draw. In Gear, choose Combine gear to spend a matching spare for one permanent tier without gold, or spend gold at the forge. The maximum tier is S through Epic, SS for Legendary and SSS for Ultra. Bloodmoon, Hellforge and Redshift are exclusive to the Ultra crate.

All progression is available through play. Mobile pack prices are previews and payments are off.

## Saved progress

Open Settings in Zomblitz and choose **Save transfer** to export or import a backup. Review the level, chapter and currency balances before importing. The previous save stays available until the next import or reset.

## Website quick start

```bash
cd website
npm install
npm run dev
```

Production build:

```bash
cd website
npm run build
```

`npm run build` type-checks with TypeScript, then writes the static site to `website/dist/`. Preview that build with `npm run preview`.

## Editing website game content

Site copy and encyclopaedia entries live under `website/src/data/`. Change these files without touching layout components:

| File | What to edit |
| --- | --- |
| `website/src/data/news.ts` | Patch notes, roadmap, and community copy — start here |
| `website/src/data/gameMeta.ts` | Title, live play URL, and headline counts |
| `website/src/data/abilities.ts` | Assault and support abilities, plus evolutions |
| `website/src/data/mastery.ts` | Mastery trees, branches, and nodes |
| `website/src/data/world.ts` | Regions, campaign routes, and bosses |
| `website/src/data/equipment.ts` | Gear slots, rarities, and item entries |

Keep British spelling (`Armour`, `Encyclopaedia`, `Optimised`). Ground news and stats in the live build; do not invent dates, player counts, review scores, or community figures.

More website-specific notes are in [`website/README.md`](website/README.md).
