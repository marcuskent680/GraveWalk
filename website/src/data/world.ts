/** Campaign regions, routes, chapters, and the 16 final bosses. */
export interface ZoneChapter {
  number: number
  name: string
  route: string
  difficulty: number
}

export interface PlayableRegion {
  id: string
  name: string
  inGameName: string
  status: "available"
  zones: string[]
  chaptersCount: number
  artFile: string
  art: string
  chapterMin: number
  chapterMax: number
  chapters: ZoneChapter[]
}

export interface ConceptRegion {
  id: string
  name: string
  status: "concept"
  description: string
  artFile: string
  art: string
}

export interface CampaignChapter {
  number: number
  name: string
  environment: string
  difficulty: number
}

export interface CampaignRoute {
  index: number
  title: string
  accentHue: string
  chapters: CampaignChapter[]
}

export interface BossAttack {
  id: string
  name: string
}

export interface Boss {
  index: number
  id: number
  name: string
  motif: string
  primaryColor: string
  accentColor: string
  attacks: BossAttack[]
  tacticTip: string
  portraitArt: string | null
  portrait: string | null
}

export const playableRegions: PlayableRegion[] = [
  {
    "id": "forest",
    "name": "Evergreen Forests",
    "inGameName": "Forest",
    "status": "available",
    "zones": [
      "Open Clearing",
      "Pine Grove",
      "Fallen Logs",
      "Mossy Boulders",
      "Leaf Hollow",
      "Muddy Track",
      "Stump Circle",
      "Abandoned Camp",
      "Dry Creek",
      "Ruined Cabin",
      "Oak Stand",
      "Overgrown Wreck"
    ],
    "chaptersCount": 38,
    "artFile": "region-forest.png",
    "art": "/art/region-forest.webp",
    "chapterMin": 1,
    "chapterMax": 100,
    "chapters": [
      {
        "number": 1,
        "name": "Pine Break",
        "route": "First Light",
        "difficulty": 1
      },
      {
        "number": 2,
        "name": "Deadwood",
        "route": "First Light",
        "difficulty": 1.83
      },
      {
        "number": 7,
        "name": "Ash Grove",
        "route": "First Light",
        "difficulty": 5.25
      },
      {
        "number": 8,
        "name": "Vinefall",
        "route": "First Light",
        "difficulty": 5.36
      },
      {
        "number": 11,
        "name": "Ivy Steps",
        "route": "Briar Vale",
        "difficulty": 5.67
      },
      {
        "number": 12,
        "name": "Rustwood",
        "route": "Briar Vale",
        "difficulty": 5.78
      },
      {
        "number": 13,
        "name": "Fern Hollow",
        "route": "Briar Vale",
        "difficulty": 5.88
      },
      {
        "number": 18,
        "name": "Red Mill",
        "route": "Briar Vale",
        "difficulty": 6.41
      },
      {
        "number": 19,
        "name": "The Orchard",
        "route": "Briar Vale",
        "difficulty": 6.51
      },
      {
        "number": 20,
        "name": "Briar Hall",
        "route": "Briar Vale",
        "difficulty": 6.62
      },
      {
        "number": 24,
        "name": "Fir Line",
        "route": "The Long Frost",
        "difficulty": 7.04
      },
      {
        "number": 25,
        "name": "Cold Creek",
        "route": "The Long Frost",
        "difficulty": 7.14
      },
      {
        "number": 34,
        "name": "Old Outpost",
        "route": "Saffron Reach",
        "difficulty": 8.09
      },
      {
        "number": 35,
        "name": "Shade Camp",
        "route": "Saffron Reach",
        "difficulty": 8.2
      },
      {
        "number": 41,
        "name": "Rustle Run",
        "route": "Whisper Wood",
        "difficulty": 8.82
      },
      {
        "number": 42,
        "name": "Oak Stand",
        "route": "Whisper Wood",
        "difficulty": 8.93
      },
      {
        "number": 43,
        "name": "Briar Wall",
        "route": "Whisper Wood",
        "difficulty": 9.04
      },
      {
        "number": 44,
        "name": "Autumn Path",
        "route": "Whisper Wood",
        "difficulty": 9.14
      },
      {
        "number": 47,
        "name": "Moth Hills",
        "route": "Whisper Wood",
        "difficulty": 9.45
      },
      {
        "number": 49,
        "name": "Red Hollow",
        "route": "Whisper Wood",
        "difficulty": 9.66
      },
      {
        "number": 50,
        "name": "Green Chapel",
        "route": "Whisper Wood",
        "difficulty": 9.77
      },
      {
        "number": 53,
        "name": "Rook Wood",
        "route": "Shattered Sky",
        "difficulty": 10.08
      },
      {
        "number": 54,
        "name": "Hidden Hut",
        "route": "Shattered Sky",
        "difficulty": 10.19
      },
      {
        "number": 63,
        "name": "Ember Trail",
        "route": "The Red March",
        "difficulty": 11.13
      },
      {
        "number": 65,
        "name": "Cinder Oaks",
        "route": "The Red March",
        "difficulty": 11.34
      },
      {
        "number": 66,
        "name": "Fern Ruins",
        "route": "The Red March",
        "difficulty": 11.45
      },
      {
        "number": 70,
        "name": "Scarlet Gate",
        "route": "The Red March",
        "difficulty": 11.87
      },
      {
        "number": 71,
        "name": "Old Wall",
        "route": "Lost Kingdom",
        "difficulty": 11.97
      },
      {
        "number": 76,
        "name": "Silent Bell",
        "route": "Lost Kingdom",
        "difficulty": 12.5
      },
      {
        "number": 77,
        "name": "Lost Garden",
        "route": "Lost Kingdom",
        "difficulty": 12.61
      },
      {
        "number": 78,
        "name": "Inner Court",
        "route": "Lost Kingdom",
        "difficulty": 12.71
      },
      {
        "number": 81,
        "name": "Moonrise",
        "route": "Starless Wilds",
        "difficulty": 13.02
      },
      {
        "number": 83,
        "name": "Dark Woods",
        "route": "Starless Wilds",
        "difficulty": 13.23
      },
      {
        "number": 87,
        "name": "Owl Grove",
        "route": "Starless Wilds",
        "difficulty": 13.65
      },
      {
        "number": 88,
        "name": "Wild Steps",
        "route": "Starless Wilds",
        "difficulty": 13.76
      },
      {
        "number": 94,
        "name": "Greywood",
        "route": "Final Passage",
        "difficulty": 14.39
      },
      {
        "number": 95,
        "name": "Split Oak",
        "route": "Final Passage",
        "difficulty": 14.49
      },
      {
        "number": 100,
        "name": "Last Light",
        "route": "Final Passage",
        "difficulty": 15.02
      }
    ]
  },
  {
    "id": "ice",
    "name": "Frozen Wilderness",
    "inGameName": "Ice Plains",
    "status": "available",
    "zones": [
      "Snowfield",
      "Ice Pine Wood",
      "Crystal Field",
      "Frozen Boulders",
      "Deadwood",
      "Slick Ford",
      "Ice Ring",
      "Abandoned Rig",
      "Glacier Cut",
      "Ruined Shelter",
      "White Wood",
      "Buried Truck"
    ],
    "chaptersCount": 31,
    "artFile": "region-frozen.png",
    "art": "/art/region-frozen.webp",
    "chapterMin": 3,
    "chapterMax": 99,
    "chapters": [
      {
        "number": 3,
        "name": "Frozen Mile",
        "route": "First Light",
        "difficulty": 2.66
      },
      {
        "number": 4,
        "name": "Whiteout",
        "route": "First Light",
        "difficulty": 3.49
      },
      {
        "number": 9,
        "name": "Icebridge",
        "route": "First Light",
        "difficulty": 5.46
      },
      {
        "number": 14,
        "name": "Frozen Ford",
        "route": "Briar Vale",
        "difficulty": 5.99
      },
      {
        "number": 15,
        "name": "Blue Chasm",
        "route": "Briar Vale",
        "difficulty": 6.09
      },
      {
        "number": 21,
        "name": "Frost Hollow",
        "route": "The Long Frost",
        "difficulty": 6.72
      },
      {
        "number": 22,
        "name": "Still Lake",
        "route": "The Long Frost",
        "difficulty": 6.83
      },
      {
        "number": 23,
        "name": "Ice Needles",
        "route": "The Long Frost",
        "difficulty": 6.93
      },
      {
        "number": 26,
        "name": "Snowdrift",
        "route": "The Long Frost",
        "difficulty": 7.25
      },
      {
        "number": 27,
        "name": "Wolf Pass",
        "route": "The Long Frost",
        "difficulty": 7.35
      },
      {
        "number": 28,
        "name": "Floe Road",
        "route": "The Long Frost",
        "difficulty": 7.46
      },
      {
        "number": 29,
        "name": "North Reach",
        "route": "The Long Frost",
        "difficulty": 7.56
      },
      {
        "number": 37,
        "name": "Glass Ridge",
        "route": "Saffron Reach",
        "difficulty": 8.4
      },
      {
        "number": 45,
        "name": "Cold Pines",
        "route": "Whisper Wood",
        "difficulty": 9.24
      },
      {
        "number": 46,
        "name": "Fog Fen",
        "route": "Whisper Wood",
        "difficulty": 9.35
      },
      {
        "number": 51,
        "name": "High Shelf",
        "route": "Shattered Sky",
        "difficulty": 9.88
      },
      {
        "number": 52,
        "name": "Hailstone",
        "route": "Shattered Sky",
        "difficulty": 9.98
      },
      {
        "number": 55,
        "name": "Thin Ice",
        "route": "Shattered Sky",
        "difficulty": 10.29
      },
      {
        "number": 58,
        "name": "Lake of Stars",
        "route": "Shattered Sky",
        "difficulty": 10.61
      },
      {
        "number": 59,
        "name": "Split Peak",
        "route": "Shattered Sky",
        "difficulty": 10.71
      },
      {
        "number": 60,
        "name": "Frost Crown",
        "route": "Shattered Sky",
        "difficulty": 10.82
      },
      {
        "number": 73,
        "name": "The Rampart",
        "route": "Lost Kingdom",
        "difficulty": 12.18
      },
      {
        "number": 74,
        "name": "Pale Moat",
        "route": "Lost Kingdom",
        "difficulty": 12.29
      },
      {
        "number": 80,
        "name": "Stone Throne",
        "route": "Lost Kingdom",
        "difficulty": 12.92
      },
      {
        "number": 82,
        "name": "Star Lake",
        "route": "Starless Wilds",
        "difficulty": 13.13
      },
      {
        "number": 84,
        "name": "Dusk Pass",
        "route": "Starless Wilds",
        "difficulty": 13.34
      },
      {
        "number": 89,
        "name": "Lunar Peak",
        "route": "Starless Wilds",
        "difficulty": 13.86
      },
      {
        "number": 90,
        "name": "Midnight",
        "route": "Starless Wilds",
        "difficulty": 13.97
      },
      {
        "number": 93,
        "name": "Deep Chill",
        "route": "Final Passage",
        "difficulty": 14.29
      },
      {
        "number": 96,
        "name": "Final Frost",
        "route": "Final Passage",
        "difficulty": 14.6
      },
      {
        "number": 99,
        "name": "Ghost Lake",
        "route": "Final Passage",
        "difficulty": 14.91
      }
    ]
  },
  {
    "id": "desert",
    "name": "Desert Wastelands",
    "inGameName": "Desert",
    "status": "available",
    "zones": [
      "Open Dunes",
      "Saguaro Stand",
      "Rock Field",
      "Bone Scatter",
      "Scrub Hollow",
      "Dust Track",
      "Stone Circle",
      "Dry Camp",
      "Wash Ford",
      "Ruined Walls",
      "Cactus Grove",
      "Wrecked Car"
    ],
    "chaptersCount": 31,
    "artFile": "region-desert.png",
    "art": "/art/region-desert.webp",
    "chapterMin": 5,
    "chapterMax": 98,
    "chapters": [
      {
        "number": 5,
        "name": "Dust Road",
        "route": "First Light",
        "difficulty": 4.32
      },
      {
        "number": 6,
        "name": "Sun Grave",
        "route": "First Light",
        "difficulty": 5.15
      },
      {
        "number": 10,
        "name": "Brass Gate",
        "route": "First Light",
        "difficulty": 5.57
      },
      {
        "number": 16,
        "name": "Dry River",
        "route": "Briar Vale",
        "difficulty": 6.2
      },
      {
        "number": 17,
        "name": "Ash Pit",
        "route": "Briar Vale",
        "difficulty": 6.3
      },
      {
        "number": 30,
        "name": "Thaw Ridge",
        "route": "The Long Frost",
        "difficulty": 7.67
      },
      {
        "number": 31,
        "name": "Salt Track",
        "route": "Saffron Reach",
        "difficulty": 7.77
      },
      {
        "number": 32,
        "name": "High Noon",
        "route": "Saffron Reach",
        "difficulty": 7.88
      },
      {
        "number": 33,
        "name": "Lost Wells",
        "route": "Saffron Reach",
        "difficulty": 7.98
      },
      {
        "number": 36,
        "name": "Dune Sea",
        "route": "Saffron Reach",
        "difficulty": 8.3
      },
      {
        "number": 38,
        "name": "Sun Temple",
        "route": "Saffron Reach",
        "difficulty": 8.51
      },
      {
        "number": 39,
        "name": "Tomb Road",
        "route": "Saffron Reach",
        "difficulty": 8.61
      },
      {
        "number": 40,
        "name": "Amber Keep",
        "route": "Saffron Reach",
        "difficulty": 8.72
      },
      {
        "number": 48,
        "name": "Dry Thorns",
        "route": "Whisper Wood",
        "difficulty": 9.56
      },
      {
        "number": 56,
        "name": "Crack Valley",
        "route": "Shattered Sky",
        "difficulty": 10.4
      },
      {
        "number": 57,
        "name": "Sunrift",
        "route": "Shattered Sky",
        "difficulty": 10.5
      },
      {
        "number": 61,
        "name": "Scorch Road",
        "route": "The Red March",
        "difficulty": 10.92
      },
      {
        "number": 62,
        "name": "Dried Basin",
        "route": "The Red March",
        "difficulty": 11.03
      },
      {
        "number": 64,
        "name": "Wildfire",
        "route": "The Red March",
        "difficulty": 11.24
      },
      {
        "number": 67,
        "name": "Dust Devil",
        "route": "The Red March",
        "difficulty": 11.55
      },
      {
        "number": 68,
        "name": "Copper Mine",
        "route": "The Red March",
        "difficulty": 11.66
      },
      {
        "number": 69,
        "name": "Torch Pass",
        "route": "The Red March",
        "difficulty": 11.76
      },
      {
        "number": 72,
        "name": "Broken Arch",
        "route": "Lost Kingdom",
        "difficulty": 12.08
      },
      {
        "number": 75,
        "name": "King’s Well",
        "route": "Lost Kingdom",
        "difficulty": 12.39
      },
      {
        "number": 79,
        "name": "Royal Tomb",
        "route": "Lost Kingdom",
        "difficulty": 12.81
      },
      {
        "number": 85,
        "name": "Burnt Sands",
        "route": "Starless Wilds",
        "difficulty": 13.45
      },
      {
        "number": 86,
        "name": "Dawn Trail",
        "route": "Starless Wilds",
        "difficulty": 13.55
      },
      {
        "number": 91,
        "name": "Empty Road",
        "route": "Final Passage",
        "difficulty": 14.07
      },
      {
        "number": 92,
        "name": "Last Oasis",
        "route": "Final Passage",
        "difficulty": 14.18
      },
      {
        "number": 97,
        "name": "The Caldera",
        "route": "Final Passage",
        "difficulty": 14.7
      },
      {
        "number": 98,
        "name": "No Return",
        "route": "Final Passage",
        "difficulty": 14.81
      }
    ]
  }
]

export const conceptRegions: ConceptRegion[] = [
  {
    "id": "ruins",
    "name": "Overgrown Ruins",
    "status": "concept",
    "description": "Collapsed city skyline reclaimed by emerald vines and glowing fissures.",
    "artFile": "region-ruins.png",
    "art": "/art/region-ruins.webp"
  },
  {
    "id": "volcanic",
    "name": "Volcanic Wastes",
    "status": "concept",
    "description": "Jagged obsidian cliffs, apocalypse-orange lava rivers, and drifting ash embers.",
    "artFile": "region-volcanic.png",
    "art": "/art/region-volcanic.webp"
  },
  {
    "id": "haunted",
    "name": "Haunted Kingdom",
    "status": "concept",
    "description": "Gothic ruined castles shrouded in epic-purple mist and spirit wisps.",
    "artFile": "region-haunted.png",
    "art": "/art/region-haunted.webp"
  }
]

export const campaignRoutes: CampaignRoute[] = [
  {
    "index": 0,
    "title": "First Light",
    "accentHue": "#ffab65",
    "chapters": [
      {
        "number": 1,
        "name": "Pine Break",
        "environment": "forest",
        "difficulty": 1
      },
      {
        "number": 2,
        "name": "Deadwood",
        "environment": "forest",
        "difficulty": 1.83
      },
      {
        "number": 3,
        "name": "Frozen Mile",
        "environment": "ice",
        "difficulty": 2.66
      },
      {
        "number": 4,
        "name": "Whiteout",
        "environment": "ice",
        "difficulty": 3.49
      },
      {
        "number": 5,
        "name": "Dust Road",
        "environment": "desert",
        "difficulty": 4.32
      },
      {
        "number": 6,
        "name": "Sun Grave",
        "environment": "desert",
        "difficulty": 5.15
      },
      {
        "number": 7,
        "name": "Ash Grove",
        "environment": "forest",
        "difficulty": 5.25
      },
      {
        "number": 8,
        "name": "Vinefall",
        "environment": "forest",
        "difficulty": 5.36
      },
      {
        "number": 9,
        "name": "Icebridge",
        "environment": "ice",
        "difficulty": 5.46
      },
      {
        "number": 10,
        "name": "Brass Gate",
        "environment": "desert",
        "difficulty": 5.57
      }
    ]
  },
  {
    "index": 1,
    "title": "Briar Vale",
    "accentHue": "#8ef097",
    "chapters": [
      {
        "number": 11,
        "name": "Ivy Steps",
        "environment": "forest",
        "difficulty": 5.67
      },
      {
        "number": 12,
        "name": "Rustwood",
        "environment": "forest",
        "difficulty": 5.78
      },
      {
        "number": 13,
        "name": "Fern Hollow",
        "environment": "forest",
        "difficulty": 5.88
      },
      {
        "number": 14,
        "name": "Frozen Ford",
        "environment": "ice",
        "difficulty": 5.99
      },
      {
        "number": 15,
        "name": "Blue Chasm",
        "environment": "ice",
        "difficulty": 6.09
      },
      {
        "number": 16,
        "name": "Dry River",
        "environment": "desert",
        "difficulty": 6.2
      },
      {
        "number": 17,
        "name": "Ash Pit",
        "environment": "desert",
        "difficulty": 6.3
      },
      {
        "number": 18,
        "name": "Red Mill",
        "environment": "forest",
        "difficulty": 6.41
      },
      {
        "number": 19,
        "name": "The Orchard",
        "environment": "forest",
        "difficulty": 6.51
      },
      {
        "number": 20,
        "name": "Briar Hall",
        "environment": "forest",
        "difficulty": 6.62
      }
    ]
  },
  {
    "index": 2,
    "title": "The Long Frost",
    "accentHue": "#97e4ff",
    "chapters": [
      {
        "number": 21,
        "name": "Frost Hollow",
        "environment": "ice",
        "difficulty": 6.72
      },
      {
        "number": 22,
        "name": "Still Lake",
        "environment": "ice",
        "difficulty": 6.83
      },
      {
        "number": 23,
        "name": "Ice Needles",
        "environment": "ice",
        "difficulty": 6.93
      },
      {
        "number": 24,
        "name": "Fir Line",
        "environment": "forest",
        "difficulty": 7.04
      },
      {
        "number": 25,
        "name": "Cold Creek",
        "environment": "forest",
        "difficulty": 7.14
      },
      {
        "number": 26,
        "name": "Snowdrift",
        "environment": "ice",
        "difficulty": 7.25
      },
      {
        "number": 27,
        "name": "Wolf Pass",
        "environment": "ice",
        "difficulty": 7.35
      },
      {
        "number": 28,
        "name": "Floe Road",
        "environment": "ice",
        "difficulty": 7.46
      },
      {
        "number": 29,
        "name": "North Reach",
        "environment": "ice",
        "difficulty": 7.56
      },
      {
        "number": 30,
        "name": "Thaw Ridge",
        "environment": "desert",
        "difficulty": 7.67
      }
    ]
  },
  {
    "index": 3,
    "title": "Saffron Reach",
    "accentHue": "#ffc467",
    "chapters": [
      {
        "number": 31,
        "name": "Salt Track",
        "environment": "desert",
        "difficulty": 7.77
      },
      {
        "number": 32,
        "name": "High Noon",
        "environment": "desert",
        "difficulty": 7.88
      },
      {
        "number": 33,
        "name": "Lost Wells",
        "environment": "desert",
        "difficulty": 7.98
      },
      {
        "number": 34,
        "name": "Old Outpost",
        "environment": "forest",
        "difficulty": 8.09
      },
      {
        "number": 35,
        "name": "Shade Camp",
        "environment": "forest",
        "difficulty": 8.2
      },
      {
        "number": 36,
        "name": "Dune Sea",
        "environment": "desert",
        "difficulty": 8.3
      },
      {
        "number": 37,
        "name": "Glass Ridge",
        "environment": "ice",
        "difficulty": 8.4
      },
      {
        "number": 38,
        "name": "Sun Temple",
        "environment": "desert",
        "difficulty": 8.51
      },
      {
        "number": 39,
        "name": "Tomb Road",
        "environment": "desert",
        "difficulty": 8.61
      },
      {
        "number": 40,
        "name": "Amber Keep",
        "environment": "desert",
        "difficulty": 8.72
      }
    ]
  },
  {
    "index": 4,
    "title": "Whisper Wood",
    "accentHue": "#d2a3ff",
    "chapters": [
      {
        "number": 41,
        "name": "Rustle Run",
        "environment": "forest",
        "difficulty": 8.82
      },
      {
        "number": 42,
        "name": "Oak Stand",
        "environment": "forest",
        "difficulty": 8.93
      },
      {
        "number": 43,
        "name": "Briar Wall",
        "environment": "forest",
        "difficulty": 9.04
      },
      {
        "number": 44,
        "name": "Autumn Path",
        "environment": "forest",
        "difficulty": 9.14
      },
      {
        "number": 45,
        "name": "Cold Pines",
        "environment": "ice",
        "difficulty": 9.24
      },
      {
        "number": 46,
        "name": "Fog Fen",
        "environment": "ice",
        "difficulty": 9.35
      },
      {
        "number": 47,
        "name": "Moth Hills",
        "environment": "forest",
        "difficulty": 9.45
      },
      {
        "number": 48,
        "name": "Dry Thorns",
        "environment": "desert",
        "difficulty": 9.56
      },
      {
        "number": 49,
        "name": "Red Hollow",
        "environment": "forest",
        "difficulty": 9.66
      },
      {
        "number": 50,
        "name": "Green Chapel",
        "environment": "forest",
        "difficulty": 9.77
      }
    ]
  },
  {
    "index": 5,
    "title": "Shattered Sky",
    "accentHue": "#88c4ff",
    "chapters": [
      {
        "number": 51,
        "name": "High Shelf",
        "environment": "ice",
        "difficulty": 9.88
      },
      {
        "number": 52,
        "name": "Hailstone",
        "environment": "ice",
        "difficulty": 9.98
      },
      {
        "number": 53,
        "name": "Rook Wood",
        "environment": "forest",
        "difficulty": 10.08
      },
      {
        "number": 54,
        "name": "Hidden Hut",
        "environment": "forest",
        "difficulty": 10.19
      },
      {
        "number": 55,
        "name": "Thin Ice",
        "environment": "ice",
        "difficulty": 10.29
      },
      {
        "number": 56,
        "name": "Crack Valley",
        "environment": "desert",
        "difficulty": 10.4
      },
      {
        "number": 57,
        "name": "Sunrift",
        "environment": "desert",
        "difficulty": 10.5
      },
      {
        "number": 58,
        "name": "Lake of Stars",
        "environment": "ice",
        "difficulty": 10.61
      },
      {
        "number": 59,
        "name": "Split Peak",
        "environment": "ice",
        "difficulty": 10.71
      },
      {
        "number": 60,
        "name": "Frost Crown",
        "environment": "ice",
        "difficulty": 10.82
      }
    ]
  },
  {
    "index": 6,
    "title": "The Red March",
    "accentHue": "#ff805d",
    "chapters": [
      {
        "number": 61,
        "name": "Scorch Road",
        "environment": "desert",
        "difficulty": 10.92
      },
      {
        "number": 62,
        "name": "Dried Basin",
        "environment": "desert",
        "difficulty": 11.03
      },
      {
        "number": 63,
        "name": "Ember Trail",
        "environment": "forest",
        "difficulty": 11.13
      },
      {
        "number": 64,
        "name": "Wildfire",
        "environment": "desert",
        "difficulty": 11.24
      },
      {
        "number": 65,
        "name": "Cinder Oaks",
        "environment": "forest",
        "difficulty": 11.34
      },
      {
        "number": 66,
        "name": "Fern Ruins",
        "environment": "forest",
        "difficulty": 11.45
      },
      {
        "number": 67,
        "name": "Dust Devil",
        "environment": "desert",
        "difficulty": 11.55
      },
      {
        "number": 68,
        "name": "Copper Mine",
        "environment": "desert",
        "difficulty": 11.66
      },
      {
        "number": 69,
        "name": "Torch Pass",
        "environment": "desert",
        "difficulty": 11.76
      },
      {
        "number": 70,
        "name": "Scarlet Gate",
        "environment": "forest",
        "difficulty": 11.87
      }
    ]
  },
  {
    "index": 7,
    "title": "Lost Kingdom",
    "accentHue": "#e2b2ed",
    "chapters": [
      {
        "number": 71,
        "name": "Old Wall",
        "environment": "forest",
        "difficulty": 11.97
      },
      {
        "number": 72,
        "name": "Broken Arch",
        "environment": "desert",
        "difficulty": 12.08
      },
      {
        "number": 73,
        "name": "The Rampart",
        "environment": "ice",
        "difficulty": 12.18
      },
      {
        "number": 74,
        "name": "Pale Moat",
        "environment": "ice",
        "difficulty": 12.29
      },
      {
        "number": 75,
        "name": "King’s Well",
        "environment": "desert",
        "difficulty": 12.39
      },
      {
        "number": 76,
        "name": "Silent Bell",
        "environment": "forest",
        "difficulty": 12.5
      },
      {
        "number": 77,
        "name": "Lost Garden",
        "environment": "forest",
        "difficulty": 12.61
      },
      {
        "number": 78,
        "name": "Inner Court",
        "environment": "forest",
        "difficulty": 12.71
      },
      {
        "number": 79,
        "name": "Royal Tomb",
        "environment": "desert",
        "difficulty": 12.81
      },
      {
        "number": 80,
        "name": "Stone Throne",
        "environment": "ice",
        "difficulty": 12.92
      }
    ]
  },
  {
    "index": 8,
    "title": "Starless Wilds",
    "accentHue": "#929ced",
    "chapters": [
      {
        "number": 81,
        "name": "Moonrise",
        "environment": "forest",
        "difficulty": 13.02
      },
      {
        "number": 82,
        "name": "Star Lake",
        "environment": "ice",
        "difficulty": 13.13
      },
      {
        "number": 83,
        "name": "Dark Woods",
        "environment": "forest",
        "difficulty": 13.23
      },
      {
        "number": 84,
        "name": "Dusk Pass",
        "environment": "ice",
        "difficulty": 13.34
      },
      {
        "number": 85,
        "name": "Burnt Sands",
        "environment": "desert",
        "difficulty": 13.45
      },
      {
        "number": 86,
        "name": "Dawn Trail",
        "environment": "desert",
        "difficulty": 13.55
      },
      {
        "number": 87,
        "name": "Owl Grove",
        "environment": "forest",
        "difficulty": 13.65
      },
      {
        "number": 88,
        "name": "Wild Steps",
        "environment": "forest",
        "difficulty": 13.76
      },
      {
        "number": 89,
        "name": "Lunar Peak",
        "environment": "ice",
        "difficulty": 13.86
      },
      {
        "number": 90,
        "name": "Midnight",
        "environment": "ice",
        "difficulty": 13.97
      }
    ]
  },
  {
    "index": 9,
    "title": "Final Passage",
    "accentHue": "#ffd669",
    "chapters": [
      {
        "number": 91,
        "name": "Empty Road",
        "environment": "desert",
        "difficulty": 14.07
      },
      {
        "number": 92,
        "name": "Last Oasis",
        "environment": "desert",
        "difficulty": 14.18
      },
      {
        "number": 93,
        "name": "Deep Chill",
        "environment": "ice",
        "difficulty": 14.29
      },
      {
        "number": 94,
        "name": "Greywood",
        "environment": "forest",
        "difficulty": 14.39
      },
      {
        "number": 95,
        "name": "Split Oak",
        "environment": "forest",
        "difficulty": 14.49
      },
      {
        "number": 96,
        "name": "Final Frost",
        "environment": "ice",
        "difficulty": 14.6
      },
      {
        "number": 97,
        "name": "The Caldera",
        "environment": "desert",
        "difficulty": 14.7
      },
      {
        "number": 98,
        "name": "No Return",
        "environment": "desert",
        "difficulty": 14.81
      },
      {
        "number": 99,
        "name": "Ghost Lake",
        "environment": "ice",
        "difficulty": 14.91
      },
      {
        "number": 100,
        "name": "Last Light",
        "environment": "forest",
        "difficulty": 15.02
      }
    ]
  }
]

export const bosses: Boss[] = [
  {
    "index": 0,
    "id": 0,
    "name": "Briarjaw",
    "motif": "antler",
    "primaryColor": "#479e65",
    "accentColor": "#caff60",
    "attacks": [
      {
        "id": "thorn",
        "name": "Thorn volley"
      },
      {
        "id": "poison",
        "name": "Spore pools"
      }
    ],
    "tacticTip": "Weave between the thorn volleys. Leave the green pools.",
    "portraitArt": "boss-1.png",
    "portrait": "/art/boss-1.webp"
  },
  {
    "index": 1,
    "id": 1,
    "name": "The Bellkeeper",
    "motif": "crown",
    "primaryColor": "#db8e38",
    "accentColor": "#ffe780",
    "attacks": [
      {
        "id": "pulse",
        "name": "Nova rings"
      },
      {
        "id": "fan",
        "name": "Scattershot"
      }
    ],
    "tacticTip": "Step between the rings of gold. Sidestep the aimed volley.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 2,
    "id": 2,
    "name": "Frostmaw",
    "motif": "crystal",
    "primaryColor": "#4d99dd",
    "accentColor": "#99ffff",
    "attacks": [
      {
        "id": "hail",
        "name": "Ice lanes"
      },
      {
        "id": "beam",
        "name": "Sun ray"
      }
    ],
    "tacticTip": "Leave the marked ice lanes before they light up.",
    "portraitArt": "boss-2.png",
    "portrait": "/art/boss-2.webp"
  },
  {
    "index": 3,
    "id": 3,
    "name": "Ashwing",
    "motif": "wings",
    "primaryColor": "#c14046",
    "accentColor": "#ffab47",
    "attacks": [
      {
        "id": "meteor",
        "name": "Falling stars"
      },
      {
        "id": "split",
        "name": "Burst seeds"
      }
    ],
    "tacticTip": "Move out of the impact circles. Embers split in flight.",
    "portraitArt": "boss-4.png",
    "portrait": "/art/boss-4.webp"
  },
  {
    "index": 4,
    "id": 4,
    "name": "Deadeye",
    "motif": "hat",
    "primaryColor": "#ab6049",
    "accentColor": "#ffcf77",
    "attacks": [
      {
        "id": "sniper",
        "name": "Dead shot"
      },
      {
        "id": "triple",
        "name": "Triple burst"
      }
    ],
    "tacticTip": "Cross the sight line before the shot. Keep moving.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 5,
    "id": 5,
    "name": "Hexcap",
    "motif": "witch",
    "primaryColor": "#834cd4",
    "accentColor": "#f9a0ff",
    "attacks": [
      {
        "id": "seek",
        "name": "Tracking wisps"
      },
      {
        "id": "meteor",
        "name": "Falling stars"
      }
    ],
    "tacticTip": "Turn sharply to shake the tracking wisps.",
    "portraitArt": "boss-3.png",
    "portrait": "/art/boss-3.webp"
  },
  {
    "index": 6,
    "id": 6,
    "name": "Thornback",
    "motif": "spikes",
    "primaryColor": "#478b86",
    "accentColor": "#9bff94",
    "attacks": [
      {
        "id": "bounce",
        "name": "Ricochet"
      },
      {
        "id": "dash",
        "name": "Charge"
      }
    ],
    "tacticTip": "Shots rebound off walls. Dodge the marked charge.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 7,
    "id": 7,
    "name": "Tidecaller",
    "motif": "fins",
    "primaryColor": "#3478bd",
    "accentColor": "#72e5f6",
    "attacks": [
      {
        "id": "wave",
        "name": "Tidal wall"
      },
      {
        "id": "pulse",
        "name": "Nova rings"
      }
    ],
    "tacticTip": "Move through the gap in each wall of bubbles.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 8,
    "id": 8,
    "name": "The Iron Ox",
    "motif": "horns",
    "primaryColor": "#a54b53",
    "accentColor": "#ff9971",
    "attacks": [
      {
        "id": "dash",
        "name": "Charge"
      },
      {
        "id": "fan",
        "name": "Scattershot"
      }
    ],
    "tacticTip": "Sidestep the charge, then slip between its shots.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 9,
    "id": 9,
    "name": "Sun Priest",
    "motif": "sun",
    "primaryColor": "#db7535",
    "accentColor": "#ffec62",
    "attacks": [
      {
        "id": "beam",
        "name": "Sun ray"
      },
      {
        "id": "spiral",
        "name": "Spiral"
      }
    ],
    "tacticTip": "Clear the beam path. Follow the gaps in the spiral.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 10,
    "id": 10,
    "name": "Night Weaver",
    "motif": "spider",
    "primaryColor": "#5a548f",
    "accentColor": "#f2a2ff",
    "attacks": [
      {
        "id": "web",
        "name": "Crossfire"
      },
      {
        "id": "seek",
        "name": "Tracking wisps"
      }
    ],
    "tacticTip": "Avoid the crossing lines and kite the homing wisps.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 11,
    "id": 11,
    "name": "Rotbelly",
    "motif": "mushroom",
    "primaryColor": "#86a235",
    "accentColor": "#d4ff65",
    "attacks": [
      {
        "id": "poison",
        "name": "Spore pools"
      },
      {
        "id": "split",
        "name": "Burst seeds"
      }
    ],
    "tacticTip": "Move clear of lingering spores. Watch for splitting seeds.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 12,
    "id": 12,
    "name": "Vortex King",
    "motif": "helm",
    "primaryColor": "#4461c3",
    "accentColor": "#9ecbff",
    "attacks": [
      {
        "id": "return",
        "name": "Returning blades"
      },
      {
        "id": "hail",
        "name": "Ice lanes"
      }
    ],
    "tacticTip": "Move twice. The blades come back along their path.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 13,
    "id": 13,
    "name": "Lantern Jack",
    "motif": "pumpkin",
    "primaryColor": "#ce572e",
    "accentColor": "#ffdf54",
    "attacks": [
      {
        "id": "split",
        "name": "Burst seeds"
      },
      {
        "id": "wave",
        "name": "Tidal wall"
      }
    ],
    "tacticTip": "Dodge the scattered sparks and find the open lane.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 14,
    "id": 14,
    "name": "Moon Reaper",
    "motif": "hood",
    "primaryColor": "#485292",
    "accentColor": "#b4aaff",
    "attacks": [
      {
        "id": "spiral",
        "name": "Spiral"
      },
      {
        "id": "return",
        "name": "Returning blades"
      }
    ],
    "tacticTip": "Circle with the stars, then dodge the returning blades.",
    "portraitArt": null,
    "portrait": null
  },
  {
    "index": 15,
    "id": 15,
    "name": "Clockwork",
    "motif": "robot",
    "primaryColor": "#357e90",
    "accentColor": "#ffce6c",
    "attacks": [
      {
        "id": "triple",
        "name": "Triple burst"
      },
      {
        "id": "bounce",
        "name": "Ricochet"
      }
    ],
    "tacticTip": "Dodge three aimed bursts and watch for ricochets.",
    "portraitArt": null,
    "portrait": null
  }
]

export const spotlightBossNames = ["Briarjaw", "Frostmaw", "Hexcap", "Ashwing"] as const
