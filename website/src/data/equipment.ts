export type EquipmentSlotId = "weapon" | "armour" | "boots" | "gloves" | "amulet"
export type RarityName = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Ultra"
export type UpgradeTierLetter = "F" | "E" | "D" | "C" | "B" | "A" | "S" | "SS" | "SSS"

export interface Rarity {
  maxTier: UpgradeTierLetter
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
  tenCostDiamonds: number
  rarities: { rarity: string; oddsPercent: number }[]
  style: string
  oddsNote: string
}

export interface MobilePack {
  sku: string
  name: string
  pence: number
  gold: number
  gems: number
  previewPriceGbp: string
  previewOnly: true
}


export const equipmentNote = "Rarity sets the upgrade limit. Common through Epic reach S, Legendary reaches SS and Ultra reaches SSS."
export const epicUnlockNote = "Clear all ten chapters in a route to earn its Epic gear. Legendary gear comes from Elite or Ultra crates. The three red sets drop only from Ultra crates."
export const crateOddsNote = "After the rarity roll, each owned item has half the weight of a new item of that rarity. The odds update after every draw, even in a ten-pack."

export const rarities: Rarity[] = [
  {
    "tierIndex": 0,
    "name": "Common",
    "color": "#9CA3AF",
    "maxTier": "S"
  },
  {
    "tierIndex": 1,
    "name": "Uncommon",
    "color": "#48E890",
    "maxTier": "S"
  },
  {
    "tierIndex": 2,
    "name": "Rare",
    "color": "#32D9FF",
    "maxTier": "S"
  },
  {
    "tierIndex": 3,
    "name": "Epic",
    "color": "#A769FF",
    "maxTier": "S"
  },
  {
    "tierIndex": 4,
    "name": "Legendary",
    "color": "#FFBE32",
    "maxTier": "SS"
  },
  {
    "tierIndex": 5,
    "name": "Ultra",
    "color": "#FF394E",
    "maxTier": "SSS"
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
  },
  {
    "tier": "SS",
    "rankIndex": 7,
    "goldCostToReach": 2100,
    "bonusesBySlot": {
      "weapon": {
        "damage": 42,
        "crit": 9
      },
      "armour": {
        "hp": 70,
        "block": 6
      },
      "boots": {
        "speed": 14,
        "hp": 25
      },
      "gloves": {
        "rate": 28,
        "damage": 9
      },
      "amulet": {
        "gold": 28,
        "magnet": 35,
        "heal": 2
      }
    }
  },
  {
    "tier": "SSS",
    "rankIndex": 8,
    "goldCostToReach": 3400,
    "bonusesBySlot": {
      "weapon": {
        "damage": 48,
        "crit": 9
      },
      "armour": {
        "hp": 80,
        "block": 6
      },
      "boots": {
        "speed": 16,
        "hp": 25
      },
      "gloves": {
        "rate": 32,
        "damage": 9
      },
      "amulet": {
        "gold": 32,
        "magnet": 40,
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
        "source": "Chapter 1 (Pine Break) · 0:45"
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
        "source": "Chapter 2 (Deadwood) · 5:00"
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
        "source": "Complete First Light (chapters 1–10), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Field or Elite crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Chapter 1 (Pine Break) · 3:00"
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
        "source": "Chapter 8 (Vinefall) · 5:00"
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
        "source": "Complete Shattered Sky (chapters 51–60), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
      },
      {
        "id": 13,
        "name": "Bramble carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 12,
          "rate": -6,
          "gold": 2
        },
        "source": "Chapter 1 (Pine Break) · 2:00"
      },
      {
        "id": 14,
        "name": "Cedar rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 12,
          "damage": -5,
          "gold": 2
        },
        "source": "Chapter 6 (Sun Grave) · 2:00"
      },
      {
        "id": 15,
        "name": "Thicket repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "crit": 10,
          "damage": 9,
          "gold": 2
        },
        "source": "Chapter 2 (Deadwood) · 5:00"
      },
      {
        "id": 16,
        "name": "Oakheart blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 14,
          "damage": 14,
          "gold": 2
        },
        "source": "Complete First Light (chapters 1–10), or open an Elite or Ultra crate"
      },
      {
        "id": 17,
        "name": "Greenwarden cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 24,
          "crit": 9,
          "speed": 3,
          "gold": 2
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 18,
        "name": "Flurry carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 6,
          "damage": 6,
          "hp": 6
        },
        "source": "Chapter 11 (Ivy Steps) · 2:00"
      },
      {
        "id": 19,
        "name": "Rime rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 12,
          "crit": 6,
          "speed": 3,
          "hp": 6
        },
        "source": "Chapter 16 (Dry River) · 2:00"
      },
      {
        "id": 20,
        "name": "Whitecap repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 20,
          "rate": -6,
          "hp": 6
        },
        "source": "Chapter 12 (Rustwood) · 5:00"
      },
      {
        "id": 21,
        "name": "Avalanche blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 28,
          "damage": -5,
          "hp": 6
        },
        "source": "Complete Briar Vale (chapters 11–20), or open an Elite or Ultra crate"
      },
      {
        "id": 22,
        "name": "Everfrost cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "crit": 18,
          "damage": 17,
          "hp": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 23,
        "name": "Canyon carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 12,
          "damage": -5,
          "magnet": 4
        },
        "source": "Chapter 21 (Frost Hollow) · 2:00"
      },
      {
        "id": 24,
        "name": "Quartz rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 6,
          "damage": 5,
          "magnet": 4
        },
        "source": "Chapter 26 (Snowdrift) · 2:00"
      },
      {
        "id": 25,
        "name": "Mirage repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 10,
          "damage": 10,
          "magnet": 4
        },
        "source": "Chapter 22 (Still Lake) · 5:00"
      },
      {
        "id": 26,
        "name": "Sunspire blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 20,
          "crit": 8,
          "speed": 3,
          "magnet": 4
        },
        "source": "Complete The Long Frost (chapters 21–30), or open an Elite or Ultra crate"
      },
      {
        "id": 27,
        "name": "Sandstorm cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 36,
          "rate": -6,
          "magnet": 4
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 28,
        "name": "Tarnish carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 13,
          "crit": 6,
          "speed": 3,
          "rate": 5
        },
        "source": "Chapter 31 (Salt Track) · 2:00"
      },
      {
        "id": 29,
        "name": "Cobalt rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 14,
          "rate": -1
        },
        "source": "Chapter 36 (Dune Sea) · 2:00"
      },
      {
        "id": 30,
        "name": "Outrider repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 27,
          "damage": -5
        },
        "source": "Chapter 32 (High Noon) · 5:00"
      },
      {
        "id": 31,
        "name": "Ironclad blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 15,
          "damage": 14,
          "rate": 5
        },
        "source": "Complete Saffron Reach (chapters 31–40), or open an Elite or Ultra crate"
      },
      {
        "id": 32,
        "name": "Colossus cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 24,
          "damage": 19
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 33,
        "name": "Wisp carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 7,
          "damage": 12
        },
        "source": "Chapter 41 (Rustle Run) · 2:00"
      },
      {
        "id": 34,
        "name": "Fang rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 7,
          "damage": 13
        },
        "source": "Chapter 46 (Fog Fen) · 2:00"
      },
      {
        "id": 35,
        "name": "Revenant repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 23,
          "crit": 7,
          "speed": 3
        },
        "source": "Chapter 42 (Oak Stand) · 5:00"
      },
      {
        "id": 36,
        "name": "Hollow blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 36,
          "rate": -6
        },
        "source": "Complete Whisper Wood (chapters 41–50), or open an Elite or Ultra crate"
      },
      {
        "id": 37,
        "name": "Phantom cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 38,
          "damage": 1
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 38,
        "name": "Sleet carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 14,
          "rate": -6,
          "crit": 7
        },
        "source": "Chapter 51 (High Shelf) · 2:00"
      },
      {
        "id": 39,
        "name": "Gale rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 14,
          "damage": -5,
          "crit": 7
        },
        "source": "Chapter 56 (Crack Valley) · 2:00"
      },
      {
        "id": 40,
        "name": "Cloudbreak repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "crit": 18,
          "damage": 10
        },
        "source": "Chapter 52 (Hailstone) · 5:00"
      },
      {
        "id": 41,
        "name": "Skyfall blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 15,
          "damage": 15,
          "crit": 7
        },
        "source": "Complete Shattered Sky (chapters 51–60), or open an Elite or Ultra crate"
      },
      {
        "id": 42,
        "name": "Tempest cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 25,
          "crit": 16,
          "speed": 3
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 43,
        "name": "Copper carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 8,
          "damage": 8,
          "speed": 8
        },
        "source": "Chapter 61 (Scorch Road) · 2:00"
      },
      {
        "id": 44,
        "name": "Scoria rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 14,
          "crit": 6,
          "speed": 11
        },
        "source": "Chapter 66 (Fern Ruins) · 2:00"
      },
      {
        "id": 45,
        "name": "Wildfire repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 24,
          "rate": -6,
          "speed": 8
        },
        "source": "Chapter 62 (Dried Basin) · 5:00"
      },
      {
        "id": 46,
        "name": "Firebrand blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 32,
          "damage": -5,
          "speed": 8
        },
        "source": "Complete The Red March (chapters 61–70), or open an Elite or Ultra crate"
      },
      {
        "id": 47,
        "name": "Inferno cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "crit": 20,
          "damage": 19,
          "speed": 8
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 48,
        "name": "Squire carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 16,
          "damage": -5,
          "hp": 18
        },
        "source": "Chapter 71 (Old Wall) · 2:00"
      },
      {
        "id": 49,
        "name": "Vanguard rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 8,
          "damage": 7,
          "hp": 18
        },
        "source": "Chapter 76 (Silent Bell) · 2:00"
      },
      {
        "id": 50,
        "name": "Paladin repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 12,
          "damage": 12,
          "hp": 18
        },
        "source": "Chapter 72 (Broken Arch) · 5:00"
      },
      {
        "id": 51,
        "name": "Kingsguard blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 22,
          "crit": 8,
          "speed": 3,
          "hp": 18
        },
        "source": "Complete Lost Kingdom (chapters 71–80), or open an Elite or Ultra crate"
      },
      {
        "id": 52,
        "name": "Sovereign cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 40,
          "rate": -6,
          "hp": 18
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 53,
        "name": "Dusky carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 14,
          "crit": 6,
          "speed": 3,
          "gold": 10
        },
        "source": "Chapter 81 (Moonrise) · 2:00"
      },
      {
        "id": 54,
        "name": "Twilight rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 16,
          "rate": -6,
          "gold": 10
        },
        "source": "Chapter 86 (Dawn Trail) · 2:00"
      },
      {
        "id": 55,
        "name": "Nightfall repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 24,
          "damage": -5,
          "gold": 10
        },
        "source": "Chapter 82 (Star Lake) · 5:00"
      },
      {
        "id": 56,
        "name": "Starveil blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 16,
          "damage": 15,
          "gold": 10
        },
        "source": "Complete Starless Wilds (chapters 81–90), or open an Elite or Ultra crate"
      },
      {
        "id": 57,
        "name": "Moonfall cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 20,
          "damage": 20,
          "gold": 10
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 58,
        "name": "Beacon carbine",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 9,
          "damage": 8,
          "magnet": 11
        },
        "source": "Chapter 91 (Empty Road) · 2:00"
      },
      {
        "id": 59,
        "name": "Dawn rifle",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 9,
          "damage": 9,
          "magnet": 11
        },
        "source": "Chapter 96 (Final Frost) · 2:00"
      },
      {
        "id": 60,
        "name": "Horizon repeater",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 19,
          "crit": 7,
          "speed": 3,
          "magnet": 11
        },
        "source": "Chapter 92 (Last Oasis) · 5:00"
      },
      {
        "id": 61,
        "name": "Daybreak blaster",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 34,
          "rate": -6,
          "magnet": 11
        },
        "source": "Complete Final Passage (chapters 91–100), or open an Elite or Ultra crate"
      },
      {
        "id": 62,
        "name": "Last Light cannon",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 42,
          "damage": -5,
          "magnet": 11
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 63,
        "name": "Bloodmoon howitzer",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "damage": 48,
          "crit": 17
        },
        "source": "Ultra crate only"
      },
      {
        "id": 64,
        "name": "Hellforge blaster",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "damage": 39,
          "rate": 16,
          "hp": 18
        },
        "source": "Ultra crate only"
      },
      {
        "id": 65,
        "name": "Redshift carbine",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "rate": 42,
          "crit": 11,
          "damage": 16
        },
        "source": "Ultra crate only"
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
        "source": "Chapter 1 (Pine Break) · 2:00"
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
        "source": "Chapter 3 (Frozen Mile) · 2:00"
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
        "source": "Complete Briar Vale (chapters 11–20), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Field or Elite crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Chapter 2 (Deadwood) · 3:00"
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
        "source": "Chapter 9 (Icebridge) · 5:00"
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
        "source": "Complete The Red March (chapters 61–70), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
      },
      {
        "id": 13,
        "name": "Bramble vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 24,
          "speed": -3,
          "gold": 2
        },
        "source": "Chapter 2 (Deadwood) · 2:00"
      },
      {
        "id": 14,
        "name": "Cedar jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "block": 4,
          "hp": 6,
          "gold": 2
        },
        "source": "Chapter 7 (Ash Grove) · 2:00"
      },
      {
        "id": 15,
        "name": "Thicket mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 20,
          "heal": 3,
          "gold": 2
        },
        "source": "Chapter 3 (Frozen Mile) · 5:00"
      },
      {
        "id": 16,
        "name": "Oakheart plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 28,
          "block": 7,
          "gold": 2
        },
        "source": "Complete First Light (chapters 1–10), or open an Elite or Ultra crate"
      },
      {
        "id": 17,
        "name": "Greenwarden aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 18,
          "damage": 8,
          "crit": 5,
          "gold": 2
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 18,
        "name": "Flurry vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 18,
          "block": 5
        },
        "source": "Chapter 12 (Rustwood) · 2:00"
      },
      {
        "id": 19,
        "name": "Rime jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 12,
          "damage": 5,
          "crit": 2
        },
        "source": "Chapter 17 (Ash Pit) · 2:00"
      },
      {
        "id": 20,
        "name": "Whitecap mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 46,
          "speed": -3
        },
        "source": "Chapter 13 (Fern Hollow) · 5:00"
      },
      {
        "id": 21,
        "name": "Avalanche plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "block": 12,
          "hp": 20
        },
        "source": "Complete Briar Vale (chapters 11–20), or open an Elite or Ultra crate"
      },
      {
        "id": 22,
        "name": "Everfrost aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 42,
          "heal": 5
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 23,
        "name": "Canyon vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "block": 4,
          "hp": 6,
          "magnet": 4
        },
        "source": "Chapter 22 (Still Lake) · 2:00"
      },
      {
        "id": 24,
        "name": "Quartz jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 12,
          "heal": 2,
          "magnet": 4
        },
        "source": "Chapter 27 (Wolf Pass) · 2:00"
      },
      {
        "id": 25,
        "name": "Mirage mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 20,
          "block": 6,
          "magnet": 4
        },
        "source": "Chapter 23 (Ice Needles) · 5:00"
      },
      {
        "id": 26,
        "name": "Sunspire plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 14,
          "damage": 7,
          "crit": 4,
          "magnet": 4
        },
        "source": "Complete The Long Frost (chapters 21–30), or open an Elite or Ultra crate"
      },
      {
        "id": 27,
        "name": "Sandstorm aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 72,
          "speed": -3,
          "magnet": 4
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 28,
        "name": "Tarnish vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 7,
          "damage": 5,
          "crit": 2,
          "rate": 5
        },
        "source": "Chapter 32 (High Noon) · 2:00"
      },
      {
        "id": 29,
        "name": "Cobalt jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 28,
          "speed": -3,
          "rate": 5
        },
        "source": "Chapter 37 (Glass Ridge) · 2:00"
      },
      {
        "id": 30,
        "name": "Outrider mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "block": 9,
          "hp": 11,
          "rate": 5
        },
        "source": "Chapter 33 (Lost Wells) · 5:00"
      },
      {
        "id": 31,
        "name": "Ironclad plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 30,
          "heal": 4,
          "rate": 5
        },
        "source": "Complete Saffron Reach (chapters 31–40), or open an Elite or Ultra crate"
      },
      {
        "id": 32,
        "name": "Colossus aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 38,
          "block": 8,
          "rate": 5
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 33,
        "name": "Wisp vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 14,
          "heal": 2,
          "damage": 6
        },
        "source": "Chapter 42 (Oak Stand) · 2:00"
      },
      {
        "id": 34,
        "name": "Fang jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 14,
          "block": 5,
          "damage": 6
        },
        "source": "Chapter 47 (Moth Hills) · 2:00"
      },
      {
        "id": 35,
        "name": "Revenant mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 11,
          "damage": 12,
          "crit": 3
        },
        "source": "Chapter 43 (Briar Wall) · 5:00"
      },
      {
        "id": 36,
        "name": "Hollow plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 60,
          "speed": -3,
          "damage": 6
        },
        "source": "Complete Whisper Wood (chapters 41–50), or open an Elite or Ultra crate"
      },
      {
        "id": 37,
        "name": "Phantom aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "block": 17,
          "hp": 19,
          "damage": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 38,
        "name": "Sleet vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 28,
          "speed": -3,
          "crit": 7
        },
        "source": "Chapter 52 (Hailstone) · 2:00"
      },
      {
        "id": 39,
        "name": "Gale jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "block": 5,
          "hp": 7,
          "crit": 7
        },
        "source": "Chapter 57 (Sunrift) · 2:00"
      },
      {
        "id": 40,
        "name": "Cloudbreak mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 22,
          "heal": 3,
          "crit": 7
        },
        "source": "Chapter 53 (Rook Wood) · 5:00"
      },
      {
        "id": 41,
        "name": "Skyfall plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 30,
          "block": 7,
          "crit": 7
        },
        "source": "Complete Shattered Sky (chapters 51–60), or open an Elite or Ultra crate"
      },
      {
        "id": 42,
        "name": "Tempest aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 19,
          "damage": 8,
          "crit": 12
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 43,
        "name": "Copper vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 16,
          "block": 5,
          "speed": 8
        },
        "source": "Chapter 62 (Dried Basin) · 2:00"
      },
      {
        "id": 44,
        "name": "Scoria jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 8,
          "damage": 5,
          "crit": 2,
          "speed": 8
        },
        "source": "Chapter 67 (Dust Devil) · 2:00"
      },
      {
        "id": 45,
        "name": "Wildfire mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 48,
          "speed": 5
        },
        "source": "Chapter 63 (Ember Trail) · 5:00"
      },
      {
        "id": 46,
        "name": "Firebrand plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "block": 14,
          "hp": 16,
          "speed": 8
        },
        "source": "Complete The Red March (chapters 61–70), or open an Elite or Ultra crate"
      },
      {
        "id": 47,
        "name": "Inferno aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 40,
          "heal": 5,
          "speed": 8
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 48,
        "name": "Squire vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "block": 6,
          "hp": 26
        },
        "source": "Chapter 72 (Broken Arch) · 2:00"
      },
      {
        "id": 49,
        "name": "Vanguard jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 34,
          "heal": 2
        },
        "source": "Chapter 77 (Lost Garden) · 2:00"
      },
      {
        "id": 50,
        "name": "Paladin mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 42,
          "block": 6
        },
        "source": "Chapter 73 (The Rampart) · 5:00"
      },
      {
        "id": 51,
        "name": "Kingsguard plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 34,
          "damage": 7,
          "crit": 4
        },
        "source": "Complete Lost Kingdom (chapters 71–80), or open an Elite or Ultra crate"
      },
      {
        "id": 52,
        "name": "Sovereign aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 98,
          "speed": -3
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 53,
        "name": "Dusky vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 8,
          "damage": 5,
          "crit": 2,
          "gold": 10
        },
        "source": "Chapter 82 (Star Lake) · 2:00"
      },
      {
        "id": 54,
        "name": "Twilight jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 32,
          "speed": -3,
          "gold": 10
        },
        "source": "Chapter 87 (Owl Grove) · 2:00"
      },
      {
        "id": 55,
        "name": "Nightfall mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "block": 10,
          "hp": 12,
          "gold": 10
        },
        "source": "Chapter 83 (Dark Woods) · 5:00"
      },
      {
        "id": 56,
        "name": "Starveil plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 32,
          "heal": 4,
          "gold": 10
        },
        "source": "Complete Starless Wilds (chapters 81–90), or open an Elite or Ultra crate"
      },
      {
        "id": 57,
        "name": "Moonfall aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "hp": 40,
          "block": 8,
          "gold": 10
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 58,
        "name": "Beacon vest",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 18,
          "heal": 2,
          "magnet": 11
        },
        "source": "Chapter 92 (Last Oasis) · 2:00"
      },
      {
        "id": 59,
        "name": "Dawn jacket",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "hp": 18,
          "block": 5,
          "magnet": 11
        },
        "source": "Chapter 97 (The Caldera) · 2:00"
      },
      {
        "id": 60,
        "name": "Horizon mail",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "hp": 13,
          "damage": 6,
          "crit": 3,
          "magnet": 11
        },
        "source": "Chapter 93 (Deep Chill) · 5:00"
      },
      {
        "id": 61,
        "name": "Daybreak plate",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "hp": 68,
          "speed": -3,
          "magnet": 11
        },
        "source": "Complete Final Passage (chapters 91–100), or open an Elite or Ultra crate"
      },
      {
        "id": 62,
        "name": "Last Light aegis",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "block": 19,
          "hp": 21,
          "magnet": 11
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 63,
        "name": "Bloodmoon cuirass",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "hp": 86,
          "damage": 12
        },
        "source": "Ultra crate only"
      },
      {
        "id": 64,
        "name": "Hellforge plate",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "hp": 96,
          "block": 12,
          "heal": 4
        },
        "source": "Ultra crate only"
      },
      {
        "id": 65,
        "name": "Redshift jacket",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "hp": 65,
          "speed": 8,
          "rate": 12
        },
        "source": "Ultra crate only"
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
        "source": "Chapter 1 (Pine Break) · 8:00"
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
        "source": "Chapter 3 (Frozen Mile) · 5:00"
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
        "source": "Complete The Long Frost (chapters 21–30), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Field or Elite crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Chapter 3 (Frozen Mile) · 3:00"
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
        "source": "Chapter 11 (Ivy Steps) · 5:00"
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
        "source": "Complete Lost Kingdom (chapters 71–80), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
      },
      {
        "id": 13,
        "name": "Bramble shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 9,
          "hp": -5,
          "gold": 2
        },
        "source": "Chapter 3 (Frozen Mile) · 2:00"
      },
      {
        "id": 14,
        "name": "Cedar treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 3,
          "block": 3,
          "gold": 2
        },
        "source": "Chapter 8 (Vinefall) · 2:00"
      },
      {
        "id": 15,
        "name": "Thicket runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 9,
          "magnet": 13,
          "gold": 2
        },
        "source": "Chapter 4 (Whiteout) · 5:00"
      },
      {
        "id": 16,
        "name": "Oakheart greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 12,
          "rate": 7,
          "gold": 2
        },
        "source": "Complete First Light (chapters 1–10), or open an Elite or Ultra crate"
      },
      {
        "id": 17,
        "name": "Greenwarden striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 16,
          "hp": 18,
          "heal": 4,
          "gold": 2
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 18,
        "name": "Flurry shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 4,
          "rate": 5,
          "hp": 6
        },
        "source": "Chapter 13 (Fern Hollow) · 2:00"
      },
      {
        "id": 19,
        "name": "Rime treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 4,
          "hp": 12,
          "heal": 1
        },
        "source": "Chapter 18 (Red Mill) · 2:00"
      },
      {
        "id": 20,
        "name": "Whitecap runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 13,
          "hp": 1
        },
        "source": "Chapter 14 (Frozen Ford) · 5:00"
      },
      {
        "id": 21,
        "name": "Avalanche greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 11,
          "block": 5,
          "hp": 6
        },
        "source": "Complete Briar Vale (chapters 11–20), or open an Elite or Ultra crate"
      },
      {
        "id": 22,
        "name": "Everfrost striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 17,
          "magnet": 21,
          "hp": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 23,
        "name": "Canyon shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 3,
          "block": 3,
          "magnet": 4
        },
        "source": "Chapter 23 (Ice Needles) · 2:00"
      },
      {
        "id": 24,
        "name": "Quartz treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 5,
          "magnet": 13
        },
        "source": "Chapter 28 (Floe Road) · 2:00"
      },
      {
        "id": 25,
        "name": "Mirage runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 8,
          "rate": 6,
          "magnet": 4
        },
        "source": "Chapter 24 (Fir Line) · 5:00"
      },
      {
        "id": 26,
        "name": "Sunspire greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 12,
          "hp": 14,
          "heal": 3,
          "magnet": 4
        },
        "source": "Complete The Long Frost (chapters 21–30), or open an Elite or Ultra crate"
      },
      {
        "id": 27,
        "name": "Sandstorm striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 21,
          "hp": -5,
          "magnet": 4
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 28,
        "name": "Tarnish shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 5,
          "hp": 7,
          "heal": 1,
          "rate": 5
        },
        "source": "Chapter 33 (Lost Wells) · 2:00"
      },
      {
        "id": 29,
        "name": "Cobalt treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 10,
          "hp": -5,
          "rate": 5
        },
        "source": "Chapter 38 (Sun Temple) · 2:00"
      },
      {
        "id": 30,
        "name": "Outrider runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 8,
          "block": 4,
          "rate": 5
        },
        "source": "Chapter 34 (Old Outpost) · 5:00"
      },
      {
        "id": 31,
        "name": "Ironclad greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 14,
          "magnet": 18,
          "rate": 5
        },
        "source": "Complete Saffron Reach (chapters 31–40), or open an Elite or Ultra crate"
      },
      {
        "id": 32,
        "name": "Colossus striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 17,
          "rate": 13
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 33,
        "name": "Wisp shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 6,
          "magnet": 10,
          "damage": 6
        },
        "source": "Chapter 43 (Briar Wall) · 2:00"
      },
      {
        "id": 34,
        "name": "Fang treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 5,
          "rate": 5,
          "damage": 6
        },
        "source": "Chapter 48 (Dry Thorns) · 2:00"
      },
      {
        "id": 35,
        "name": "Revenant runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 9,
          "hp": 11,
          "heal": 2,
          "damage": 6
        },
        "source": "Chapter 44 (Autumn Path) · 5:00"
      },
      {
        "id": 36,
        "name": "Hollow greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 18,
          "hp": -5,
          "damage": 6
        },
        "source": "Complete Whisper Wood (chapters 41–50), or open an Elite or Ultra crate"
      },
      {
        "id": 37,
        "name": "Phantom striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 16,
          "block": 6,
          "damage": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 38,
        "name": "Sleet shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 10,
          "hp": -5,
          "crit": 7
        },
        "source": "Chapter 53 (Rook Wood) · 2:00"
      },
      {
        "id": 39,
        "name": "Gale treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 4,
          "block": 3,
          "crit": 7
        },
        "source": "Chapter 58 (Lake of Stars) · 2:00"
      },
      {
        "id": 40,
        "name": "Cloudbreak runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 10,
          "magnet": 14,
          "crit": 7
        },
        "source": "Chapter 54 (Hidden Hut) · 5:00"
      },
      {
        "id": 41,
        "name": "Skyfall greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 13,
          "rate": 7,
          "crit": 7
        },
        "source": "Complete Shattered Sky (chapters 51–60), or open an Elite or Ultra crate"
      },
      {
        "id": 42,
        "name": "Tempest striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 17,
          "hp": 19,
          "heal": 4,
          "crit": 7
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 43,
        "name": "Copper shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 14,
          "rate": 5
        },
        "source": "Chapter 63 (Ember Trail) · 2:00"
      },
      {
        "id": 44,
        "name": "Scoria treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 14,
          "hp": 8,
          "heal": 1
        },
        "source": "Chapter 68 (Copper Mine) · 2:00"
      },
      {
        "id": 45,
        "name": "Wildfire runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 23,
          "hp": -5
        },
        "source": "Chapter 64 (Wildfire) · 5:00"
      },
      {
        "id": 46,
        "name": "Firebrand greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 21,
          "block": 5
        },
        "source": "Complete The Red March (chapters 61–70), or open an Elite or Ultra crate"
      },
      {
        "id": 47,
        "name": "Inferno striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 27,
          "magnet": 23
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 48,
        "name": "Squire shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 5,
          "block": 3,
          "hp": 18
        },
        "source": "Chapter 73 (The Rampart) · 2:00"
      },
      {
        "id": 49,
        "name": "Vanguard treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 7,
          "magnet": 11,
          "hp": 18
        },
        "source": "Chapter 78 (Inner Court) · 2:00"
      },
      {
        "id": 50,
        "name": "Paladin runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 10,
          "rate": 6,
          "hp": 18
        },
        "source": "Chapter 74 (Pale Moat) · 5:00"
      },
      {
        "id": 51,
        "name": "Kingsguard greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 14,
          "hp": 34,
          "heal": 3
        },
        "source": "Complete Lost Kingdom (chapters 71–80), or open an Elite or Ultra crate"
      },
      {
        "id": 52,
        "name": "Sovereign striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 23,
          "hp": 13
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 53,
        "name": "Dusky shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 6,
          "hp": 8,
          "heal": 1,
          "gold": 10
        },
        "source": "Chapter 83 (Dark Woods) · 2:00"
      },
      {
        "id": 54,
        "name": "Twilight treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 11,
          "hp": -5,
          "gold": 10
        },
        "source": "Chapter 88 (Wild Steps) · 2:00"
      },
      {
        "id": 55,
        "name": "Nightfall runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 9,
          "block": 4,
          "gold": 10
        },
        "source": "Chapter 84 (Dusk Pass) · 5:00"
      },
      {
        "id": 56,
        "name": "Starveil greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 15,
          "magnet": 19,
          "gold": 10
        },
        "source": "Complete Starless Wilds (chapters 81–90), or open an Elite or Ultra crate"
      },
      {
        "id": 57,
        "name": "Moonfall striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 18,
          "rate": 8,
          "gold": 10
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 58,
        "name": "Beacon shoes",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 8,
          "magnet": 23
        },
        "source": "Chapter 93 (Deep Chill) · 2:00"
      },
      {
        "id": 59,
        "name": "Dawn treads",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "speed": 7,
          "rate": 5,
          "magnet": 11
        },
        "source": "Chapter 98 (No Return) · 2:00"
      },
      {
        "id": 60,
        "name": "Horizon runners",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "speed": 11,
          "hp": 13,
          "heal": 2,
          "magnet": 11
        },
        "source": "Chapter 94 (Greywood) · 5:00"
      },
      {
        "id": 61,
        "name": "Daybreak greaves",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "speed": 20,
          "hp": -5,
          "magnet": 11
        },
        "source": "Complete Final Passage (chapters 91–100), or open an Elite or Ultra crate"
      },
      {
        "id": 62,
        "name": "Last Light striders",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "speed": 18,
          "block": 6,
          "magnet": 11
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 63,
        "name": "Bloodmoon striders",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "speed": 17,
          "damage": 11
        },
        "source": "Ultra crate only"
      },
      {
        "id": 64,
        "name": "Hellforge greaves",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "speed": 13,
          "block": 7,
          "hp": 36
        },
        "source": "Ultra crate only"
      },
      {
        "id": 65,
        "name": "Redshift treads",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "speed": 23,
          "magnet": 22,
          "rate": 8
        },
        "source": "Ultra crate only"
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
        "source": "Chapter 1 (Pine Break) · 5:00"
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
        "source": "Chapter 2 (Deadwood) · 8:00"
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
        "source": "Complete Saffron Reach (chapters 31–40), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Field or Elite crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Chapter 5 (Dust Road) · 3:00"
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
        "source": "Chapter 13 (Fern Hollow) · 5:00"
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
        "source": "Complete Starless Wilds (chapters 81–90), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
      },
      {
        "id": 13,
        "name": "Bramble wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 12,
          "damage": -6,
          "gold": 2
        },
        "source": "Chapter 4 (Whiteout) · 2:00"
      },
      {
        "id": 14,
        "name": "Cedar mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 4,
          "rate": 5,
          "gold": 2
        },
        "source": "Chapter 9 (Icebridge) · 2:00"
      },
      {
        "id": 15,
        "name": "Thicket grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 10,
          "rate": 3,
          "gold": 2
        },
        "source": "Chapter 5 (Dust Road) · 5:00"
      },
      {
        "id": 16,
        "name": "Oakheart guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 14,
          "crit": 5,
          "speed": 2,
          "gold": 2
        },
        "source": "Complete First Light (chapters 1–10), or open an Elite or Ultra crate"
      },
      {
        "id": 17,
        "name": "Greenwarden gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 22,
          "heal": 4,
          "gold": 2
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 18,
        "name": "Flurry wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 6,
          "crit": 3,
          "speed": 2,
          "hp": 6
        },
        "source": "Chapter 14 (Frozen Ford) · 2:00"
      },
      {
        "id": 19,
        "name": "Rime mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 10,
          "heal": 1,
          "hp": 6
        },
        "source": "Chapter 19 (The Orchard) · 2:00"
      },
      {
        "id": 20,
        "name": "Whitecap grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 20,
          "damage": -6,
          "hp": 6
        },
        "source": "Chapter 15 (Blue Chasm) · 5:00"
      },
      {
        "id": 21,
        "name": "Avalanche guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 12,
          "rate": 7,
          "hp": 6
        },
        "source": "Complete Briar Vale (chapters 11–20), or open an Elite or Ultra crate"
      },
      {
        "id": 22,
        "name": "Everfrost gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 18,
          "rate": 5,
          "hp": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 23,
        "name": "Canyon wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 4,
          "rate": 5,
          "magnet": 4
        },
        "source": "Chapter 24 (Fir Line) · 2:00"
      },
      {
        "id": 24,
        "name": "Quartz mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 6,
          "rate": 2,
          "magnet": 4
        },
        "source": "Chapter 29 (North Reach) · 2:00"
      },
      {
        "id": 25,
        "name": "Mirage grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 10,
          "crit": 4,
          "speed": 2,
          "magnet": 4
        },
        "source": "Chapter 25 (Cold Creek) · 5:00"
      },
      {
        "id": 26,
        "name": "Sunspire guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 18,
          "heal": 3,
          "magnet": 4
        },
        "source": "Complete The Long Frost (chapters 21–30), or open an Elite or Ultra crate"
      },
      {
        "id": 27,
        "name": "Sandstorm gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 36,
          "damage": -6,
          "magnet": 4
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 28,
        "name": "Tarnish wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 16,
          "heal": 1
        },
        "source": "Chapter 34 (Old Outpost) · 2:00"
      },
      {
        "id": 29,
        "name": "Cobalt mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 19,
          "damage": -6
        },
        "source": "Chapter 39 (Tomb Road) · 2:00"
      },
      {
        "id": 30,
        "name": "Outrider grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "crit": 9,
          "rate": 11
        },
        "source": "Chapter 35 (Shade Camp) · 5:00"
      },
      {
        "id": 31,
        "name": "Ironclad guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 15,
          "rate": 9
        },
        "source": "Complete Saffron Reach (chapters 31–40), or open an Elite or Ultra crate"
      },
      {
        "id": 32,
        "name": "Colossus gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 24,
          "crit": 6,
          "speed": 2
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 33,
        "name": "Wisp wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 13,
          "rate": 2
        },
        "source": "Chapter 44 (Autumn Path) · 2:00"
      },
      {
        "id": 34,
        "name": "Fang mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 7,
          "crit": 3,
          "speed": 2,
          "damage": 6
        },
        "source": "Chapter 49 (Red Hollow) · 2:00"
      },
      {
        "id": 35,
        "name": "Revenant grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 15,
          "heal": 2,
          "damage": 6
        },
        "source": "Chapter 45 (Cold Pines) · 5:00"
      },
      {
        "id": 36,
        "name": "Hollow guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 30,
          "damage": 0
        },
        "source": "Complete Whisper Wood (chapters 41–50), or open an Elite or Ultra crate"
      },
      {
        "id": 37,
        "name": "Phantom gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "crit": 17,
          "rate": 8,
          "damage": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 38,
        "name": "Sleet wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 14,
          "damage": -6,
          "crit": 7
        },
        "source": "Chapter 54 (Hidden Hut) · 2:00"
      },
      {
        "id": 39,
        "name": "Gale mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 12,
          "rate": 5
        },
        "source": "Chapter 59 (Split Peak) · 2:00"
      },
      {
        "id": 40,
        "name": "Cloudbreak grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 11,
          "rate": 3,
          "crit": 7
        },
        "source": "Chapter 55 (Thin Ice) · 5:00"
      },
      {
        "id": 41,
        "name": "Skyfall guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 15,
          "crit": 12,
          "speed": 2
        },
        "source": "Complete Shattered Sky (chapters 51–60), or open an Elite or Ultra crate"
      },
      {
        "id": 42,
        "name": "Tempest gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 23,
          "heal": 4,
          "crit": 7
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 43,
        "name": "Copper wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 8,
          "crit": 3,
          "speed": 10
        },
        "source": "Chapter 64 (Wildfire) · 2:00"
      },
      {
        "id": 44,
        "name": "Scoria mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 12,
          "heal": 1,
          "speed": 8
        },
        "source": "Chapter 69 (Torch Pass) · 2:00"
      },
      {
        "id": 45,
        "name": "Wildfire grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 24,
          "damage": -6,
          "speed": 8
        },
        "source": "Chapter 65 (Cinder Oaks) · 5:00"
      },
      {
        "id": 46,
        "name": "Firebrand guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "crit": 14,
          "rate": 7,
          "speed": 8
        },
        "source": "Complete The Red March (chapters 61–70), or open an Elite or Ultra crate"
      },
      {
        "id": 47,
        "name": "Inferno gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 20,
          "rate": 5,
          "speed": 8
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 48,
        "name": "Squire wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "crit": 6,
          "rate": 5,
          "hp": 18
        },
        "source": "Chapter 74 (Pale Moat) · 2:00"
      },
      {
        "id": 49,
        "name": "Vanguard mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 8,
          "rate": 2,
          "hp": 18
        },
        "source": "Chapter 79 (Royal Tomb) · 2:00"
      },
      {
        "id": 50,
        "name": "Paladin grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 12,
          "crit": 4,
          "speed": 2,
          "hp": 18
        },
        "source": "Chapter 75 (King’s Well) · 5:00"
      },
      {
        "id": 51,
        "name": "Kingsguard guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 20,
          "heal": 3,
          "hp": 18
        },
        "source": "Complete Lost Kingdom (chapters 71–80), or open an Elite or Ultra crate"
      },
      {
        "id": 52,
        "name": "Sovereign gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 40,
          "damage": -6,
          "hp": 18
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 53,
        "name": "Dusky wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 12,
          "heal": 1,
          "gold": 10
        },
        "source": "Chapter 84 (Dusk Pass) · 2:00"
      },
      {
        "id": 54,
        "name": "Twilight mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 16,
          "damage": -6,
          "gold": 10
        },
        "source": "Chapter 89 (Lunar Peak) · 2:00"
      },
      {
        "id": 55,
        "name": "Nightfall grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "crit": 10,
          "rate": 6,
          "gold": 10
        },
        "source": "Chapter 85 (Burnt Sands) · 5:00"
      },
      {
        "id": 56,
        "name": "Starveil guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 16,
          "rate": 4,
          "gold": 10
        },
        "source": "Complete Starless Wilds (chapters 81–90), or open an Elite or Ultra crate"
      },
      {
        "id": 57,
        "name": "Moonfall gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "rate": 20,
          "crit": 6,
          "speed": 2,
          "gold": 10
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 58,
        "name": "Beacon wraps",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 9,
          "rate": 2,
          "magnet": 11
        },
        "source": "Chapter 94 (Greywood) · 2:00"
      },
      {
        "id": 59,
        "name": "Dawn mitts",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "rate": 9,
          "crit": 3,
          "speed": 2,
          "magnet": 11
        },
        "source": "Chapter 99 (Ghost Lake) · 2:00"
      },
      {
        "id": 60,
        "name": "Horizon grips",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "rate": 17,
          "heal": 2,
          "magnet": 11
        },
        "source": "Chapter 95 (Split Oak) · 5:00"
      },
      {
        "id": 61,
        "name": "Daybreak guards",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "rate": 34,
          "damage": -6,
          "magnet": 11
        },
        "source": "Complete Final Passage (chapters 91–100), or open an Elite or Ultra crate"
      },
      {
        "id": 62,
        "name": "Last Light gauntlets",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "crit": 19,
          "rate": 8,
          "magnet": 11
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 63,
        "name": "Bloodmoon claws",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "crit": 18,
          "rate": 22,
          "damage": 9
        },
        "source": "Ultra crate only"
      },
      {
        "id": 64,
        "name": "Hellforge guards",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "rate": 23,
          "heal": 6,
          "damage": 12
        },
        "source": "Ultra crate only"
      },
      {
        "id": 65,
        "name": "Redshift grips",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "rate": 35,
          "speed": 6,
          "crit": 10
        },
        "source": "Ultra crate only"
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
        "source": "Chapter 2 (Deadwood) · 2:00"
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
        "source": "Chapter 3 (Frozen Mile) · 8:00"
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
        "source": "Complete Whisper Wood (chapters 41–50), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Field or Elite crate"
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
        "source": "Elite or Ultra crate"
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
        "source": "Chapter 7 (Ash Grove) · 3:00"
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
        "source": "Chapter 16 (Dry River) · 5:00"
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
        "source": "Complete Final Passage (chapters 91–100), or open an Elite or Ultra crate"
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
        "source": "Elite or Ultra crate"
      },
      {
        "id": 13,
        "name": "Bramble charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 14,
          "magnet": 5
        },
        "source": "Chapter 5 (Dust Road) · 2:00"
      },
      {
        "id": 14,
        "name": "Cedar token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 8,
          "crit": 3
        },
        "source": "Chapter 1 (Pine Break) · 5:00"
      },
      {
        "id": 15,
        "name": "Thicket pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "magnet": 30,
          "heal": 2,
          "gold": 2
        },
        "source": "Chapter 6 (Sun Grave) · 5:00"
      },
      {
        "id": 16,
        "name": "Oakheart seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 16,
          "hp": 18
        },
        "source": "Complete First Light (chapters 1–10), or open an Elite or Ultra crate"
      },
      {
        "id": 17,
        "name": "Greenwarden heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 16,
          "magnet": 21,
          "gold": 2
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 18,
        "name": "Flurry charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 6,
          "hp": 16
        },
        "source": "Chapter 15 (Blue Chasm) · 2:00"
      },
      {
        "id": 19,
        "name": "Rime token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 4,
          "magnet": 9,
          "hp": 6
        },
        "source": "Chapter 11 (Ivy Steps) · 5:00"
      },
      {
        "id": 20,
        "name": "Whitecap pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 20,
          "magnet": 5,
          "hp": 6
        },
        "source": "Chapter 16 (Dry River) · 5:00"
      },
      {
        "id": 21,
        "name": "Avalanche seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 14,
          "crit": 5,
          "hp": 6
        },
        "source": "Complete Briar Vale (chapters 11–20), or open an Elite or Ultra crate"
      },
      {
        "id": 22,
        "name": "Everfrost heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "magnet": 54,
          "heal": 4,
          "hp": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 23,
        "name": "Canyon charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 6,
          "crit": 3,
          "magnet": 4
        },
        "source": "Chapter 25 (Cold Creek) · 2:00"
      },
      {
        "id": 24,
        "name": "Quartz token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "magnet": 22,
          "heal": 1
        },
        "source": "Chapter 21 (Frost Hollow) · 5:00"
      },
      {
        "id": 25,
        "name": "Mirage pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 10,
          "hp": 14,
          "magnet": 4
        },
        "source": "Chapter 26 (Snowdrift) · 5:00"
      },
      {
        "id": 26,
        "name": "Sunspire seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 12,
          "magnet": 21
        },
        "source": "Complete The Long Frost (chapters 21–30), or open an Elite or Ultra crate"
      },
      {
        "id": 27,
        "name": "Sandstorm heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 36,
          "magnet": 9
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 28,
        "name": "Tarnish charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 5,
          "magnet": 10,
          "rate": 5
        },
        "source": "Chapter 35 (Shade Camp) · 2:00"
      },
      {
        "id": 29,
        "name": "Cobalt token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 14,
          "magnet": 5,
          "rate": 5
        },
        "source": "Chapter 31 (Salt Track) · 5:00"
      },
      {
        "id": 30,
        "name": "Outrider pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 11,
          "crit": 4,
          "rate": 5
        },
        "source": "Chapter 36 (Dune Sea) · 5:00"
      },
      {
        "id": 31,
        "name": "Ironclad seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "magnet": 45,
          "heal": 3,
          "rate": 5
        },
        "source": "Complete Saffron Reach (chapters 31–40), or open an Elite or Ultra crate"
      },
      {
        "id": 32,
        "name": "Colossus heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 19,
          "hp": 23,
          "rate": 5
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 33,
        "name": "Wisp charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "magnet": 21,
          "heal": 1,
          "damage": 6
        },
        "source": "Chapter 45 (Cold Pines) · 2:00"
      },
      {
        "id": 34,
        "name": "Fang token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 7,
          "hp": 11,
          "damage": 6
        },
        "source": "Chapter 41 (Rustle Run) · 5:00"
      },
      {
        "id": 35,
        "name": "Revenant pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 15,
          "magnet": 14
        },
        "source": "Chapter 46 (Fog Fen) · 5:00"
      },
      {
        "id": 36,
        "name": "Hollow seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 30,
          "magnet": 5,
          "damage": 6
        },
        "source": "Complete Whisper Wood (chapters 41–50), or open an Elite or Ultra crate"
      },
      {
        "id": 37,
        "name": "Phantom heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 19,
          "crit": 6,
          "damage": 6
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 38,
        "name": "Sleet charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 14,
          "magnet": 5,
          "crit": 7
        },
        "source": "Chapter 55 (Thin Ice) · 2:00"
      },
      {
        "id": 39,
        "name": "Gale token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 7,
          "crit": 10
        },
        "source": "Chapter 51 (High Shelf) · 5:00"
      },
      {
        "id": 40,
        "name": "Cloudbreak pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "magnet": 33,
          "heal": 2,
          "crit": 7
        },
        "source": "Chapter 56 (Crack Valley) · 5:00"
      },
      {
        "id": 41,
        "name": "Skyfall seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 15,
          "hp": 19,
          "crit": 7
        },
        "source": "Complete Shattered Sky (chapters 51–60), or open an Elite or Ultra crate"
      },
      {
        "id": 42,
        "name": "Tempest heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "damage": 17,
          "magnet": 22,
          "crit": 7
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 43,
        "name": "Copper charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 8,
          "hp": 12,
          "speed": 8
        },
        "source": "Chapter 65 (Cinder Oaks) · 2:00"
      },
      {
        "id": 44,
        "name": "Scoria token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 6,
          "magnet": 11,
          "speed": 8
        },
        "source": "Chapter 61 (Scorch Road) · 5:00"
      },
      {
        "id": 45,
        "name": "Wildfire pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 24,
          "magnet": 5,
          "speed": 8
        },
        "source": "Chapter 66 (Fern Ruins) · 5:00"
      },
      {
        "id": 46,
        "name": "Firebrand seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 16,
          "crit": 5,
          "speed": 8
        },
        "source": "Complete The Red March (chapters 61–70), or open an Elite or Ultra crate"
      },
      {
        "id": 47,
        "name": "Inferno heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "magnet": 60,
          "heal": 4,
          "speed": 8
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 48,
        "name": "Squire charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 8,
          "crit": 3,
          "hp": 18
        },
        "source": "Chapter 75 (King’s Well) · 2:00"
      },
      {
        "id": 49,
        "name": "Vanguard token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "magnet": 24,
          "heal": 1,
          "hp": 18
        },
        "source": "Chapter 71 (Old Wall) · 5:00"
      },
      {
        "id": 50,
        "name": "Paladin pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 12,
          "hp": 34
        },
        "source": "Chapter 76 (Silent Bell) · 5:00"
      },
      {
        "id": 51,
        "name": "Kingsguard seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "damage": 14,
          "magnet": 19,
          "hp": 18
        },
        "source": "Complete Lost Kingdom (chapters 71–80), or open an Elite or Ultra crate"
      },
      {
        "id": 52,
        "name": "Sovereign heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 40,
          "magnet": 5,
          "hp": 18
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 53,
        "name": "Dusky charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "damage": 6,
          "magnet": 11,
          "gold": 10
        },
        "source": "Chapter 85 (Burnt Sands) · 2:00"
      },
      {
        "id": 54,
        "name": "Twilight token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 26,
          "magnet": 5
        },
        "source": "Chapter 81 (Moonrise) · 5:00"
      },
      {
        "id": 55,
        "name": "Nightfall pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "gold": 22,
          "crit": 4
        },
        "source": "Chapter 86 (Dawn Trail) · 5:00"
      },
      {
        "id": 56,
        "name": "Starveil seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "magnet": 48,
          "heal": 3,
          "gold": 10
        },
        "source": "Complete Starless Wilds (chapters 81–90), or open an Elite or Ultra crate"
      },
      {
        "id": 57,
        "name": "Moonfall heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 30,
          "hp": 24
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 58,
        "name": "Beacon charm",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "magnet": 38,
          "heal": 1
        },
        "source": "Chapter 95 (Split Oak) · 2:00"
      },
      {
        "id": 59,
        "name": "Dawn token",
        "rarityIndex": 1,
        "rarity": "Uncommon",
        "mods": {
          "gold": 9,
          "hp": 13,
          "magnet": 11
        },
        "source": "Chapter 91 (Empty Road) · 5:00"
      },
      {
        "id": 60,
        "name": "Horizon pendant",
        "rarityIndex": 2,
        "rarity": "Rare",
        "mods": {
          "damage": 11,
          "magnet": 27
        },
        "source": "Chapter 96 (Final Frost) · 5:00"
      },
      {
        "id": 61,
        "name": "Daybreak seal",
        "rarityIndex": 3,
        "rarity": "Epic",
        "mods": {
          "gold": 34,
          "magnet": 16
        },
        "source": "Complete Final Passage (chapters 91–100), or open an Elite or Ultra crate"
      },
      {
        "id": 62,
        "name": "Last Light heart",
        "rarityIndex": 4,
        "rarity": "Legendary",
        "mods": {
          "gold": 21,
          "crit": 6,
          "magnet": 11
        },
        "source": "Elite or Ultra crate"
      },
      {
        "id": 63,
        "name": "Bloodmoon heart",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "damage": 22,
          "gold": 36,
          "magnet": 20
        },
        "source": "Ultra crate only"
      },
      {
        "id": 64,
        "name": "Hellforge seal",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "gold": 40,
          "hp": 34,
          "heal": 5
        },
        "source": "Ultra crate only"
      },
      {
        "id": 65,
        "name": "Redshift charm",
        "rarityIndex": 5,
        "rarity": "Ultra",
        "mods": {
          "magnet": 68,
          "rate": 10,
          "gold": 30
        },
        "source": "Ultra crate only"
      }
    ]
  }
]

export const gearCrates: GearCrate[] = [
  {
    "id": 0,
    "name": "Field crate",
    "costDiamonds": 160,
    "tenCostDiamonds": 1280,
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
    "style": "field",
    "oddsNote": "After the rarity roll, each owned item has half the weight of a new item of that rarity. The odds update after every draw, even in a ten-pack."
  },
  {
    "id": 1,
    "name": "Elite crate",
    "costDiamonds": 480,
    "tenCostDiamonds": 3840,
    "rarities": [
      {
        "rarity": "Rare",
        "oddsPercent": 55
      },
      {
        "rarity": "Epic",
        "oddsPercent": 40
      },
      {
        "rarity": "Legendary",
        "oddsPercent": 5
      }
    ],
    "style": "elite",
    "oddsNote": "After the rarity roll, each owned item has half the weight of a new item of that rarity. The odds update after every draw, even in a ten-pack."
  },
  {
    "id": 2,
    "name": "Ultra crate",
    "costDiamonds": 800,
    "tenCostDiamonds": 6400,
    "rarities": [
      {
        "rarity": "Epic",
        "oddsPercent": 70
      },
      {
        "rarity": "Legendary",
        "oddsPercent": 25
      },
      {
        "rarity": "Ultra",
        "oddsPercent": 5
      }
    ],
    "style": "ultra",
    "oddsNote": "After the rarity roll, each owned item has half the weight of a new item of that rarity. The odds update after every draw, even in a ten-pack."
  }
]

export const mobilePacksPreview = {
  previewOnly: true as const,
  paymentsEnabled: false as const,
  note: "Prices are for preview only. Payments are off.",
  packs: [
  {
    "sku": "starter",
    "name": "Beginner pack",
    "pence": 199,
    "gold": 2000,
    "gems": 160,
    "previewPriceGbp": "£1.99",
    "previewOnly": true
  },
  {
    "sku": "gold850",
    "name": "850 gold",
    "pence": 99,
    "gold": 850,
    "gems": 0,
    "previewPriceGbp": "£0.99",
    "previewOnly": true
  },
  {
    "sku": "gems60",
    "name": "60 diamonds",
    "pence": 99,
    "gold": 0,
    "gems": 60,
    "previewPriceGbp": "£0.99",
    "previewOnly": true
  },
  {
    "sku": "gold2800",
    "name": "2,800 gold",
    "pence": 299,
    "gold": 2800,
    "gems": 0,
    "previewPriceGbp": "£2.99",
    "previewOnly": true
  },
  {
    "sku": "gems210",
    "name": "210 diamonds",
    "pence": 299,
    "gold": 0,
    "gems": 210,
    "previewPriceGbp": "£2.99",
    "previewOnly": true
  },
  {
    "sku": "gold6300",
    "name": "6,300 gold",
    "pence": 599,
    "gold": 6300,
    "gems": 0,
    "previewPriceGbp": "£5.99",
    "previewOnly": true
  },
  {
    "sku": "gems480",
    "name": "480 diamonds",
    "pence": 599,
    "gold": 0,
    "gems": 480,
    "previewPriceGbp": "£5.99",
    "previewOnly": true
  },
  {
    "sku": "gold11500",
    "name": "11,500 gold",
    "pence": 999,
    "gold": 11500,
    "gems": 0,
    "previewPriceGbp": "£9.99",
    "previewOnly": true
  },
  {
    "sku": "gems880",
    "name": "880 diamonds",
    "pence": 999,
    "gold": 0,
    "gems": 880,
    "previewPriceGbp": "£9.99",
    "previewOnly": true
  },
  {
    "sku": "gold25000",
    "name": "25,000 gold",
    "pence": 1999,
    "gold": 25000,
    "gems": 0,
    "previewPriceGbp": "£19.99",
    "previewOnly": true
  },
  {
    "sku": "gems1920",
    "name": "1,920 diamonds",
    "pence": 1999,
    "gold": 0,
    "gems": 1920,
    "previewPriceGbp": "£19.99",
    "previewOnly": true
  },
  {
    "sku": "gold70000",
    "name": "70,000 gold",
    "pence": 4999,
    "gold": 70000,
    "gems": 0,
    "previewPriceGbp": "£49.99",
    "previewOnly": true
  },
  {
    "sku": "gems5400",
    "name": "5,400 diamonds",
    "pence": 4999,
    "gold": 0,
    "gems": 5400,
    "previewPriceGbp": "£49.99",
    "previewOnly": true
  },
  {
    "sku": "outpost",
    "name": "Outpost pack",
    "pence": 799,
    "gold": 5500,
    "gems": 480,
    "previewPriceGbp": "£7.99",
    "previewOnly": true
  },
  {
    "sku": "stronghold",
    "name": "Stronghold pack",
    "pence": 2499,
    "gold": 18000,
    "gems": 1440,
    "previewPriceGbp": "£24.99",
    "previewOnly": true
  }
] as MobilePack[],
}

export const currentEquipmentCount = 330
