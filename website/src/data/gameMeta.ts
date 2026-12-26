/** Live Gravewalk metadata hydrated from the extracted game build. */
export const PLAY_URL = "https://gravewalk-expedition.maroonbrass257.chatgpt.site" as const

export const gameMeta = {
  "title": "GRAVEWALK",
  "liveUrl": "https://gravewalk-expedition.maroonbrass257.chatgpt.site",
  "extractedAt": "2026-12-26T12:39:22.330Z",
  "roundDurationSeconds": 480,
  "roundDurationLabel": "8 minutes + enclosed final boss arena",
  "counts": {
    "campaignRoutes": 10,
    "campaignChapters": 100,
    "finalBosses": 16,
    "assaultAbilities": 17,
    "supportAbilities": 13,
    "totalAbilities": 30,
    "evolutions": 60,
    "masteryTrees": 36,
    "masteryBranches": 108,
    "masteryNodes": 288,
    "equipmentSlots": 5,
    "currentEquipmentItems": 65,
    "upcomingEquipmentTarget": 315,
    "companions": 3,
    "survivalTrials": 3
  },
  "visualStyle": {
    "fontFamily": "Nunito (embedded OFL, chunky rounded cartoon typography)",
    "themeColor": "#162c47",
    "brandPalette": {
      "midnightNavy": "#101D32",
      "deepBlue": "#193454",
      "electricCyan": "#32D9FF",
      "emeraldGreen": "#48E890",
      "legendaryGold": "#FFBE32",
      "apocalypseOrange": "#FF713D",
      "epicPurple": "#A769FF"
    },
    "inGameMasteryThemes": {
      "survivor": {
        "light": "#86f6da",
        "deep": "#134f63",
        "rim": "#2a9cbd",
        "topsky": "#0e2546"
      },
      "assault": {
        "light": "#ffc960",
        "deep": "#793645",
        "rim": "#eb7543",
        "topsky": "#362045"
      },
      "support": {
        "light": "#94dfff",
        "deep": "#344480",
        "rim": "#8e85ef",
        "topsky": "#1c2147"
      }
    },
    "artStyle": "Soft, chunky, high-end 2026 cartoon apocalypse (Clash Royale meets zombie survival roguelite) with thick stylised outlines, glowing cyan XP crystals, layered lighting, and glossy 3D UI."
  }
} as const

export const liveHighlights = [
  { label: "Chapters", value: 100, suffix: "" },
  { label: "Bosses", value: 16, suffix: "" },
  { label: "Abilities", value: 30, suffix: "" },
  { label: "Evolutions", value: 60, suffix: "" },
  { label: "Mastery Trees", value: 36, suffix: "" },
  { label: "Mastery Nodes", value: 288, suffix: "" },
] as const
