import type { EquipmentSlotId } from "../../data/equipment"
import { Sprite } from "./GameIcon"

const rows: Record<EquipmentSlotId, number> = { weapon: 0, armour: 1, boots: 2, gloves: 3, amulet: 4 }

export function SlotIcon({ slot, item = 0, className = "size-11" }: {
  slot: EquipmentSlotId
  item?: number
  className?: string
}) {
  const column = item >= 0 && item < 13 ? item : 0
  return <Sprite sheet="equipment" index={rows[slot] * 13 + column} className={className} />
}
