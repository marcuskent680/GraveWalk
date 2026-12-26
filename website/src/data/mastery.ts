/** Real mastery trees, branches, nodes, costs, and prerequisites. */
export type MasteryCategory = "Survivor" | "Assault" | "Support"
export type MasteryRole = "root" | "tier1" | "tier2" | "capstone"

export interface MasteryNode {
  index: number
  role: MasteryRole
  branchIndex: number
  branchLabel: string
  name: string
  description: string
  cost: number
  requires: Array<number | "any_two_branches_complete">
}

export interface MasteryTree {
  index: number
  id: string
  name: string
  category: MasteryCategory
  nodes: MasteryNode[]
}

export const masteryCategories: MasteryCategory[] = [
  "Survivor",
  "Assault",
  "Support"
]

export const masteryTotals = {
  trees: 36,
  branches: 108,
  nodes: 288,
  evolutions: 60,
} as const

export const masteryStepCosts: number[] = [
  30,
  80,
  80,
  80,
  180,
  180,
  180,
  360
]

export const DEMO_POINTS = 1500

export const masteryTrees: MasteryTree[] = [
  {
    "index": 0,
    "id": "hp",
    "name": "Vitality",
    "category": "Survivor",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Vitality",
        "description": "+10 max HP → +20 max HP every run.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Vitality",
        "description": "+6 max HP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Recovery",
        "description": "+1 HP every 5s.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Plating",
        "description": "+1% damage reduction.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Vitality",
        "description": "+12 max HP.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Recovery",
        "description": "+2 HP every 5s.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Plating",
        "description": "+2% damage reduction.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Iron heart",
        "description": "+22 max HP.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 1,
    "id": "damage",
    "name": "Marksmanship",
    "category": "Survivor",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Marksmanship",
        "description": "+5% damage → +10% damage every run.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Power",
        "description": "+1% damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Deadeye",
        "description": "+1% gun crit chance.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Giant slayer",
        "description": "+2% damage to bosses and elites.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Power",
        "description": "+2% damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Deadeye",
        "description": "+2% gun crit chance.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Giant slayer",
        "description": "+4% damage to bosses and elites.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Finisher",
        "description": "+10% damage to bosses and elites.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 2,
    "id": "rate",
    "name": "Haste",
    "category": "Survivor",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Haste",
        "description": "+4% fire rate → +8% fire rate every run.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Quickdraw",
        "description": "+1% rifle fire rate.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+1% assault recharge speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Power",
        "description": "+1% damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Quickdraw",
        "description": "+2% rifle fire rate.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Tempo",
        "description": "+2% assault recharge speed.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Power",
        "description": "+2% damage.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Overdrive",
        "description": "+5% assault recharge speed.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 3,
    "id": "speed",
    "name": "Swiftness",
    "category": "Survivor",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Swiftness",
        "description": "+3% move speed → +6% move speed every run.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Footwork",
        "description": "+1% movement speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Safety",
        "description": "+0.02s of protection after a hit.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Vitality",
        "description": "+5 max HP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Footwork",
        "description": "+2% movement speed.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Safety",
        "description": "+0.04s of protection after a hit.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Vitality",
        "description": "+10 max HP.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Slip away",
        "description": "+0.1s of protection after a hit.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 4,
    "id": "magnet",
    "name": "Magnetism",
    "category": "Survivor",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Magnetism",
        "description": "+12% starting pickup range → +24% starting pickup range every run.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Attraction",
        "description": "+3% starting pull.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Retrieval",
        "description": "+6% crystal pull speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Insight",
        "description": "+1% crystal XP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Attraction",
        "description": "+6% starting pull.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Retrieval",
        "description": "+12% crystal pull speed.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Insight",
        "description": "+2% crystal XP.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Second sight",
        "description": "+1 extra upgrade refresh per run.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 5,
    "id": "greed",
    "name": "Greed",
    "category": "Survivor",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Greed",
        "description": "+10% coins → +20% coins every run.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Bounty",
        "description": "+2% battle gold.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Insight",
        "description": "+1% crystal XP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Deadeye",
        "description": "+1% gun crit chance.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Bounty",
        "description": "+4% battle gold.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Insight",
        "description": "+2% crystal XP.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Deadeye",
        "description": "+2% gun crit chance.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Golden touch",
        "description": "+10% battle gold.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 6,
    "id": "knives",
    "name": "Guardian Knives",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Guardian Knives damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Guardian Knives damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% orbit and hit speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Wide orbit",
        "description": "+6% orbit radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Guardian Knives damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% orbit and hit speed.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Wide orbit",
        "description": "+12% orbit radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Sixth sense",
        "description": "Add a blade to the outer ring.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 7,
    "id": "drone",
    "name": "Drone",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Drone damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Drone damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Drone.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Radar",
        "description": "+8% targeting range.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Drone damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Drone.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Radar",
        "description": "+16% targeting range.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Double tap",
        "description": "Fire a second round every third volley.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 8,
    "id": "lightning",
    "name": "Lightning Strike",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Lightning Strike damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Lightning Strike damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Lightning Strike.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Far storm",
        "description": "+8% strike range.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Lightning Strike damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Lightning Strike.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Far storm",
        "description": "+16% strike range.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Forked sky",
        "description": "Strike one more target per cast.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 9,
    "id": "molotov",
    "name": "Molotov",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Molotov damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Molotov damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Molotov.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Firebreak",
        "description": "+6% fire radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Molotov damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Molotov.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Firebreak",
        "description": "+12% fire radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Embers",
        "description": "Fire lasts 0.8 seconds longer.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 10,
    "id": "axe",
    "name": "Boomerang Axe",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Boomerang Axe damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Boomerang Axe damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Boomerang Axe.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Tailwind",
        "description": "+6% axe speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Boomerang Axe damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Boomerang Axe.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Tailwind",
        "description": "+12% axe speed.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Twin cut",
        "description": "Throw one extra axe on every cast.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 11,
    "id": "rocket",
    "name": "Rocket Launcher",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Rocket Launcher damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Rocket Launcher damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Rocket Launcher.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Shockwave",
        "description": "+7% blast radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Rocket Launcher damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Rocket Launcher.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Shockwave",
        "description": "+14% blast radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Salvo",
        "description": "Launch one extra rocket per volley.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 12,
    "id": "field",
    "name": "Force Field",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Force Field damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Force Field damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Force Field.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Perimeter",
        "description": "+6% field radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Force Field damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Force Field.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Perimeter",
        "description": "+12% field radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Overload",
        "description": "Deal 4 more base damage per pulse.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 13,
    "id": "shotgun",
    "name": "Shotgun",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Shotgun damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Shotgun damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% fire rate with Shotgun.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Choke",
        "description": "7% tighter spread.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Shotgun damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% fire rate with Shotgun.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Choke",
        "description": "14% tighter spread.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Buckshot",
        "description": "Fire one more pellet per shot.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 14,
    "id": "laser",
    "name": "Orbital Laser",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Orbital Laser damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Orbital Laser damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Orbital Laser.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Focus lens",
        "description": "+8% beam width.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Orbital Laser damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Orbital Laser.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Focus lens",
        "description": "+16% beam width.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Afterglow",
        "description": "Increase beam damage by a further 20%.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 15,
    "id": "minigun",
    "name": "Minigun",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Minigun damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Minigun damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Minigun.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Long barrel",
        "description": "+7% reach.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Minigun damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Minigun.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Long barrel",
        "description": "+14% reach.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Fire lane",
        "description": "Widen the firing cone by 25%.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 16,
    "id": "hole",
    "name": "Black Hole",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Black Hole damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Black Hole damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Black Hole.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Event horizon",
        "description": "+7% well radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Black Hole damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Black Hole.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Event horizon",
        "description": "+14% well radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Singularity",
        "description": "Keep each black hole open for 0.5s longer.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 17,
    "id": "rail",
    "name": "Rail Lance",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Rail Lance damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Rail Lance damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Rail Lance.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Broadside",
        "description": "+9% beam width.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Rail Lance damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Rail Lance.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Broadside",
        "description": "+18% beam width.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Longshot",
        "description": "Increase beam length by 25%.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 18,
    "id": "frost",
    "name": "Frost Nova",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Frost Nova damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Frost Nova damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Frost Nova.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Permafrost",
        "description": "+10% slow duration.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Frost Nova damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Frost Nova.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Permafrost",
        "description": "+20% slow duration.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Snowstorm",
        "description": "Increase pulse radius by 20%.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 19,
    "id": "mine",
    "name": "Blast Mine",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Blast Mine damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Blast Mine damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Blast Mine.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Blast zone",
        "description": "+6% blast radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Blast Mine damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Blast Mine.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Blast zone",
        "description": "+12% blast radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Hair trigger",
        "description": "Mines detonate in 0.28s instead of 0.53s.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 20,
    "id": "disc",
    "name": "Chain Disc",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Chain Disc damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Chain Disc damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Chain Disc.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Ricochet",
        "description": "+8% bounce range.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Chain Disc damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Chain Disc.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Ricochet",
        "description": "+16% bounce range.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Relay",
        "description": "Bounce to two extra targets.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 21,
    "id": "hammer",
    "name": "Sky Hammer",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Sky Hammer damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Sky Hammer damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Sky Hammer.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Aftershock",
        "description": "+7% slam radius.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Sky Hammer damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Sky Hammer.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Aftershock",
        "description": "+14% slam radius.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Thunderclap",
        "description": "+0.6s of freeze against non-boss targets.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 22,
    "id": "wisp",
    "name": "Spirit Wisps",
    "category": "Assault",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+5% base Spirit Wisps damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Impact",
        "description": "+4% base Spirit Wisps damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Tempo",
        "description": "+5% attack speed for Spirit Wisps.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Spirit call",
        "description": "+8% seek range.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Heavy hit",
        "description": "+8% base Spirit Wisps damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Overdrive",
        "description": "+10% attack speed for Spirit Wisps.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Spirit call",
        "description": "+16% seek range.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Kindred",
        "description": "Summon one more wisp per group.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 23,
    "id": "belt",
    "name": "Ammo Belt",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+1% rifle fire rate.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Fast feed",
        "description": "+1% rifle fire rate.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Deadeye",
        "description": "+1% gun crit chance.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Tempo",
        "description": "+1% assault recharge speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Fast feed",
        "description": "+2% rifle fire rate.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Deadeye",
        "description": "+2% gun crit chance.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Tempo",
        "description": "+2% assault recharge speed.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Rapid cycle",
        "description": "+5% rifle fire rate.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 24,
    "id": "armour",
    "name": "Armour Plate",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+1% damage reduction.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Reinforce",
        "description": "+1% damage reduction.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Vitality",
        "description": "+5 max HP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Safety",
        "description": "+0.02s of protection after a hit.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Reinforce",
        "description": "+2% damage reduction.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Vitality",
        "description": "+10 max HP.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Safety",
        "description": "+0.04s of protection after a hit.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Living steel",
        "description": "+3 HP every 5s.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 25,
    "id": "drink",
    "name": "Energy Drink",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+1% move speed.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Long stride",
        "description": "+1% move speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Retrieval",
        "description": "+5% crystal pull speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Quickdraw",
        "description": "+1% rifle fire rate.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Long stride",
        "description": "+2% move speed.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Retrieval",
        "description": "+10% crystal pull speed.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Quickdraw",
        "description": "+2% rifle fire rate.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Sidestep",
        "description": "+0.1s of protection after a hit.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 26,
    "id": "magnet",
    "name": "Magnet",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+1% pickup reach through Lv. 4.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Long reach",
        "description": "+1% pickup reach through Lv. 4.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Retrieval",
        "description": "+7% crystal pull speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Insight",
        "description": "+1% crystal XP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Long reach",
        "description": "+2% pickup reach through Lv. 4.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Retrieval",
        "description": "+14% crystal pull speed.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Insight",
        "description": "+2% crystal XP.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Vacuum",
        "description": "+28% crystal pull speed.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 27,
    "id": "medkit",
    "name": "Medkit",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+0.15 HP per second.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "First aid",
        "description": "+0.15 HP per second.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Vitality",
        "description": "+5 max HP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Plating",
        "description": "+1% damage reduction.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "First aid",
        "description": "+0.3 HP per second.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Vitality",
        "description": "+10 max HP.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Plating",
        "description": "+2% damage reduction.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Triage",
        "description": "+4 HP every 5s.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 28,
    "id": "scope",
    "name": "Scope",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+2% rifle range.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Focus",
        "description": "+2% rifle range.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Deadeye",
        "description": "+1% gun crit chance.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Giant slayer",
        "description": "+2% damage to bosses and elites.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Focus",
        "description": "+4% rifle range.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Deadeye",
        "description": "+2% gun crit chance.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Giant slayer",
        "description": "+4% damage to bosses and elites.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Bullseye",
        "description": "+5% gun crit chance.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 29,
    "id": "fuel",
    "name": "Fuel Can",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+2% area and duration.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Slow burn",
        "description": "+2% area and duration.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Power",
        "description": "+1% damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Tempo",
        "description": "+1% assault recharge speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Slow burn",
        "description": "+4% area and duration.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Power",
        "description": "+2% damage.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Tempo",
        "description": "+2% assault recharge speed.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Flash point",
        "description": "+8% damage to bosses and elites.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 30,
    "id": "paint",
    "name": "War Paint",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+1% damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "War cry",
        "description": "+1% damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Giant slayer",
        "description": "+2% damage to bosses and elites.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Deadeye",
        "description": "+1% gun crit chance.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "War cry",
        "description": "+2% damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Giant slayer",
        "description": "+4% damage to bosses and elites.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Deadeye",
        "description": "+2% gun crit chance.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Battle hymn",
        "description": "+4% damage.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 31,
    "id": "heart",
    "name": "Vitality",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+2 max HP per skill level.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Endurance",
        "description": "+2 max HP per skill level.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Recovery",
        "description": "+1 HP every 5s.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Plating",
        "description": "+1% damage reduction.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Endurance",
        "description": "+4 max HP per skill level.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Recovery",
        "description": "+2 HP every 5s.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Plating",
        "description": "+2% damage reduction.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Lionheart",
        "description": "+18 max HP.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 32,
    "id": "cell",
    "name": "Cryo Cell",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+1% assault recharge speed.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Cold start",
        "description": "+1% assault recharge speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Quickdraw",
        "description": "+1% rifle fire rate.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Footwork",
        "description": "+1% movement speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Cold start",
        "description": "+2% assault recharge speed.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Quickdraw",
        "description": "+2% rifle fire rate.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Footwork",
        "description": "+2% movement speed.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Deep freeze",
        "description": "+4% assault recharge speed.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 33,
    "id": "notes",
    "name": "Field Notes",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+2% crystal XP.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Study",
        "description": "+2% crystal XP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Bounty",
        "description": "+2% battle gold.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Retrieval",
        "description": "+6% crystal pull speed.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Study",
        "description": "+4% crystal XP.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Bounty",
        "description": "+4% battle gold.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Retrieval",
        "description": "+12% crystal pull speed.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Field manual",
        "description": "+1 extra upgrade refresh per run.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 34,
    "id": "thorn",
    "name": "Thorn Guard",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "+3 counterattack damage.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Barbs",
        "description": "+3 counterattack damage.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Safety",
        "description": "+0.02s of protection after a hit.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Plating",
        "description": "+1% damage reduction.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Barbs",
        "description": "+6 counterattack damage.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Safety",
        "description": "+0.04s of protection after a hit.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Plating",
        "description": "+2% damage reduction.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Briarhide",
        "description": "+18 max HP.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  },
  {
    "index": 35,
    "id": "ward",
    "name": "Aegis",
    "category": "Support",
    "nodes": [
      {
        "index": 0,
        "role": "root",
        "branchIndex": 0,
        "branchLabel": "Root",
        "name": "Foundation",
        "description": "0.25s shorter shield cooldown.",
        "cost": 30,
        "requires": []
      },
      {
        "index": 1,
        "role": "tier1",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 1)",
        "name": "Recharge",
        "description": "0.25s shorter shield cooldown.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 2,
        "role": "tier1",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 1)",
        "name": "Vitality",
        "description": "+5 max HP.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 3,
        "role": "tier1",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 1)",
        "name": "Recovery",
        "description": "+1 HP every 5s.",
        "cost": 80,
        "requires": [
          0
        ]
      },
      {
        "index": 4,
        "role": "tier2",
        "branchIndex": 1,
        "branchLabel": "Branch 1 (Tier 2)",
        "name": "Recharge",
        "description": "0.5s shorter shield cooldown.",
        "cost": 180,
        "requires": [
          1
        ]
      },
      {
        "index": 5,
        "role": "tier2",
        "branchIndex": 2,
        "branchLabel": "Branch 2 (Tier 2)",
        "name": "Vitality",
        "description": "+10 max HP.",
        "cost": 180,
        "requires": [
          2
        ]
      },
      {
        "index": 6,
        "role": "tier2",
        "branchIndex": 3,
        "branchLabel": "Branch 3 (Tier 2)",
        "name": "Recovery",
        "description": "+2 HP every 5s.",
        "cost": 180,
        "requires": [
          3
        ]
      },
      {
        "index": 7,
        "role": "capstone",
        "branchIndex": 0,
        "branchLabel": "Capstone",
        "name": "Sanctuary",
        "description": "+0.12s of protection after a hit.",
        "cost": 360,
        "requires": [
          "any_two_branches_complete"
        ]
      }
    ]
  }
]
