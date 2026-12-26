/** Real assault, support, and evolution data from the live Gravewalk build. */
export type AbilityCategory = "Assault" | "Support"

export interface UpgradeStep {
  level: number
  effect: string
}

export interface Evolution {
  name: string
  baseId: string
  baseName: string
  baseCategory: AbilityCategory
  partnerId: string
  partnerName: string
  branch: number
  recipe: string
  description: string
  icon: string
}

export interface Ability {
  id: string
  name: string
  category: AbilityCategory
  icon: string
  maxLevel: number
  description: string
  upgradeProgression: UpgradeStep[]
  evolutions: Evolution[]
}

export const assaultAbilities: Ability[] = [
  {
    "id": "knives",
    "name": "Guardian Knives",
    "category": "Assault",
    "icon": "knives",
    "maxLevel": 5,
    "description": "Two knives begin to orbit.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Two knives begin to orbit."
      },
      {
        "level": 2,
        "effect": "A third knife joins."
      },
      {
        "level": 3,
        "effect": "They spin faster and cut harder."
      },
      {
        "level": 4,
        "effect": "A fourth knife."
      },
      {
        "level": 5,
        "effect": "Five knives, heavier hits."
      }
    ],
    "evolutions": [
      {
        "name": "Blade Storm",
        "baseId": "Guardian Knives",
        "baseName": "Guardian Knives",
        "baseCategory": "Assault",
        "partnerId": "armour",
        "partnerName": "Armour Plate",
        "branch": 1,
        "recipe": "Guardian Knives Lv. 5 + Armour Plate",
        "description": "Two counter-rotating rings of blades.",
        "icon": "evo-knives"
      },
      {
        "name": "Thorn Halo",
        "baseId": "Guardian Knives",
        "baseName": "Guardian Knives",
        "baseCategory": "Assault",
        "partnerId": "thorn",
        "partnerName": "Thorn Guard",
        "branch": 2,
        "recipe": "Guardian Knives Lv. 5 + Thorn Guard",
        "description": "Knives launch a ring of spikes.",
        "icon": "alt-knives"
      }
    ]
  },
  {
    "id": "drone",
    "name": "Drone",
    "category": "Assault",
    "icon": "drone",
    "maxLevel": 5,
    "description": "A drone circles you and hunts nearby foes.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "A drone circles you and hunts nearby foes."
      },
      {
        "level": 2,
        "effect": "It fires faster."
      },
      {
        "level": 3,
        "effect": "Rounds hit harder."
      },
      {
        "level": 4,
        "effect": "Shorter cooldown."
      },
      {
        "level": 5,
        "effect": "A heavier cannon burst."
      }
    ],
    "evolutions": [
      {
        "name": "Twin Drones",
        "baseId": "Drone",
        "baseName": "Drone",
        "baseCategory": "Assault",
        "partnerId": "belt",
        "partnerName": "Ammo Belt",
        "branch": 1,
        "recipe": "Drone Lv. 5 + Ammo Belt",
        "description": "Two drones fire lasers and rockets.",
        "icon": "evo-drone"
      },
      {
        "name": "Cryo Drone",
        "baseId": "Drone",
        "baseName": "Drone",
        "baseCategory": "Assault",
        "partnerId": "cell",
        "partnerName": "Cryo Cell",
        "branch": 2,
        "recipe": "Drone Lv. 5 + Cryo Cell",
        "description": "Drone fires freezing bursts.",
        "icon": "alt-drone"
      }
    ]
  },
  {
    "id": "lightning",
    "name": "Lightning Strike",
    "category": "Assault",
    "icon": "lightning",
    "maxLevel": 5,
    "description": "Bolts hit a random enemy.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Bolts hit a random enemy."
      },
      {
        "level": 2,
        "effect": "Strikes come faster."
      },
      {
        "level": 3,
        "effect": "Each bolt hits harder."
      },
      {
        "level": 4,
        "effect": "Two targets at once."
      },
      {
        "level": 5,
        "effect": "A wider crackling strike."
      }
    ],
    "evolutions": [
      {
        "name": "Thunder God",
        "baseId": "Lightning Strike",
        "baseName": "Lightning Strike",
        "baseCategory": "Assault",
        "partnerId": "scope",
        "partnerName": "Scope",
        "branch": 1,
        "recipe": "Lightning Strike Lv. 5 + Scope",
        "description": "Rapid triple lightning strikes.",
        "icon": "evo-lightning"
      },
      {
        "name": "Life Spark",
        "baseId": "Lightning Strike",
        "baseName": "Lightning Strike",
        "baseCategory": "Assault",
        "partnerId": "heart",
        "partnerName": "Vitality",
        "branch": 2,
        "recipe": "Lightning Strike Lv. 5 + Vitality",
        "description": "Arcs jump to foes and heal you.",
        "icon": "alt-lightning"
      }
    ]
  },
  {
    "id": "molotov",
    "name": "Molotov",
    "category": "Assault",
    "icon": "molotov",
    "maxLevel": 5,
    "description": "Throw a burning bottle.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Throw a burning bottle."
      },
      {
        "level": 2,
        "effect": "The pool lasts longer."
      },
      {
        "level": 3,
        "effect": "A wider fire."
      },
      {
        "level": 4,
        "effect": "Faster throws."
      },
      {
        "level": 5,
        "effect": "The pool burns hotter."
      }
    ],
    "evolutions": [
      {
        "name": "Inferno",
        "baseId": "Molotov",
        "baseName": "Molotov",
        "baseCategory": "Assault",
        "partnerId": "fuel",
        "partnerName": "Fuel Can",
        "branch": 1,
        "recipe": "Molotov Lv. 5 + Fuel Can",
        "description": "Fire bottles turn into tornadoes.",
        "icon": "evo-molotov"
      },
      {
        "name": "Wildfire",
        "baseId": "Molotov",
        "baseName": "Molotov",
        "baseCategory": "Assault",
        "partnerId": "paint",
        "partnerName": "War Paint",
        "branch": 2,
        "recipe": "Molotov Lv. 5 + War Paint",
        "description": "Extra firebursts chase enemies.",
        "icon": "alt-molotov"
      }
    ]
  },
  {
    "id": "axe",
    "name": "Boomerang Axe",
    "category": "Assault",
    "icon": "axe",
    "maxLevel": 5,
    "description": "An axe flies out and returns.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "An axe flies out and returns."
      },
      {
        "level": 2,
        "effect": "It spins faster."
      },
      {
        "level": 3,
        "effect": "A harder hit."
      },
      {
        "level": 4,
        "effect": "A wider path."
      },
      {
        "level": 5,
        "effect": "It returns quicker."
      }
    ],
    "evolutions": [
      {
        "name": "Vortex Axe",
        "baseId": "Boomerang Axe",
        "baseName": "Boomerang Axe",
        "baseCategory": "Assault",
        "partnerId": "magnet",
        "partnerName": "Magnet",
        "branch": 1,
        "recipe": "Boomerang Axe Lv. 5 + Magnet",
        "description": "Twin axes pull crowds inward.",
        "icon": "evo-axe"
      },
      {
        "name": "Glacier Axe",
        "baseId": "Boomerang Axe",
        "baseName": "Boomerang Axe",
        "baseCategory": "Assault",
        "partnerId": "cell",
        "partnerName": "Cryo Cell",
        "branch": 2,
        "recipe": "Boomerang Axe Lv. 5 + Cryo Cell",
        "description": "Axes freeze foes and burst on impact.",
        "icon": "alt-axe"
      }
    ]
  },
  {
    "id": "rocket",
    "name": "Rocket Launcher",
    "category": "Assault",
    "icon": "rocket",
    "maxLevel": 5,
    "description": "A homing rocket.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "A homing rocket."
      },
      {
        "level": 2,
        "effect": "Faster lock."
      },
      {
        "level": 3,
        "effect": "A bigger blast."
      },
      {
        "level": 4,
        "effect": "Shorter reload."
      },
      {
        "level": 5,
        "effect": "The blast hits harder."
      }
    ],
    "evolutions": [
      {
        "name": "Barrage",
        "baseId": "Rocket Launcher",
        "baseName": "Rocket Launcher",
        "baseCategory": "Assault",
        "partnerId": "drink",
        "partnerName": "Energy Drink",
        "branch": 1,
        "recipe": "Rocket Launcher Lv. 5 + Energy Drink",
        "description": "Launch a storm of homing rockets.",
        "icon": "evo-rocket"
      },
      {
        "name": "Warhead",
        "baseId": "Rocket Launcher",
        "baseName": "Rocket Launcher",
        "baseCategory": "Assault",
        "partnerId": "paint",
        "partnerName": "War Paint",
        "branch": 2,
        "recipe": "Rocket Launcher Lv. 5 + War Paint",
        "description": "Add a heavy blast to each volley.",
        "icon": "alt-rocket"
      }
    ]
  },
  {
    "id": "field",
    "name": "Force Field",
    "category": "Assault",
    "icon": "field",
    "maxLevel": 5,
    "description": "A damaging shimmer.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "A damaging shimmer."
      },
      {
        "level": 2,
        "effect": "The ring grows."
      },
      {
        "level": 3,
        "effect": "Pulses faster."
      },
      {
        "level": 4,
        "effect": "A wider field."
      },
      {
        "level": 5,
        "effect": "The pulse hits harder."
      }
    ],
    "evolutions": [
      {
        "name": "Safe Zone",
        "baseId": "Force Field",
        "baseName": "Force Field",
        "baseCategory": "Assault",
        "partnerId": "ward",
        "partnerName": "Aegis",
        "branch": 1,
        "recipe": "Force Field Lv. 5 + Aegis",
        "description": "Absorb a hit every 8 seconds.",
        "icon": "evo-field"
      },
      {
        "name": "Shock Dome",
        "baseId": "Force Field",
        "baseName": "Force Field",
        "baseCategory": "Assault",
        "partnerId": "thorn",
        "partnerName": "Thorn Guard",
        "branch": 2,
        "recipe": "Force Field Lv. 5 + Thorn Guard",
        "description": "Push foes away with damaging pulses.",
        "icon": "alt-field"
      }
    ]
  },
  {
    "id": "shotgun",
    "name": "Shotgun",
    "category": "Assault",
    "icon": "shotgun",
    "maxLevel": 5,
    "description": "The rifle fires a 3-pellet spread.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "The rifle fires a 3-pellet spread."
      },
      {
        "level": 2,
        "effect": "Four pellets."
      },
      {
        "level": 3,
        "effect": "Five pellets."
      },
      {
        "level": 4,
        "effect": "Tighter, harder pellets."
      },
      {
        "level": 5,
        "effect": "A six-pellet blast."
      }
    ],
    "evolutions": [
      {
        "name": "Double Tap",
        "baseId": "Shotgun",
        "baseName": "Shotgun",
        "baseCategory": "Assault",
        "partnerId": "belt",
        "partnerName": "Ammo Belt",
        "branch": 1,
        "recipe": "Shotgun Lv. 5 + Ammo Belt",
        "description": "Fire a second spread after each shot.",
        "icon": "evo-shotgun"
      },
      {
        "name": "Dead Centre",
        "baseId": "Shotgun",
        "baseName": "Shotgun",
        "baseCategory": "Assault",
        "partnerId": "scope",
        "partnerName": "Scope",
        "branch": 2,
        "recipe": "Shotgun Lv. 5 + Scope",
        "description": "Tighter spread, +55% pellet damage.",
        "icon": "alt-shotgun"
      }
    ]
  },
  {
    "id": "laser",
    "name": "Orbital Laser",
    "category": "Assault",
    "icon": "laser",
    "maxLevel": 5,
    "description": "A sky beam spears one enemy.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "A sky beam spears one enemy."
      },
      {
        "level": 2,
        "effect": "A wider beam deals 16 base damage."
      },
      {
        "level": 3,
        "effect": "Pierces a wider column for 20 damage."
      },
      {
        "level": 4,
        "effect": "Lock onto two enemies at once."
      },
      {
        "level": 5,
        "effect": "A searing pillar of light."
      }
    ],
    "evolutions": [
      {
        "name": "Sunfall",
        "baseId": "Orbital Laser",
        "baseName": "Orbital Laser",
        "baseCategory": "Assault",
        "partnerId": "medkit",
        "partnerName": "Medkit",
        "branch": 1,
        "recipe": "Orbital Laser Lv. 5 + Medkit",
        "description": "A sweeping column burns enemies.",
        "icon": "evo-laser"
      },
      {
        "name": "Starfall",
        "baseId": "Orbital Laser",
        "baseName": "Orbital Laser",
        "baseCategory": "Assault",
        "partnerId": "notes",
        "partnerName": "Field Notes",
        "branch": 2,
        "recipe": "Orbital Laser Lv. 5 + Field Notes",
        "description": "Extra beams hit two nearby targets.",
        "icon": "alt-laser"
      }
    ]
  },
  {
    "id": "minigun",
    "name": "Minigun",
    "category": "Assault",
    "icon": "minigun",
    "maxLevel": 5,
    "description": "A sidearm spins up.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "A sidearm spins up."
      },
      {
        "level": 2,
        "effect": "The barrel runs hotter."
      },
      {
        "level": 3,
        "effect": "A wider cone of lead."
      },
      {
        "level": 4,
        "effect": "Nearly no pause."
      },
      {
        "level": 5,
        "effect": "A roaring stream of fire."
      }
    ],
    "evolutions": [
      {
        "name": "Bullet Hell",
        "baseId": "Minigun",
        "baseName": "Minigun",
        "baseCategory": "Assault",
        "partnerId": "belt",
        "partnerName": "Ammo Belt",
        "branch": 1,
        "recipe": "Minigun Lv. 5 + Ammo Belt",
        "description": "A wider, faster cone of fire.",
        "icon": "evo-minigun"
      },
      {
        "name": "Railstorm",
        "baseId": "Minigun",
        "baseName": "Minigun",
        "baseCategory": "Assault",
        "partnerId": "scope",
        "partnerName": "Scope",
        "branch": 2,
        "recipe": "Minigun Lv. 5 + Scope",
        "description": "Add piercing bursts to the spray.",
        "icon": "alt-minigun"
      }
    ]
  },
  {
    "id": "hole",
    "name": "Black Hole",
    "category": "Assault",
    "icon": "hole",
    "maxLevel": 5,
    "description": "Toss a hungry grenade.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Toss a hungry grenade."
      },
      {
        "level": 2,
        "effect": "The pull lasts longer."
      },
      {
        "level": 3,
        "effect": "A wider well."
      },
      {
        "level": 4,
        "effect": "Faster throws."
      },
      {
        "level": 5,
        "effect": "It crushes before it bursts."
      }
    ],
    "evolutions": [
      {
        "name": "Event Horizon",
        "baseId": "Black Hole",
        "baseName": "Black Hole",
        "baseCategory": "Assault",
        "partnerId": "magnet",
        "partnerName": "Magnet",
        "branch": 1,
        "recipe": "Black Hole Lv. 5 + Magnet",
        "description": "A bigger vortex with a heavy blast.",
        "icon": "evo-hole"
      },
      {
        "name": "Void Armour",
        "baseId": "Black Hole",
        "baseName": "Black Hole",
        "baseCategory": "Assault",
        "partnerId": "ward",
        "partnerName": "Aegis",
        "branch": 2,
        "recipe": "Black Hole Lv. 5 + Aegis",
        "description": "Pulse damage and refresh a shield.",
        "icon": "alt-hole"
      }
    ]
  },
  {
    "id": "rail",
    "name": "Rail Lance",
    "category": "Assault",
    "icon": "rail",
    "maxLevel": 5,
    "description": "Pierce a line for 34 damage.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Pierce a line for 34 damage."
      },
      {
        "level": 2,
        "effect": "Pierce a line for 44 damage."
      },
      {
        "level": 3,
        "effect": "Pierce a line for 54 damage."
      },
      {
        "level": 4,
        "effect": "Pierce a line for 64 damage."
      },
      {
        "level": 5,
        "effect": "Pierce a line for 74 damage."
      }
    ],
    "evolutions": [
      {
        "name": "Twin Lance",
        "baseId": "Rail Lance",
        "baseName": "Rail Lance",
        "baseCategory": "Assault",
        "partnerId": "scope",
        "partnerName": "Scope",
        "branch": 1,
        "recipe": "Rail Lance Lv. 5 + Scope",
        "description": "Fire two overlapping piercing rays.",
        "icon": "evo-rail"
      },
      {
        "name": "Polar Rail",
        "baseId": "Rail Lance",
        "baseName": "Rail Lance",
        "baseCategory": "Assault",
        "partnerId": "cell",
        "partnerName": "Cryo Cell",
        "branch": 2,
        "recipe": "Rail Lance Lv. 5 + Cryo Cell",
        "description": "Freeze a broad line of enemies.",
        "icon": "alt-rail"
      }
    ]
  },
  {
    "id": "frost",
    "name": "Frost Nova",
    "category": "Assault",
    "icon": "frost",
    "maxLevel": 5,
    "description": "Slow nearby foes by 28% for 2s.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Slow nearby foes by 28% for 2s."
      },
      {
        "level": 2,
        "effect": "Slow nearby foes by 34% for 2s."
      },
      {
        "level": 3,
        "effect": "Slow nearby foes by 40% for 2s."
      },
      {
        "level": 4,
        "effect": "Slow nearby foes by 46% for 2s."
      },
      {
        "level": 5,
        "effect": "Slow nearby foes by 52% for 2s."
      }
    ],
    "evolutions": [
      {
        "name": "Ice Age",
        "baseId": "Frost Nova",
        "baseName": "Frost Nova",
        "baseCategory": "Assault",
        "partnerId": "fuel",
        "partnerName": "Fuel Can",
        "branch": 1,
        "recipe": "Frost Nova Lv. 5 + Fuel Can",
        "description": "A larger nova freezes enemies solid.",
        "icon": "evo-frost"
      },
      {
        "name": "Winter Bloom",
        "baseId": "Frost Nova",
        "baseName": "Frost Nova",
        "baseCategory": "Assault",
        "partnerId": "heart",
        "partnerName": "Vitality",
        "branch": 2,
        "recipe": "Frost Nova Lv. 5 + Vitality",
        "description": "Pulses heal you and deal triple damage.",
        "icon": "alt-frost"
      }
    ]
  },
  {
    "id": "mine",
    "name": "Blast Mine",
    "category": "Assault",
    "icon": "mine",
    "maxLevel": 5,
    "description": "Plant a timed mine for 40 damage.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Plant a timed mine for 40 damage."
      },
      {
        "level": 2,
        "effect": "Plant a timed mine for 52 damage."
      },
      {
        "level": 3,
        "effect": "Plant a timed mine for 64 damage."
      },
      {
        "level": 4,
        "effect": "Plant a timed mine for 76 damage."
      },
      {
        "level": 5,
        "effect": "Plant a timed mine for 88 damage."
      }
    ],
    "evolutions": [
      {
        "name": "Shrapnel",
        "baseId": "Blast Mine",
        "baseName": "Blast Mine",
        "baseCategory": "Assault",
        "partnerId": "thorn",
        "partnerName": "Thorn Guard",
        "branch": 1,
        "recipe": "Blast Mine Lv. 5 + Thorn Guard",
        "description": "Mines fire spikes in every direction.",
        "icon": "evo-mine"
      },
      {
        "name": "Aftershock",
        "baseId": "Blast Mine",
        "baseName": "Blast Mine",
        "baseCategory": "Assault",
        "partnerId": "fuel",
        "partnerName": "Fuel Can",
        "branch": 2,
        "recipe": "Blast Mine Lv. 5 + Fuel Can",
        "description": "A delayed second blast hits a wider area.",
        "icon": "alt-mine"
      }
    ]
  },
  {
    "id": "disc",
    "name": "Chain Disc",
    "category": "Assault",
    "icon": "disc",
    "maxLevel": 5,
    "description": "Bounce between 3 targets.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Bounce between 3 targets."
      },
      {
        "level": 2,
        "effect": "Bounce between 4 targets."
      },
      {
        "level": 3,
        "effect": "Bounce between 5 targets."
      },
      {
        "level": 4,
        "effect": "Bounce between 6 targets."
      },
      {
        "level": 5,
        "effect": "Bounce between 7 targets."
      }
    ],
    "evolutions": [
      {
        "name": "Rebound",
        "baseId": "Chain Disc",
        "baseName": "Chain Disc",
        "baseCategory": "Assault",
        "partnerId": "drink",
        "partnerName": "Energy Drink",
        "branch": 1,
        "recipe": "Chain Disc Lv. 5 + Energy Drink",
        "description": "The disc retraces every bounce.",
        "icon": "evo-disc"
      },
      {
        "name": "Arc Disc",
        "baseId": "Chain Disc",
        "baseName": "Chain Disc",
        "baseCategory": "Assault",
        "partnerId": "notes",
        "partnerName": "Field Notes",
        "branch": 2,
        "recipe": "Chain Disc Lv. 5 + Field Notes",
        "description": "Each bounce shocks nearby enemies.",
        "icon": "alt-disc"
      }
    ]
  },
  {
    "id": "hammer",
    "name": "Sky Hammer",
    "category": "Assault",
    "icon": "hammer",
    "maxLevel": 5,
    "description": "Slam a crowd for 47 damage.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Slam a crowd for 47 damage."
      },
      {
        "level": 2,
        "effect": "Slam a crowd for 60 damage."
      },
      {
        "level": 3,
        "effect": "Slam a crowd for 73 damage."
      },
      {
        "level": 4,
        "effect": "Slam a crowd for 86 damage."
      },
      {
        "level": 5,
        "effect": "Slam a crowd for 99 damage."
      }
    ],
    "evolutions": [
      {
        "name": "Quake",
        "baseId": "Sky Hammer",
        "baseName": "Sky Hammer",
        "baseCategory": "Assault",
        "partnerId": "paint",
        "partnerName": "War Paint",
        "branch": 1,
        "recipe": "Sky Hammer Lv. 5 + War Paint",
        "description": "Split the impact into three slams.",
        "icon": "evo-hammer"
      },
      {
        "name": "Anvil",
        "baseId": "Sky Hammer",
        "baseName": "Sky Hammer",
        "baseCategory": "Assault",
        "partnerId": "armour",
        "partnerName": "Armour Plate",
        "branch": 2,
        "recipe": "Sky Hammer Lv. 5 + Armour Plate",
        "description": "Double impact damage and stun foes.",
        "icon": "alt-hammer"
      }
    ]
  },
  {
    "id": "wisp",
    "name": "Spirit Wisps",
    "category": "Assault",
    "icon": "wisp",
    "maxLevel": 5,
    "description": "Send 2 wisps after nearby foes.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Send 2 wisps after nearby foes."
      },
      {
        "level": 2,
        "effect": "Send 3 wisps after nearby foes."
      },
      {
        "level": 3,
        "effect": "Send 4 wisps after nearby foes."
      },
      {
        "level": 4,
        "effect": "Send 5 wisps after nearby foes."
      },
      {
        "level": 5,
        "effect": "Send 6 wisps after nearby foes."
      }
    ],
    "evolutions": [
      {
        "name": "Soul Harvest",
        "baseId": "Spirit Wisps",
        "baseName": "Spirit Wisps",
        "baseCategory": "Assault",
        "partnerId": "medkit",
        "partnerName": "Medkit",
        "branch": 1,
        "recipe": "Spirit Wisps Lv. 5 + Medkit",
        "description": "Each swarm heals you on impact.",
        "icon": "evo-wisp"
      },
      {
        "name": "Spirit Storm",
        "baseId": "Spirit Wisps",
        "baseName": "Spirit Wisps",
        "baseCategory": "Assault",
        "partnerId": "notes",
        "partnerName": "Field Notes",
        "branch": 2,
        "recipe": "Spirit Wisps Lv. 5 + Field Notes",
        "description": "Double the number of hunting wisps.",
        "icon": "alt-wisp"
      }
    ]
  }
]

export const supportAbilities: Ability[] = [
  {
    "id": "belt",
    "name": "Ammo Belt",
    "category": "Support",
    "icon": "belt",
    "maxLevel": 5,
    "description": "+8% fire rate.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+8% fire rate."
      },
      {
        "level": 2,
        "effect": "+8% fire rate."
      },
      {
        "level": 3,
        "effect": "+8% fire rate."
      },
      {
        "level": 4,
        "effect": "+8% fire rate."
      },
      {
        "level": 5,
        "effect": "+8% fire rate."
      }
    ],
    "evolutions": [
      {
        "name": "Overdrive",
        "baseId": "Ammo Belt",
        "baseName": "Ammo Belt",
        "baseCategory": "Support",
        "partnerId": "drone",
        "partnerName": "Drone",
        "branch": 1,
        "recipe": "Ammo Belt Lv. 5 + Drone",
        "description": "Another 35% gun fire rate.",
        "icon": "evo-belt"
      },
      {
        "name": "Tracer Belt",
        "baseId": "Ammo Belt",
        "baseName": "Ammo Belt",
        "baseCategory": "Support",
        "partnerId": "shotgun",
        "partnerName": "Shotgun",
        "branch": 2,
        "recipe": "Ammo Belt Lv. 5 + Shotgun",
        "description": "Add a piercing tracer to each volley.",
        "icon": "alt-belt"
      }
    ]
  },
  {
    "id": "armour",
    "name": "Armour Plate",
    "category": "Support",
    "icon": "armour",
    "maxLevel": 5,
    "description": "+6% damage reduction.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+6% damage reduction."
      },
      {
        "level": 2,
        "effect": "+6% damage reduction."
      },
      {
        "level": 3,
        "effect": "+6% damage reduction."
      },
      {
        "level": 4,
        "effect": "+6% damage reduction."
      },
      {
        "level": 5,
        "effect": "+6% damage reduction."
      }
    ],
    "evolutions": [
      {
        "name": "Bulwark",
        "baseId": "Armour Plate",
        "baseName": "Armour Plate",
        "baseCategory": "Support",
        "partnerId": "knives",
        "partnerName": "Guardian Knives",
        "branch": 1,
        "recipe": "Armour Plate Lv. 5 + Guardian Knives",
        "description": "Extra 12% block and 30 HP.",
        "icon": "evo-armour"
      },
      {
        "name": "Iron Echo",
        "baseId": "Armour Plate",
        "baseName": "Armour Plate",
        "baseCategory": "Support",
        "partnerId": "hammer",
        "partnerName": "Sky Hammer",
        "branch": 2,
        "recipe": "Armour Plate Lv. 5 + Sky Hammer",
        "description": "Take a hit to unleash a shockwave.",
        "icon": "alt-armour"
      }
    ]
  },
  {
    "id": "drink",
    "name": "Energy Drink",
    "category": "Support",
    "icon": "drink",
    "maxLevel": 5,
    "description": "+6% move speed.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+6% move speed."
      },
      {
        "level": 2,
        "effect": "+6% move speed."
      },
      {
        "level": 3,
        "effect": "+6% move speed."
      },
      {
        "level": 4,
        "effect": "+6% move speed."
      },
      {
        "level": 5,
        "effect": "+6% move speed."
      }
    ],
    "evolutions": [
      {
        "name": "Afterburn",
        "baseId": "Energy Drink",
        "baseName": "Energy Drink",
        "baseCategory": "Support",
        "partnerId": "rocket",
        "partnerName": "Rocket Launcher",
        "branch": 1,
        "recipe": "Energy Drink Lv. 5 + Rocket Launcher",
        "description": "Leave fiery blasts as you move.",
        "icon": "evo-drink"
      },
      {
        "name": "Quickstep",
        "baseId": "Energy Drink",
        "baseName": "Energy Drink",
        "baseCategory": "Support",
        "partnerId": "disc",
        "partnerName": "Chain Disc",
        "branch": 2,
        "recipe": "Energy Drink Lv. 5 + Chain Disc",
        "description": "Move 14% faster and recover after hits.",
        "icon": "alt-drink"
      }
    ]
  },
  {
    "id": "magnet",
    "name": "Magnet",
    "category": "Support",
    "icon": "magnet",
    "maxLevel": 5,
    "description": "Magnet level 1",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Magnet level 1"
      },
      {
        "level": 2,
        "effect": "Magnet level 2"
      },
      {
        "level": 3,
        "effect": "Magnet level 3"
      },
      {
        "level": 4,
        "effect": "Magnet level 4"
      },
      {
        "level": 5,
        "effect": "Magnet level 5"
      }
    ],
    "evolutions": [
      {
        "name": "Life Draw",
        "baseId": "Magnet",
        "baseName": "Magnet",
        "baseCategory": "Support",
        "partnerId": "axe",
        "partnerName": "Boomerang Axe",
        "branch": 1,
        "recipe": "Magnet Lv. 5 + Boomerang Axe",
        "description": "Heal 1 HP per 4 crystals.",
        "icon": "evo-magnet"
      },
      {
        "name": "Gravity Well",
        "baseId": "Magnet",
        "baseName": "Magnet",
        "baseCategory": "Support",
        "partnerId": "hole",
        "partnerName": "Black Hole",
        "branch": 2,
        "recipe": "Magnet Lv. 5 + Black Hole",
        "description": "Pull in foes and crush them.",
        "icon": "alt-magnet"
      }
    ]
  },
  {
    "id": "medkit",
    "name": "Medkit",
    "category": "Support",
    "icon": "medkit",
    "maxLevel": 5,
    "description": "Regenerate 1 HP/s.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Regenerate 1 HP/s."
      },
      {
        "level": 2,
        "effect": "Regenerate 1.5 HP/s."
      },
      {
        "level": 3,
        "effect": "Regenerate 2 HP/s."
      },
      {
        "level": 4,
        "effect": "Regenerate 2.5 HP/s."
      },
      {
        "level": 5,
        "effect": "Regenerate 3 HP/s."
      }
    ],
    "evolutions": [
      {
        "name": "Sun Balm",
        "baseId": "Medkit",
        "baseName": "Medkit",
        "baseCategory": "Support",
        "partnerId": "laser",
        "partnerName": "Orbital Laser",
        "branch": 1,
        "recipe": "Medkit Lv. 5 + Orbital Laser",
        "description": "Regenerate 3 more HP per second.",
        "icon": "evo-medkit"
      },
      {
        "name": "Second Life",
        "baseId": "Medkit",
        "baseName": "Medkit",
        "baseCategory": "Support",
        "partnerId": "wisp",
        "partnerName": "Spirit Wisps",
        "branch": 2,
        "recipe": "Medkit Lv. 5 + Spirit Wisps",
        "description": "Survive one fatal hit at 40% HP.",
        "icon": "alt-medkit"
      }
    ]
  },
  {
    "id": "scope",
    "name": "Scope",
    "category": "Support",
    "icon": "scope",
    "maxLevel": 5,
    "description": "+12% range, 8% crit.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+12% range, 8% crit."
      },
      {
        "level": 2,
        "effect": "+12% range, 8% crit."
      },
      {
        "level": 3,
        "effect": "+12% range, 8% crit."
      },
      {
        "level": 4,
        "effect": "+12% range, 8% crit."
      },
      {
        "level": 5,
        "effect": "+12% range, 8% crit."
      }
    ],
    "evolutions": [
      {
        "name": "Bullseye",
        "baseId": "Scope",
        "baseName": "Scope",
        "baseCategory": "Support",
        "partnerId": "lightning",
        "partnerName": "Lightning Strike",
        "branch": 1,
        "recipe": "Scope Lv. 5 + Lightning Strike",
        "description": "Critical shots deal triple damage.",
        "icon": "evo-scope"
      },
      {
        "name": "Executioner",
        "baseId": "Scope",
        "baseName": "Scope",
        "baseCategory": "Support",
        "partnerId": "rail",
        "partnerName": "Rail Lance",
        "branch": 2,
        "recipe": "Scope Lv. 5 + Rail Lance",
        "description": "Hit harder below 35% enemy HP.",
        "icon": "alt-scope"
      }
    ]
  },
  {
    "id": "fuel",
    "name": "Fuel Can",
    "category": "Support",
    "icon": "fuel",
    "maxLevel": 5,
    "description": "+12% area and duration.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+12% area and duration."
      },
      {
        "level": 2,
        "effect": "+12% area and duration."
      },
      {
        "level": 3,
        "effect": "+12% area and duration."
      },
      {
        "level": 4,
        "effect": "+12% area and duration."
      },
      {
        "level": 5,
        "effect": "+12% area and duration."
      }
    ],
    "evolutions": [
      {
        "name": "Heatwave",
        "baseId": "Fuel Can",
        "baseName": "Fuel Can",
        "baseCategory": "Support",
        "partnerId": "molotov",
        "partnerName": "Molotov",
        "branch": 1,
        "recipe": "Fuel Can Lv. 5 + Molotov",
        "description": "Burn nearby enemies every second.",
        "icon": "evo-fuel"
      },
      {
        "name": "Long Fuse",
        "baseId": "Fuel Can",
        "baseName": "Fuel Can",
        "baseCategory": "Support",
        "partnerId": "mine",
        "partnerName": "Blast Mine",
        "branch": 2,
        "recipe": "Fuel Can Lv. 5 + Blast Mine",
        "description": "Increase blast areas and duration.",
        "icon": "alt-fuel"
      }
    ]
  },
  {
    "id": "paint",
    "name": "War Paint",
    "category": "Support",
    "icon": "paint",
    "maxLevel": 5,
    "description": "+6% weapon damage.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+6% weapon damage."
      },
      {
        "level": 2,
        "effect": "+12% weapon damage."
      },
      {
        "level": 3,
        "effect": "+18% weapon damage."
      },
      {
        "level": 4,
        "effect": "+24% weapon damage."
      },
      {
        "level": 5,
        "effect": "+30% weapon damage."
      }
    ],
    "evolutions": [
      {
        "name": "Frenzy",
        "baseId": "War Paint",
        "baseName": "War Paint",
        "baseCategory": "Support",
        "partnerId": "minigun",
        "partnerName": "Minigun",
        "branch": 1,
        "recipe": "War Paint Lv. 5 + Minigun",
        "description": "Extra 45% damage under half HP.",
        "icon": "evo-paint"
      },
      {
        "name": "Titan",
        "baseId": "War Paint",
        "baseName": "War Paint",
        "baseCategory": "Support",
        "partnerId": "hammer",
        "partnerName": "Sky Hammer",
        "branch": 2,
        "recipe": "War Paint Lv. 5 + Sky Hammer",
        "description": "Deal 40% more to bosses and elites.",
        "icon": "alt-paint"
      }
    ]
  },
  {
    "id": "heart",
    "name": "Vitality",
    "category": "Support",
    "icon": "heart",
    "maxLevel": 5,
    "description": "+14 HP. Heal 14 now.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+14 HP. Heal 14 now."
      },
      {
        "level": 2,
        "effect": "+28 HP. Heal 14 now."
      },
      {
        "level": 3,
        "effect": "+42 HP. Heal 14 now."
      },
      {
        "level": 4,
        "effect": "+56 HP. Heal 14 now."
      },
      {
        "level": 5,
        "effect": "+70 HP. Heal 14 now."
      }
    ],
    "evolutions": [
      {
        "name": "Permafrost",
        "baseId": "Vitality",
        "baseName": "Vitality",
        "baseCategory": "Support",
        "partnerId": "frost",
        "partnerName": "Frost Nova",
        "branch": 1,
        "recipe": "Vitality Lv. 5 + Frost Nova",
        "description": "Gain 60 HP and heal 60 now.",
        "icon": "evo-heart"
      },
      {
        "name": "Lifeblood",
        "baseId": "Vitality",
        "baseName": "Vitality",
        "baseCategory": "Support",
        "partnerId": "wisp",
        "partnerName": "Spirit Wisps",
        "branch": 2,
        "recipe": "Vitality Lv. 5 + Spirit Wisps",
        "description": "Heal 2 HP every 3 kills.",
        "icon": "alt-heart"
      }
    ]
  },
  {
    "id": "cell",
    "name": "Cryo Cell",
    "category": "Support",
    "icon": "cell",
    "maxLevel": 5,
    "description": "+6% assault cooldown speed.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+6% assault cooldown speed."
      },
      {
        "level": 2,
        "effect": "+12% assault cooldown speed."
      },
      {
        "level": 3,
        "effect": "+18% assault cooldown speed."
      },
      {
        "level": 4,
        "effect": "+24% assault cooldown speed."
      },
      {
        "level": 5,
        "effect": "+30% assault cooldown speed."
      }
    ],
    "evolutions": [
      {
        "name": "Supercool",
        "baseId": "Cryo Cell",
        "baseName": "Cryo Cell",
        "baseCategory": "Support",
        "partnerId": "rail",
        "partnerName": "Rail Lance",
        "branch": 1,
        "recipe": "Cryo Cell Lv. 5 + Rail Lance",
        "description": "Another 30% assault cooldown speed.",
        "icon": "evo-cell"
      },
      {
        "name": "Snowblind",
        "baseId": "Cryo Cell",
        "baseName": "Cryo Cell",
        "baseCategory": "Support",
        "partnerId": "drone",
        "partnerName": "Drone",
        "branch": 2,
        "recipe": "Cryo Cell Lv. 5 + Drone",
        "description": "Chill nearby attackers every 3s.",
        "icon": "alt-cell"
      }
    ]
  },
  {
    "id": "notes",
    "name": "Field Notes",
    "category": "Support",
    "icon": "notes",
    "maxLevel": 5,
    "description": "+10% XP from crystals.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "+10% XP from crystals."
      },
      {
        "level": 2,
        "effect": "+20% XP from crystals."
      },
      {
        "level": 3,
        "effect": "+30% XP from crystals."
      },
      {
        "level": 4,
        "effect": "+40% XP from crystals."
      },
      {
        "level": 5,
        "effect": "+50% XP from crystals."
      }
    ],
    "evolutions": [
      {
        "name": "Tactician",
        "baseId": "Field Notes",
        "baseName": "Field Notes",
        "baseCategory": "Support",
        "partnerId": "disc",
        "partnerName": "Chain Disc",
        "branch": 1,
        "recipe": "Field Notes Lv. 5 + Chain Disc",
        "description": "Gain 2% damage per level, up to 50%.",
        "icon": "evo-notes"
      },
      {
        "name": "Scavenger",
        "baseId": "Field Notes",
        "baseName": "Field Notes",
        "baseCategory": "Support",
        "partnerId": "wisp",
        "partnerName": "Spirit Wisps",
        "branch": 2,
        "recipe": "Field Notes Lv. 5 + Spirit Wisps",
        "description": "Get 25% more gold and heal on level-up.",
        "icon": "alt-notes"
      }
    ]
  },
  {
    "id": "thorn",
    "name": "Thorn Guard",
    "category": "Support",
    "icon": "thorn",
    "maxLevel": 5,
    "description": "When hit, strike nearby foes for 28.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "When hit, strike nearby foes for 28."
      },
      {
        "level": 2,
        "effect": "When hit, strike nearby foes for 40."
      },
      {
        "level": 3,
        "effect": "When hit, strike nearby foes for 52."
      },
      {
        "level": 4,
        "effect": "When hit, strike nearby foes for 64."
      },
      {
        "level": 5,
        "effect": "When hit, strike nearby foes for 76."
      }
    ],
    "evolutions": [
      {
        "name": "Briar Wall",
        "baseId": "Thorn Guard",
        "baseName": "Thorn Guard",
        "baseCategory": "Support",
        "partnerId": "mine",
        "partnerName": "Blast Mine",
        "branch": 1,
        "recipe": "Thorn Guard Lv. 5 + Blast Mine",
        "description": "Counterattacks hit twice as hard and stun.",
        "icon": "evo-thorn"
      },
      {
        "name": "Bloodthorn",
        "baseId": "Thorn Guard",
        "baseName": "Thorn Guard",
        "baseCategory": "Support",
        "partnerId": "knives",
        "partnerName": "Guardian Knives",
        "branch": 2,
        "recipe": "Thorn Guard Lv. 5 + Guardian Knives",
        "description": "Recover 6 HP when hit.",
        "icon": "alt-thorn"
      }
    ]
  },
  {
    "id": "ward",
    "name": "Aegis",
    "category": "Support",
    "icon": "ward",
    "maxLevel": 5,
    "description": "Block one hit every 21s.",
    "upgradeProgression": [
      {
        "level": 1,
        "effect": "Block one hit every 21s."
      },
      {
        "level": 2,
        "effect": "Block one hit every 18s."
      },
      {
        "level": 3,
        "effect": "Block one hit every 15s."
      },
      {
        "level": 4,
        "effect": "Block one hit every 12s."
      },
      {
        "level": 5,
        "effect": "Block one hit every 9s."
      }
    ],
    "evolutions": [
      {
        "name": "Bastion",
        "baseId": "Aegis",
        "baseName": "Aegis",
        "baseCategory": "Support",
        "partnerId": "field",
        "partnerName": "Force Field",
        "branch": 1,
        "recipe": "Aegis Lv. 5 + Force Field",
        "description": "Your shield recharges in 5 seconds.",
        "icon": "evo-ward"
      },
      {
        "name": "Backlash",
        "baseId": "Aegis",
        "baseName": "Aegis",
        "baseCategory": "Support",
        "partnerId": "hole",
        "partnerName": "Black Hole",
        "branch": 2,
        "recipe": "Aegis Lv. 5 + Black Hole",
        "description": "Shield breaks unleash a large blast.",
        "icon": "alt-ward"
      }
    ]
  }
]

export const evolutions: Evolution[] = [
  {
    "name": "Blade Storm",
    "baseId": "Guardian Knives",
    "baseName": "Guardian Knives",
    "baseCategory": "Assault",
    "partnerId": "armour",
    "partnerName": "Armour Plate",
    "branch": 1,
    "recipe": "Guardian Knives Lv. 5 + Armour Plate",
    "description": "Two counter-rotating rings of blades.",
    "icon": "evo-knives"
  },
  {
    "name": "Thorn Halo",
    "baseId": "Guardian Knives",
    "baseName": "Guardian Knives",
    "baseCategory": "Assault",
    "partnerId": "thorn",
    "partnerName": "Thorn Guard",
    "branch": 2,
    "recipe": "Guardian Knives Lv. 5 + Thorn Guard",
    "description": "Knives launch a ring of spikes.",
    "icon": "alt-knives"
  },
  {
    "name": "Twin Drones",
    "baseId": "Drone",
    "baseName": "Drone",
    "baseCategory": "Assault",
    "partnerId": "belt",
    "partnerName": "Ammo Belt",
    "branch": 1,
    "recipe": "Drone Lv. 5 + Ammo Belt",
    "description": "Two drones fire lasers and rockets.",
    "icon": "evo-drone"
  },
  {
    "name": "Cryo Drone",
    "baseId": "Drone",
    "baseName": "Drone",
    "baseCategory": "Assault",
    "partnerId": "cell",
    "partnerName": "Cryo Cell",
    "branch": 2,
    "recipe": "Drone Lv. 5 + Cryo Cell",
    "description": "Drone fires freezing bursts.",
    "icon": "alt-drone"
  },
  {
    "name": "Thunder God",
    "baseId": "Lightning Strike",
    "baseName": "Lightning Strike",
    "baseCategory": "Assault",
    "partnerId": "scope",
    "partnerName": "Scope",
    "branch": 1,
    "recipe": "Lightning Strike Lv. 5 + Scope",
    "description": "Rapid triple lightning strikes.",
    "icon": "evo-lightning"
  },
  {
    "name": "Life Spark",
    "baseId": "Lightning Strike",
    "baseName": "Lightning Strike",
    "baseCategory": "Assault",
    "partnerId": "heart",
    "partnerName": "Vitality",
    "branch": 2,
    "recipe": "Lightning Strike Lv. 5 + Vitality",
    "description": "Arcs jump to foes and heal you.",
    "icon": "alt-lightning"
  },
  {
    "name": "Inferno",
    "baseId": "Molotov",
    "baseName": "Molotov",
    "baseCategory": "Assault",
    "partnerId": "fuel",
    "partnerName": "Fuel Can",
    "branch": 1,
    "recipe": "Molotov Lv. 5 + Fuel Can",
    "description": "Fire bottles turn into tornadoes.",
    "icon": "evo-molotov"
  },
  {
    "name": "Wildfire",
    "baseId": "Molotov",
    "baseName": "Molotov",
    "baseCategory": "Assault",
    "partnerId": "paint",
    "partnerName": "War Paint",
    "branch": 2,
    "recipe": "Molotov Lv. 5 + War Paint",
    "description": "Extra firebursts chase enemies.",
    "icon": "alt-molotov"
  },
  {
    "name": "Vortex Axe",
    "baseId": "Boomerang Axe",
    "baseName": "Boomerang Axe",
    "baseCategory": "Assault",
    "partnerId": "magnet",
    "partnerName": "Magnet",
    "branch": 1,
    "recipe": "Boomerang Axe Lv. 5 + Magnet",
    "description": "Twin axes pull crowds inward.",
    "icon": "evo-axe"
  },
  {
    "name": "Glacier Axe",
    "baseId": "Boomerang Axe",
    "baseName": "Boomerang Axe",
    "baseCategory": "Assault",
    "partnerId": "cell",
    "partnerName": "Cryo Cell",
    "branch": 2,
    "recipe": "Boomerang Axe Lv. 5 + Cryo Cell",
    "description": "Axes freeze foes and burst on impact.",
    "icon": "alt-axe"
  },
  {
    "name": "Barrage",
    "baseId": "Rocket Launcher",
    "baseName": "Rocket Launcher",
    "baseCategory": "Assault",
    "partnerId": "drink",
    "partnerName": "Energy Drink",
    "branch": 1,
    "recipe": "Rocket Launcher Lv. 5 + Energy Drink",
    "description": "Launch a storm of homing rockets.",
    "icon": "evo-rocket"
  },
  {
    "name": "Warhead",
    "baseId": "Rocket Launcher",
    "baseName": "Rocket Launcher",
    "baseCategory": "Assault",
    "partnerId": "paint",
    "partnerName": "War Paint",
    "branch": 2,
    "recipe": "Rocket Launcher Lv. 5 + War Paint",
    "description": "Add a heavy blast to each volley.",
    "icon": "alt-rocket"
  },
  {
    "name": "Safe Zone",
    "baseId": "Force Field",
    "baseName": "Force Field",
    "baseCategory": "Assault",
    "partnerId": "ward",
    "partnerName": "Aegis",
    "branch": 1,
    "recipe": "Force Field Lv. 5 + Aegis",
    "description": "Absorb a hit every 8 seconds.",
    "icon": "evo-field"
  },
  {
    "name": "Shock Dome",
    "baseId": "Force Field",
    "baseName": "Force Field",
    "baseCategory": "Assault",
    "partnerId": "thorn",
    "partnerName": "Thorn Guard",
    "branch": 2,
    "recipe": "Force Field Lv. 5 + Thorn Guard",
    "description": "Push foes away with damaging pulses.",
    "icon": "alt-field"
  },
  {
    "name": "Double Tap",
    "baseId": "Shotgun",
    "baseName": "Shotgun",
    "baseCategory": "Assault",
    "partnerId": "belt",
    "partnerName": "Ammo Belt",
    "branch": 1,
    "recipe": "Shotgun Lv. 5 + Ammo Belt",
    "description": "Fire a second spread after each shot.",
    "icon": "evo-shotgun"
  },
  {
    "name": "Dead Centre",
    "baseId": "Shotgun",
    "baseName": "Shotgun",
    "baseCategory": "Assault",
    "partnerId": "scope",
    "partnerName": "Scope",
    "branch": 2,
    "recipe": "Shotgun Lv. 5 + Scope",
    "description": "Tighter spread, +55% pellet damage.",
    "icon": "alt-shotgun"
  },
  {
    "name": "Sunfall",
    "baseId": "Orbital Laser",
    "baseName": "Orbital Laser",
    "baseCategory": "Assault",
    "partnerId": "medkit",
    "partnerName": "Medkit",
    "branch": 1,
    "recipe": "Orbital Laser Lv. 5 + Medkit",
    "description": "A sweeping column burns enemies.",
    "icon": "evo-laser"
  },
  {
    "name": "Starfall",
    "baseId": "Orbital Laser",
    "baseName": "Orbital Laser",
    "baseCategory": "Assault",
    "partnerId": "notes",
    "partnerName": "Field Notes",
    "branch": 2,
    "recipe": "Orbital Laser Lv. 5 + Field Notes",
    "description": "Extra beams hit two nearby targets.",
    "icon": "alt-laser"
  },
  {
    "name": "Bullet Hell",
    "baseId": "Minigun",
    "baseName": "Minigun",
    "baseCategory": "Assault",
    "partnerId": "belt",
    "partnerName": "Ammo Belt",
    "branch": 1,
    "recipe": "Minigun Lv. 5 + Ammo Belt",
    "description": "A wider, faster cone of fire.",
    "icon": "evo-minigun"
  },
  {
    "name": "Railstorm",
    "baseId": "Minigun",
    "baseName": "Minigun",
    "baseCategory": "Assault",
    "partnerId": "scope",
    "partnerName": "Scope",
    "branch": 2,
    "recipe": "Minigun Lv. 5 + Scope",
    "description": "Add piercing bursts to the spray.",
    "icon": "alt-minigun"
  },
  {
    "name": "Event Horizon",
    "baseId": "Black Hole",
    "baseName": "Black Hole",
    "baseCategory": "Assault",
    "partnerId": "magnet",
    "partnerName": "Magnet",
    "branch": 1,
    "recipe": "Black Hole Lv. 5 + Magnet",
    "description": "A bigger vortex with a heavy blast.",
    "icon": "evo-hole"
  },
  {
    "name": "Void Armour",
    "baseId": "Black Hole",
    "baseName": "Black Hole",
    "baseCategory": "Assault",
    "partnerId": "ward",
    "partnerName": "Aegis",
    "branch": 2,
    "recipe": "Black Hole Lv. 5 + Aegis",
    "description": "Pulse damage and refresh a shield.",
    "icon": "alt-hole"
  },
  {
    "name": "Twin Lance",
    "baseId": "Rail Lance",
    "baseName": "Rail Lance",
    "baseCategory": "Assault",
    "partnerId": "scope",
    "partnerName": "Scope",
    "branch": 1,
    "recipe": "Rail Lance Lv. 5 + Scope",
    "description": "Fire two overlapping piercing rays.",
    "icon": "evo-rail"
  },
  {
    "name": "Polar Rail",
    "baseId": "Rail Lance",
    "baseName": "Rail Lance",
    "baseCategory": "Assault",
    "partnerId": "cell",
    "partnerName": "Cryo Cell",
    "branch": 2,
    "recipe": "Rail Lance Lv. 5 + Cryo Cell",
    "description": "Freeze a broad line of enemies.",
    "icon": "alt-rail"
  },
  {
    "name": "Ice Age",
    "baseId": "Frost Nova",
    "baseName": "Frost Nova",
    "baseCategory": "Assault",
    "partnerId": "fuel",
    "partnerName": "Fuel Can",
    "branch": 1,
    "recipe": "Frost Nova Lv. 5 + Fuel Can",
    "description": "A larger nova freezes enemies solid.",
    "icon": "evo-frost"
  },
  {
    "name": "Winter Bloom",
    "baseId": "Frost Nova",
    "baseName": "Frost Nova",
    "baseCategory": "Assault",
    "partnerId": "heart",
    "partnerName": "Vitality",
    "branch": 2,
    "recipe": "Frost Nova Lv. 5 + Vitality",
    "description": "Pulses heal you and deal triple damage.",
    "icon": "alt-frost"
  },
  {
    "name": "Shrapnel",
    "baseId": "Blast Mine",
    "baseName": "Blast Mine",
    "baseCategory": "Assault",
    "partnerId": "thorn",
    "partnerName": "Thorn Guard",
    "branch": 1,
    "recipe": "Blast Mine Lv. 5 + Thorn Guard",
    "description": "Mines fire spikes in every direction.",
    "icon": "evo-mine"
  },
  {
    "name": "Aftershock",
    "baseId": "Blast Mine",
    "baseName": "Blast Mine",
    "baseCategory": "Assault",
    "partnerId": "fuel",
    "partnerName": "Fuel Can",
    "branch": 2,
    "recipe": "Blast Mine Lv. 5 + Fuel Can",
    "description": "A delayed second blast hits a wider area.",
    "icon": "alt-mine"
  },
  {
    "name": "Rebound",
    "baseId": "Chain Disc",
    "baseName": "Chain Disc",
    "baseCategory": "Assault",
    "partnerId": "drink",
    "partnerName": "Energy Drink",
    "branch": 1,
    "recipe": "Chain Disc Lv. 5 + Energy Drink",
    "description": "The disc retraces every bounce.",
    "icon": "evo-disc"
  },
  {
    "name": "Arc Disc",
    "baseId": "Chain Disc",
    "baseName": "Chain Disc",
    "baseCategory": "Assault",
    "partnerId": "notes",
    "partnerName": "Field Notes",
    "branch": 2,
    "recipe": "Chain Disc Lv. 5 + Field Notes",
    "description": "Each bounce shocks nearby enemies.",
    "icon": "alt-disc"
  },
  {
    "name": "Quake",
    "baseId": "Sky Hammer",
    "baseName": "Sky Hammer",
    "baseCategory": "Assault",
    "partnerId": "paint",
    "partnerName": "War Paint",
    "branch": 1,
    "recipe": "Sky Hammer Lv. 5 + War Paint",
    "description": "Split the impact into three slams.",
    "icon": "evo-hammer"
  },
  {
    "name": "Anvil",
    "baseId": "Sky Hammer",
    "baseName": "Sky Hammer",
    "baseCategory": "Assault",
    "partnerId": "armour",
    "partnerName": "Armour Plate",
    "branch": 2,
    "recipe": "Sky Hammer Lv. 5 + Armour Plate",
    "description": "Double impact damage and stun foes.",
    "icon": "alt-hammer"
  },
  {
    "name": "Soul Harvest",
    "baseId": "Spirit Wisps",
    "baseName": "Spirit Wisps",
    "baseCategory": "Assault",
    "partnerId": "medkit",
    "partnerName": "Medkit",
    "branch": 1,
    "recipe": "Spirit Wisps Lv. 5 + Medkit",
    "description": "Each swarm heals you on impact.",
    "icon": "evo-wisp"
  },
  {
    "name": "Spirit Storm",
    "baseId": "Spirit Wisps",
    "baseName": "Spirit Wisps",
    "baseCategory": "Assault",
    "partnerId": "notes",
    "partnerName": "Field Notes",
    "branch": 2,
    "recipe": "Spirit Wisps Lv. 5 + Field Notes",
    "description": "Double the number of hunting wisps.",
    "icon": "alt-wisp"
  },
  {
    "name": "Overdrive",
    "baseId": "Ammo Belt",
    "baseName": "Ammo Belt",
    "baseCategory": "Support",
    "partnerId": "drone",
    "partnerName": "Drone",
    "branch": 1,
    "recipe": "Ammo Belt Lv. 5 + Drone",
    "description": "Another 35% gun fire rate.",
    "icon": "evo-belt"
  },
  {
    "name": "Tracer Belt",
    "baseId": "Ammo Belt",
    "baseName": "Ammo Belt",
    "baseCategory": "Support",
    "partnerId": "shotgun",
    "partnerName": "Shotgun",
    "branch": 2,
    "recipe": "Ammo Belt Lv. 5 + Shotgun",
    "description": "Add a piercing tracer to each volley.",
    "icon": "alt-belt"
  },
  {
    "name": "Bulwark",
    "baseId": "Armour Plate",
    "baseName": "Armour Plate",
    "baseCategory": "Support",
    "partnerId": "knives",
    "partnerName": "Guardian Knives",
    "branch": 1,
    "recipe": "Armour Plate Lv. 5 + Guardian Knives",
    "description": "Extra 12% block and 30 HP.",
    "icon": "evo-armour"
  },
  {
    "name": "Iron Echo",
    "baseId": "Armour Plate",
    "baseName": "Armour Plate",
    "baseCategory": "Support",
    "partnerId": "hammer",
    "partnerName": "Sky Hammer",
    "branch": 2,
    "recipe": "Armour Plate Lv. 5 + Sky Hammer",
    "description": "Take a hit to unleash a shockwave.",
    "icon": "alt-armour"
  },
  {
    "name": "Afterburn",
    "baseId": "Energy Drink",
    "baseName": "Energy Drink",
    "baseCategory": "Support",
    "partnerId": "rocket",
    "partnerName": "Rocket Launcher",
    "branch": 1,
    "recipe": "Energy Drink Lv. 5 + Rocket Launcher",
    "description": "Leave fiery blasts as you move.",
    "icon": "evo-drink"
  },
  {
    "name": "Quickstep",
    "baseId": "Energy Drink",
    "baseName": "Energy Drink",
    "baseCategory": "Support",
    "partnerId": "disc",
    "partnerName": "Chain Disc",
    "branch": 2,
    "recipe": "Energy Drink Lv. 5 + Chain Disc",
    "description": "Move 14% faster and recover after hits.",
    "icon": "alt-drink"
  },
  {
    "name": "Life Draw",
    "baseId": "Magnet",
    "baseName": "Magnet",
    "baseCategory": "Support",
    "partnerId": "axe",
    "partnerName": "Boomerang Axe",
    "branch": 1,
    "recipe": "Magnet Lv. 5 + Boomerang Axe",
    "description": "Heal 1 HP per 4 crystals.",
    "icon": "evo-magnet"
  },
  {
    "name": "Gravity Well",
    "baseId": "Magnet",
    "baseName": "Magnet",
    "baseCategory": "Support",
    "partnerId": "hole",
    "partnerName": "Black Hole",
    "branch": 2,
    "recipe": "Magnet Lv. 5 + Black Hole",
    "description": "Pull in foes and crush them.",
    "icon": "alt-magnet"
  },
  {
    "name": "Sun Balm",
    "baseId": "Medkit",
    "baseName": "Medkit",
    "baseCategory": "Support",
    "partnerId": "laser",
    "partnerName": "Orbital Laser",
    "branch": 1,
    "recipe": "Medkit Lv. 5 + Orbital Laser",
    "description": "Regenerate 3 more HP per second.",
    "icon": "evo-medkit"
  },
  {
    "name": "Second Life",
    "baseId": "Medkit",
    "baseName": "Medkit",
    "baseCategory": "Support",
    "partnerId": "wisp",
    "partnerName": "Spirit Wisps",
    "branch": 2,
    "recipe": "Medkit Lv. 5 + Spirit Wisps",
    "description": "Survive one fatal hit at 40% HP.",
    "icon": "alt-medkit"
  },
  {
    "name": "Bullseye",
    "baseId": "Scope",
    "baseName": "Scope",
    "baseCategory": "Support",
    "partnerId": "lightning",
    "partnerName": "Lightning Strike",
    "branch": 1,
    "recipe": "Scope Lv. 5 + Lightning Strike",
    "description": "Critical shots deal triple damage.",
    "icon": "evo-scope"
  },
  {
    "name": "Executioner",
    "baseId": "Scope",
    "baseName": "Scope",
    "baseCategory": "Support",
    "partnerId": "rail",
    "partnerName": "Rail Lance",
    "branch": 2,
    "recipe": "Scope Lv. 5 + Rail Lance",
    "description": "Hit harder below 35% enemy HP.",
    "icon": "alt-scope"
  },
  {
    "name": "Heatwave",
    "baseId": "Fuel Can",
    "baseName": "Fuel Can",
    "baseCategory": "Support",
    "partnerId": "molotov",
    "partnerName": "Molotov",
    "branch": 1,
    "recipe": "Fuel Can Lv. 5 + Molotov",
    "description": "Burn nearby enemies every second.",
    "icon": "evo-fuel"
  },
  {
    "name": "Long Fuse",
    "baseId": "Fuel Can",
    "baseName": "Fuel Can",
    "baseCategory": "Support",
    "partnerId": "mine",
    "partnerName": "Blast Mine",
    "branch": 2,
    "recipe": "Fuel Can Lv. 5 + Blast Mine",
    "description": "Increase blast areas and duration.",
    "icon": "alt-fuel"
  },
  {
    "name": "Frenzy",
    "baseId": "War Paint",
    "baseName": "War Paint",
    "baseCategory": "Support",
    "partnerId": "minigun",
    "partnerName": "Minigun",
    "branch": 1,
    "recipe": "War Paint Lv. 5 + Minigun",
    "description": "Extra 45% damage under half HP.",
    "icon": "evo-paint"
  },
  {
    "name": "Titan",
    "baseId": "War Paint",
    "baseName": "War Paint",
    "baseCategory": "Support",
    "partnerId": "hammer",
    "partnerName": "Sky Hammer",
    "branch": 2,
    "recipe": "War Paint Lv. 5 + Sky Hammer",
    "description": "Deal 40% more to bosses and elites.",
    "icon": "alt-paint"
  },
  {
    "name": "Permafrost",
    "baseId": "Vitality",
    "baseName": "Vitality",
    "baseCategory": "Support",
    "partnerId": "frost",
    "partnerName": "Frost Nova",
    "branch": 1,
    "recipe": "Vitality Lv. 5 + Frost Nova",
    "description": "Gain 60 HP and heal 60 now.",
    "icon": "evo-heart"
  },
  {
    "name": "Lifeblood",
    "baseId": "Vitality",
    "baseName": "Vitality",
    "baseCategory": "Support",
    "partnerId": "wisp",
    "partnerName": "Spirit Wisps",
    "branch": 2,
    "recipe": "Vitality Lv. 5 + Spirit Wisps",
    "description": "Heal 2 HP every 3 kills.",
    "icon": "alt-heart"
  },
  {
    "name": "Supercool",
    "baseId": "Cryo Cell",
    "baseName": "Cryo Cell",
    "baseCategory": "Support",
    "partnerId": "rail",
    "partnerName": "Rail Lance",
    "branch": 1,
    "recipe": "Cryo Cell Lv. 5 + Rail Lance",
    "description": "Another 30% assault cooldown speed.",
    "icon": "evo-cell"
  },
  {
    "name": "Snowblind",
    "baseId": "Cryo Cell",
    "baseName": "Cryo Cell",
    "baseCategory": "Support",
    "partnerId": "drone",
    "partnerName": "Drone",
    "branch": 2,
    "recipe": "Cryo Cell Lv. 5 + Drone",
    "description": "Chill nearby attackers every 3s.",
    "icon": "alt-cell"
  },
  {
    "name": "Tactician",
    "baseId": "Field Notes",
    "baseName": "Field Notes",
    "baseCategory": "Support",
    "partnerId": "disc",
    "partnerName": "Chain Disc",
    "branch": 1,
    "recipe": "Field Notes Lv. 5 + Chain Disc",
    "description": "Gain 2% damage per level, up to 50%.",
    "icon": "evo-notes"
  },
  {
    "name": "Scavenger",
    "baseId": "Field Notes",
    "baseName": "Field Notes",
    "baseCategory": "Support",
    "partnerId": "wisp",
    "partnerName": "Spirit Wisps",
    "branch": 2,
    "recipe": "Field Notes Lv. 5 + Spirit Wisps",
    "description": "Get 25% more gold and heal on level-up.",
    "icon": "alt-notes"
  },
  {
    "name": "Briar Wall",
    "baseId": "Thorn Guard",
    "baseName": "Thorn Guard",
    "baseCategory": "Support",
    "partnerId": "mine",
    "partnerName": "Blast Mine",
    "branch": 1,
    "recipe": "Thorn Guard Lv. 5 + Blast Mine",
    "description": "Counterattacks hit twice as hard and stun.",
    "icon": "evo-thorn"
  },
  {
    "name": "Bloodthorn",
    "baseId": "Thorn Guard",
    "baseName": "Thorn Guard",
    "baseCategory": "Support",
    "partnerId": "knives",
    "partnerName": "Guardian Knives",
    "branch": 2,
    "recipe": "Thorn Guard Lv. 5 + Guardian Knives",
    "description": "Recover 6 HP when hit.",
    "icon": "alt-thorn"
  },
  {
    "name": "Bastion",
    "baseId": "Aegis",
    "baseName": "Aegis",
    "baseCategory": "Support",
    "partnerId": "field",
    "partnerName": "Force Field",
    "branch": 1,
    "recipe": "Aegis Lv. 5 + Force Field",
    "description": "Your shield recharges in 5 seconds.",
    "icon": "evo-ward"
  },
  {
    "name": "Backlash",
    "baseId": "Aegis",
    "baseName": "Aegis",
    "baseCategory": "Support",
    "partnerId": "hole",
    "partnerName": "Black Hole",
    "branch": 2,
    "recipe": "Aegis Lv. 5 + Black Hole",
    "description": "Shield breaks unleash a large blast.",
    "icon": "alt-ward"
  }
]

export const allAbilities: Ability[] = [...assaultAbilities, ...supportAbilities]
