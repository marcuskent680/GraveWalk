/** Live equipment: 65 items, 5 slots, 5 rarities, F→S permanent tiers. */
export type EquipmentSlotId = "weapon" | "armour" | "boots" | "gloves" | "amulet"
export type RarityName = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary"
export type UpgradeTierLetter = "F" | "E" | "D" | "C" | "B" | "A" | "S"

export interface Rarity {
  tierIndex: number
  name: RarityName
  color: string
}

export interface UpgradeTier {
  tier: UpgradeTierLetter
  rankIndex: number
  goldCostToReach: number
  bonusesBySlot: Record<EquipmentSlotId, Record<string, number>>
}

export interface EquipmentItem {
  id: number
  name: string
  rarityIndex: number
  rarity: RarityName
  mods: Record<string, number>
  source: string
}

export interface EquipmentSlot {
  id: EquipmentSlotId
  name: string
  medal: string
  items: EquipmentItem[]
}

export interface GearCrate {
  id: number
  name: string
  costDiamonds: number
  rarities: { rarity: string; oddsPercent: number }[]
  style: string
}

export const equipmentNote = "Equipment rarity (Common to Legendary) is separate from permanent letter upgrade tiers (F to S)."

export const rarities: Rarity[] = [
  {
    "tierIndex": 0,
    "name": "Common",
    "color": "#9CA3AF"
  },
  {
    "tierIndex": 1,
    "name": "Uncommon",
    "color": "#48E890"
  },
  {
    "tierIndex": 2,
    "name": "Rare",
    "color": "#32D9FF"
  },
  {
    "tierIndex": 3,
    "name": "Epic",
    "color": "#A769FF"
  },
  {
    "tierIndex": 4,
    "name": "Legendary",
    "color": "#FFBE32"
  }
]

export const upgradeTiers: UpgradeTier[] = [
  {
    "tier": "F",
    "rankIndex": 0,
    "goldCostToReach": 0,
    "bonusesBySlot": {
      "weapon": {},
      "armour": {},
      "boots": {},
      "gloves": {},
      "amulet": {}
    }
  },
  {
    "tier": "E",
    "rankIndex": 1,
    "goldCostToReach": 60,
    "bonusesBySlot": {
      "weapon": {
        "damage": 6
      },
      "armour": {
        "hp": 10
      },
      "boots": {
        "speed": 2
      },
      "gloves": {
        "rate": 4
      },
      "amulet": {
        "gold": 4,
        "magnet": 5
      }
    }
  },
  {
    "tier": "D",
    "rankIndex": 2,
    "goldCostToReach": 140,
    "bonusesBySlot": {
      "weapon": {
        "damage": 12
      },
      "armour": {
        "hp": 20
      },
      "boots": {
        "speed": 4
      },
      "gloves": {
        "rate": 8
      },
      "amulet": {
        "gold": 8,
        "magnet": 10
      }
    }
  },
  {
    "tier": "C",
    "rankIndex": 3,
    "goldCostToReach": 280,
    "bonusesBySlot": {
      "weapon": {
        "damage": 18
      },
      "armour": {
        "hp": 30
      },
      "boots": {
        "speed": 6
      },
      "gloves": {
        "rate": 12
      },
      "amulet": {
        "gold": 12,
        "magnet": 15
      }
    }
  },
  {
    "tier": "B",
    "rankIndex": 4,
    "goldCostToReach": 480,
    "bonusesBySlot": {
      "weapon": {
        "damage": 24
      },
      "armour": {
        "hp": 40
      },
      "boots": {
        "speed": 8
      },
      "gloves": {
        "rate": 16
      },
      "amulet": {
        "gold": 16,
        "magnet": 20
      }
    }
  },
  {
    "tier": "A",
    "rankIndex": 5,
    "goldCostToReach": 800,
    "bonusesBySlot": {
      "weapon": {
        "damage": 30
      },
      "armour": {
        "hp": 50
      },
      "boots": {
        "speed": 10
      },
      "gloves": {
        "rate": 20
      },
      "amulet": {
        "gold": 20,
        "magnet": 25
      }
    }
  },
  {
    "tier": "S",
    "rankIndex": 6,
    "goldCostToReach": 1250,
    "bonusesBySlot": {
      "weapon": {
        "damage": 36,
        "crit": 9
      },
      "armour": {
        "hp": 60,
        "block": 6
      },
      "boots": {
        "speed": 12,
        "hp": 25
      },
      "gloves": {
        "rate": 24,
        "damage": 9
      },
      "amulet": {
        "gold": 24,
        "magnet": 30,
        "heal": 2
      }
    }
  }
]

export const equipmentSlots: EquipmentSlot[] = [
  {
    "id": "weapon",
    "name": "Weapon",
    "medal": "WPN",
    "items": [
      {
        "id": 0,
        "name": "Scout rifle",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {},
        "source": "Starter / Available"
      },
      {
        "id": 1,
        "name": "Swift carbine",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "rate": 15,
          "damage": -10
        },
        "source": "Starter / Available"
      },
      {
        "id": 2,
        "name": "Briar rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 10,
          "crit": 3
        },
        "source": "Chapter 1 (Pine Break)"
      },
      {
        "id": 3,
        "name": "Frost repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 20,
          "crit": 6
        },
        "source": "Chapter 2 (Deadwood)"
      },
      {
        "id": 4,
        "name": "Nightwatch",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 26,
          "crit": 10,
          "rate": -6
        },
        "source": "Chapter 4 (Whiteout)"
      },
      {
        "id": 5,
        "name": "Sunbreaker",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 32,
          "rate": 12,
          "crit": 10
        },
        "source": "Chapter 6 (Sun Grave)"
      },
      {
        "id": 6,
        "name": "Tide burst",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 25,
          "damage": -4,
          "crit": 4
        },
        "source": "Gear Crate (Field crate)"
      },
      {
        "id": 7,
        "name": "Eclipse cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 46,
          "crit": 18,
          "rate": -12
        },
        "source": "Gear Crate (Elite crate)"
      },
      {
        "id": 8,
        "name": "Rook musket",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "damage": 18,
          "rate": -16
        },
        "source": "Starter / Available"
      },
      {
        "id": 9,
        "name": "Kestrel SMG",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 25,
          "speed": 4,
          "damage": -8
        },
        "source": "Chapter 1 (Pine Break)"
      },
      {
        "id": 10,
        "name": "Cinder gun",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 21,
          "heal": 1
        },
        "source": "Chapter 8 (Vinefall)"
      },
      {
        "id": 11,
        "name": "Rift repeater",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 21,
          "rate": 15
        },
        "source": "Chapter 20 (Briar Hall)"
      },
      {
        "id": 12,
        "name": "Astral lance",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 38,
          "crit": 14,
          "magnet": 15
        },
        "source": "Chapter 50 (Green Chapel)"
      }
    ]
  },
  {
    "id": "armour",
    "name": "Armour",
    "medal": "ARM",
    "items": [
      {
        "id": 0,
        "name": "Field vest",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {},
        "source": "Starter / Available"
      },
      {
        "id": 1,
        "name": "Runner jacket",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "speed": 5,
          "hp": -6
        },
        "source": "Starter / Available"
      },
      {
        "id": 2,
        "name": "Bark jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 16,
          "block": 2
        },
        "source": "Chapter 1 (Pine Break)"
      },
      {
        "id": 3,
        "name": "Glacier mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 30,
          "block": 4
        },
        "source": "Chapter 3 (Frozen Mile)"
      },
      {
        "id": 4,
        "name": "Warden plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 42,
          "block": 8,
          "speed": -3
        },
        "source": "Chapter 4 (Whiteout)"
      },
      {
        "id": 5,
        "name": "Phoenix guard",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 55,
          "block": 9,
          "heal": 2
        },
        "source": "Chapter 6 (Sun Grave)"
      },
      {
        "id": 6,
        "name": "Tide mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 20,
          "heal": 1,
          "speed": 3
        },
        "source": "Gear Crate (Field crate)"
      },
      {
        "id": 7,
        "name": "Eclipse plate",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 74,
          "block": 10,
          "rate": 7,
          "speed": -4
        },
        "source": "Gear Crate (Elite crate)"
      },
      {
        "id": 8,
        "name": "Rook coat",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "hp": 20,
          "speed": -5
        },
        "source": "Starter / Available"
      },
      {
        "id": 9,
        "name": "Kestrel vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 12,
          "rate": 6,
          "speed": 5
        },
        "source": "Chapter 2 (Deadwood)"
      },
      {
        "id": 10,
        "name": "Cinder shell",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 28,
          "heal": 2
        },
        "source": "Chapter 9 (Icebridge)"
      },
      {
        "id": 11,
        "name": "Rift cloak",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 36,
          "crit": 7,
          "block": 4
        },
        "source": "Chapter 25 (Cold Creek)"
      },
      {
        "id": 12,
        "name": "Astral mail",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 58,
          "block": 10,
          "damage": 8
        },
        "source": "Chapter 60 (Frost Crown)"
      }
    ]
  },
  {
    "id": "boots",
    "name": "Boots",
    "medal": "BOT",
    "items": [
      {
        "id": 0,
        "name": "Trail boots",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {},
        "source": "Starter / Available"
      },
      {
        "id": 1,
        "name": "Iron treads",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "hp": 10,
          "speed": -3
        },
        "source": "Starter / Available"
      },
      {
        "id": 2,
        "name": "Moss runners",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 6,
          "hp": 4
        },
        "source": "Chapter 1 (Pine Break)"
      },
      {
        "id": 3,
        "name": "Blizzard boots",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 8,
          "block": 3
        },
        "source": "Chapter 3 (Frozen Mile)"
      },
      {
        "id": 4,
        "name": "Mirage boots",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 12,
          "rate": 6
        },
        "source": "Chapter 5 (Dust Road)"
      },
      {
        "id": 5,
        "name": "Solar striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 15,
          "crit": 6,
          "hp": 14
        },
        "source": "Chapter 6 (Sun Grave)"
      },
      {
        "id": 6,
        "name": "Tide skates",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 10,
          "crit": 3
        },
        "source": "Gear Crate (Field crate)"
      },
      {
        "id": 7,
        "name": "Eclipse greaves",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 11,
          "block": 6,
          "rate": 10
        },
        "source": "Gear Crate (Elite crate)"
      },
      {
        "id": 8,
        "name": "Rook boots",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "speed": 7,
          "hp": -7
        },
        "source": "Starter / Available"
      },
      {
        "id": 9,
        "name": "Kestrel kicks",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 11,
          "rate": 3
        },
        "source": "Chapter 3 (Frozen Mile)"
      },
      {
        "id": 10,
        "name": "Cinder soles",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 6,
          "heal": 1,
          "hp": 8
        },
        "source": "Chapter 11 (Ivy Steps)"
      },
      {
        "id": 11,
        "name": "Rift steps",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 12,
          "crit": 9
        },
        "source": "Chapter 30 (Thaw Ridge)"
      },
      {
        "id": 12,
        "name": "Astral stride",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 16,
          "block": 6,
          "magnet": 15
        },
        "source": "Chapter 70 (Scarlet Gate)"
      }
    ]
  },
  {
    "id": "gloves",
    "name": "Gloves",
    "medal": "GLV",
    "items": [
      {
        "id": 0,
        "name": "Ranger gloves",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {},
        "source": "Starter / Available"
      },
      {
        "id": 1,
        "name": "Quick wraps",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "rate": 9,
          "damage": -5
        },
        "source": "Starter / Available"
      },
      {
        "id": 2,
        "name": "Thorn grips",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 9,
          "crit": 2
        },
        "source": "Chapter 1 (Pine Break)"
      },
      {
        "id": 3,
        "name": "Hunter grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "crit": 9,
          "damage": 6
        },
        "source": "Chapter 2 (Deadwood)"
      },
      {
        "id": 4,
        "name": "Storm gauntlets",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 19,
          "crit": 6
        },
        "source": "Chapter 4 (Whiteout)"
      },
      {
        "id": 5,
        "name": "Ember claws",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 24,
          "crit": 9,
          "damage": 8
        },
        "source": "Chapter 6 (Sun Grave)"
      },
      {
        "id": 6,
        "name": "Tide wraps",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 14,
          "crit": 3
        },
        "source": "Gear Crate (Field crate)"
      },
      {
        "id": 7,
        "name": "Eclipse grips",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 18,
          "crit": 14,
          "rate": 10
        },
        "source": "Gear Crate (Elite crate)"
      },
      {
        "id": 8,
        "name": "Rook mitts",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "damage": 6,
          "rate": -4
        },
        "source": "Starter / Available"
      },
      {
        "id": 9,
        "name": "Kestrel wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 12,
          "speed": 3
        },
        "source": "Chapter 5 (Dust Road)"
      },
      {
        "id": 10,
        "name": "Cinder grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 11,
          "heal": 1
        },
        "source": "Chapter 13 (Fern Hollow)"
      },
      {
        "id": 11,
        "name": "Rift claws",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 12,
          "rate": 15
        },
        "source": "Chapter 35 (Shade Camp)"
      },
      {
        "id": 12,
        "name": "Astral fists",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 20,
          "damage": 14,
          "crit": 7
        },
        "source": "Chapter 85 (Burnt Sands)"
      }
    ]
  },
  {
    "id": "amulet",
    "name": "Amulet",
    "medal": "AMU",
    "items": [
      {
        "id": 0,
        "name": "Sky pendant",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {},
        "source": "Starter / Available"
      },
      {
        "id": 1,
        "name": "Trader coin",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "gold": 12,
          "magnet": -10
        },
        "source": "Starter / Available"
      },
      {
        "id": 2,
        "name": "Pine talisman",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 8,
          "magnet": 15
        },
        "source": "Chapter 2 (Deadwood)"
      },
      {
        "id": 3,
        "name": "Iceheart",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 24,
          "magnet": 24
        },
        "source": "Chapter 3 (Frozen Mile)"
      },
      {
        "id": 4,
        "name": "Dune compass",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 26,
          "magnet": 34
        },
        "source": "Chapter 5 (Dust Road)"
      },
      {
        "id": 5,
        "name": "Dawn medallion",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 32,
          "magnet": 40,
          "damage": 12
        },
        "source": "Chapter 5 (Dust Road)"
      },
      {
        "id": 6,
        "name": "Tide pearl",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 16,
          "heal": 1
        },
        "source": "Gear Crate (Field crate)"
      },
      {
        "id": 7,
        "name": "Eclipse seal",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 25,
          "crit": 12,
          "heal": 2
        },
        "source": "Gear Crate (Elite crate)"
      },
      {
        "id": 8,
        "name": "Rook charm",
        "rarityIndex": 0,
        "rarity": "Common",
        "mods": {
          "hp": 12,
          "gold": -4
        },
        "source": "Starter / Available"
      },
      {
        "id": 9,
        "name": "Kestrel pin",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 5,
          "magnet": 16
        },
        "source": "Chapter 7 (Ash Grove)"
      },
      {
        "id": 10,
        "name": "Cinder heart",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 15,
          "heal": 2
        },
        "source": "Chapter 16 (Dry River)"
      },
      {
        "id": 11,
        "name": "Rift stone",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 10,
          "magnet": 30,
          "gold": 14
        },
        "source": "Chapter 40 (Amber Keep)"
      },
      {
        "id": 12,
        "name": "Astral eye",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 14,
          "block": 5,
          "gold": 27
        },
        "source": "Chapter 100 (Last Light)"
      }
    ]
  }
]

export const gearCrates: GearCrate[] = [
  {
    "id": 0,
    "name": "Field crate",
    "costDiamonds": 80,
    "rarities": [
      {
        "rarity": "Uncommon",
        "oddsPercent": 70
      },
      {
        "rarity": "Rare",
        "oddsPercent": 30
      }
    ],
    "style": "field"
  },
  {
    "id": 1,
    "name": "Elite crate",
    "costDiamonds": 240,
    "rarities": [
      {
        "rarity": "Epic",
        "oddsPercent": 75
      },
      {
        "rarity": "Legendary",
        "oddsPercent": 25
      }
    ],
    "style": "elite"
  }
]

export const currentEquipmentCount = 65
export const upcomingEquipmentTarget = 315
