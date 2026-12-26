/**
 * GRAVEWALK news, patch notes, and roadmap.
 *
 * Marcus: edit the arrays below. Keep copy grounded in real live features.
 * Leave dates, player counts, review scores, and community stats blank unless the studio publishes them.
 *
 * status:
 *   "live"     — already in the playable build
 *   "upcoming" — announced, not yet playable
 */
export type NewsStatus = "live" | "upcoming"

export interface NewsEntry {
  id: string
  title: string
  status: NewsStatus
  tag: string
  summary: string
  bullets: string[]
}

export interface RoadmapItem {
  id: string
  title: string
  status: NewsStatus
  detail: string
}

/** Latest updates & patch notes — current live build only. */
export const latestUpdates: NewsEntry[] = [
  {
    id: "live-campaign",
    title: "Campaign expedition is live",
    status: "live",
    tag: "Campaign",
    summary:
      "Walk 100 chapters across 10 named routes. Each round lasts 8 minutes, then opens an enclosed final boss arena.",
    bullets: [
      "Routes: First Light, Briar Vale, The Long Frost, Saffron Reach, Whisper Wood, Shattered Sky, The Red March, Lost Kingdom, Starless Wilds, Final Passage.",
      "Playable environments: Evergreen Forests (38 chapters), Frozen Wilderness (31), Desert Wastelands (31).",
      "Each region ships 12 named zones, from Open Clearing to Wrecked Car.",
    ],
  },
  {
    id: "live-arsenal",
    title: "Arsenal: 30 abilities and 60 evolutions",
    status: "live",
    tag: "Arsenal",
    summary:
      "Seventeen assault abilities and thirteen support abilities level from Lv. 1 to Lv. 5. Pair a maxed ability with its partner to unlock one of two evolution paths.",
    bullets: [
      "Every ability lists its real Lv. 1 → Lv. 5 upgrade steps.",
      "Each base ability has two evolution recipes, for 60 evolutions in total.",
      "Example: Guardian Knives Lv. 5 + Armour Plate becomes Blade Storm.",
    ],
  },
  {
    id: "live-mastery",
    title: "Mastery: 36 trees, 108 branches, 288 nodes",
    status: "live",
    tag: "Mastery",
    summary:
      "Survivor, Assault, and Support mastery trees spend points on permanent run bonuses. Capstones ask for any two completed branches.",
    bullets: [
      "Six Survivor trees cover Vitality, Marksmanship, Haste, Swiftness, Magnetism, and Greed.",
      "Seventeen Assault trees and thirteen Support trees match the live ability roster.",
      "Node costs follow the live step table: 30, 80, 80, 80, 180, 180, 180, then 360.",
    ],
  },
  {
    id: "live-bosses",
    title: "Sixteen final bosses close the arenas",
    status: "live",
    tag: "Bosses",
    summary:
      "Each final boss brings a motif, two named attacks, and a combat tactic. Spotlight portraits: Briarjaw, Frostmaw, Hexcap, and Ashwing.",
    bullets: [
      "Briarjaw: Thorn volley and Spore pools.",
      "Frostmaw: Ice lanes and Sun ray.",
      "Hexcap: Tracking wisps and Falling stars.",
      "Ashwing: Falling stars and Burst seeds.",
    ],
  },
  {
    id: "live-gear",
    title: "Equipment armoury: 315 items across five slots",
    status: "live",
    tag: "Equipment",
    summary:
      "Weapons, Armour, Boots, Gloves, and Amulets now number 63 pieces per slot. Rarity still runs Common through Legendary, and permanent letter tiers F → S stay separate from rarity.",
    bullets: [
      "Field crate costs 160 diamonds (Uncommon 70% / Rare 30%). Odds adjust when a rarity runs out.",
      "Elite crate costs 480 diamonds and starts at Uncommon 55% / Rare 40% / Legendary 5%, with odds adjusting as rarities sell out.",
      "Clear all ten chapters in a route, including its final boss, to earn that route's Epic gear. Legendary gear drops from Elite crates.",
      "Forge fees to reach each tier: E 60, D 140, C 280, B 480, A 800, S 1,250 gold.",
    ],
  },
  {
    id: "live-side",
    title: "Companions, trials, and daily patrols",
    status: "live",
    tag: "Side content",
    summary:
      "Three companions, three survival trials, super-upgrade zones, patrol gold, and boss-hunter missions sit alongside the campaign.",
    bullets: [
      "Companions: Wisp, Ember, and Moss.",
      "Trials: Night Watch (90s), Cold Feet (2 minutes), High Noon (3 minutes, half healing).",
      "Super-upgrade zones: Frenzy, Aura, Shield, Rush, and Nuke.",
    ],
  },
]

/** Development roadmap — live now versus upcoming. */
export const roadmap: RoadmapItem[] = [
  {
    id: "road-chapters",
    title: "100 campaign chapters across 10 routes",
    status: "live",
    detail: "The full numbered campaign is playable now.",
  },
  {
    id: "road-regions",
    title: "Three playable environments",
    status: "live",
    detail: "Evergreen Forests, Frozen Wilderness, and Desert Wastelands.",
  },
  {
    id: "road-combat",
    title: "30 abilities, 60 evolutions, 16 final bosses",
    status: "live",
    detail: "The current combat roster, including both evolution branches per ability.",
  },
  {
    id: "road-mastery",
    title: "36 mastery trees and 288 nodes",
    status: "live",
    detail: "Survivor, Assault, and Support trees with real costs and prerequisites.",
  },
  {
    id: "road-gear-now",
    title: "315 equipment items and two gear crates",
    status: "live",
    detail: "Sixty-three items per slot, five rarities, route Epic unlocks, and permanent F → S forge tiers.",
  },
  {
    id: "road-iap",
    title: "Mobile currency purchases",
    status: "upcoming",
    detail: "Preview Mode / Upcoming. The live build shows preview prices only. Payments are off, and this website does not sell currency or collect payment details.",
  },
  {
    id: "road-beginner",
    title: "Beginner packs",
    status: "upcoming",
    detail: "Preview Mode / Upcoming. The Beginner pack is listed as a price preview in the live build. It is not on sale, and no payment is taken.",
  },
  {
    id: "road-story",
    title: "Expanded story progression",
    status: "upcoming",
    detail: "Further story chapters beyond the current 100-chapter campaign.",
  },
  {
    id: "road-worlds",
    title: "Additional environments and enemies",
    status: "upcoming",
    detail:
      "Concept regions: Overgrown Ruins, Volcanic Wastes, and Haunted Kingdom, plus new enemy types.",
  },
]

export const upcomingFeatures = [
  "Mobile currency purchases — Preview Mode / Upcoming",
  "Beginner packs — Preview Mode / Upcoming",
  "Expanded story progression",
  "Additional environments (Overgrown Ruins, Volcanic Wastes, Haunted Kingdom) and enemies",
] as const

export const companions = [
  {
    id: "wisp",
    name: "Wisp",
    desc: "A forest spirit. Fires a small bolt every 2 seconds.",
    color: "#a9e9da",
    need: 1,
  },
  {
    id: "ember",
    name: "Ember",
    desc: "A fire spirit. Stronger bolts every 1.6 seconds.",
    color: "#ffc17a",
    need: 2,
  },
  {
    id: "moss",
    name: "Moss",
    desc: "A woodland guardian. Restores 1 HP each second.",
    color: "#b7df85",
    need: 3,
  },
] as const

export const survivalTrials = [
  {
    name: "Night Watch",
    desc: "More walkers, shorter waves. Survive for 90 seconds.",
    duration: 90,
    reward: 6,
  },
  {
    name: "Cold Feet",
    desc: "Fast runners on the ice. Hold out for 2 minutes.",
    duration: 120,
    reward: 10,
  },
  {
    name: "High Noon",
    desc: "Stand your ground against brutes for 3 minutes. Half healing.",
    duration: 180,
    reward: 15,
  },
] as const
