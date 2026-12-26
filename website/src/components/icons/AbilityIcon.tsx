import { GameIcon, Sprite } from "./GameIcon"

// Each skill is followed by its two evolution illustrations in this sheet.
const order = [
  "knives", "drone", "lightning", "molotov", "axe", "rocket", "field", "shotgun",
  "laser", "minigun", "hole", "rail", "frost", "mine", "disc", "hammer", "wisp",
  "belt", "armour", "drink", "magnet", "medkit", "scope", "fuel", "paint", "heart",
  "cell", "notes", "thorn", "ward",
]

interface AbilityIconProps {
  icon: string
  category?: "Assault" | "Support" | "Evolution"
  className?: string
  title?: string
}

export function AbilityIcon({ icon, className = "size-14", title }: AbilityIconProps) {
  const base = order.indexOf(icon.replace(/^(alt|evo)-/, ""))
  if (base === -1) return <GameIcon name="xp" className={className} />
  const path = icon.startsWith("evo-") ? 1 : icon.startsWith("alt-") ? 2 : 0
  return <Sprite sheet="skills" index={base * 3 + path} className={className} title={title} />
}
