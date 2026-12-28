/**
 * ZOMBLITZ news, patch notes, and roadmap.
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
    id: "live-gear",
    title: "Three red sets join the armoury",
    status: "live",
    tag: "Equipment",
    summary: "Bloodmoon, Hellforge and Redshift bring the collection to 330 pieces. Each set covers all five slots and drops only from the Ultra crate.",
    bullets: [
      "Spend 800 diamonds for a 70% chance of Epic, 25% Legendary or 5% Ultra.",
      "Field crates cost 160 diamonds and drop 70% Uncommon or 30% Rare. Elite crates cost 480 diamonds and drop 55% Rare, 40% Epic or 5% Legendary.",
      "Get ten for the price of eight on any crate. Each owned piece has half the weight of a new piece of the same rarity.",
      "Combine a matching spare to move up one tier for free. Common through Epic reach S, Legendary reaches SS and Ultra reaches SSS.",
    ],
  },
  {
    id: "live-daily",
    title: "Three daily missions, 60 diamonds",
    status: "live",
    tag: "Field notes",
    summary: "Make progress across chapters and trials. Claim 10, 20 and 30 diamonds in Missions before local midnight.",
    bullets: [
      "Daily objectives rotate between zombie kills, survival time, XP crystals, level-ups and power-ups. Your permanent milestones stay put.",
      "A short tip under the timer explains each pickup. Frenzy more than doubles your gun’s fire rate. Aura damages nearby zombies.",
      "Listen for the Rail Lance sweep and Drone double pulse. Weapons and upgrades are clearer during busy fights.",
      "See more gold and diamond prices plus the Outpost and Stronghold bundles in Mobile packs. Payments are off and all progression is available through play.",
    ],
  },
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
    id: "live-side",
    title: "Companions, trials and the camp stash",
    status: "live",
    tag: "Side content",
    summary:
      "Three companions, three survival trials, super-upgrade zones, gold from your camp stash, and boss-hunter missions sit alongside the campaign.",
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
    title: "330 pieces, six rarities and three gear crates",
    status: "live",
    detail: "Collect 66 pieces per slot and combine duplicates. Legendary gear reaches SS and Ultra reaches SSS.",
  },
  {
    id: "road-daily",
    title: "Daily missions and combat feedback",
    status: "live",
    detail: "Earn up to 60 diamonds per day, read pickup tips under the timer and hear clearer weapon cues.",
  },
  {
    id: "road-iap",
    title: "Mobile currency purchases",
    status: "upcoming",
    detail: "Preview Mode / Upcoming. The live build shows preview prices only. Payments are off, and this website does not sell currency or collect payment details.",
  },
  {
    id: "road-beginner",
    title: "Beginner, Outpost and Stronghold packs",
    status: "upcoming",
    detail: "All three mixed bundles are available to preview. Payments are off.",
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
  "Mixed bundles — Preview Mode / Upcoming",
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
