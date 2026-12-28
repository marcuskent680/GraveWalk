import type { EquipmentSlotId } from "../../data/equipment"
import { Sprite } from "./GameIcon"

const rows: Record<EquipmentSlotId, number> = { weapon: 0, armour: 1, boots: 2, gloves: 3, amulet: 4 }

export function SlotIcon({ slot, item = 0, className = "size-11" }: {
  slot: EquipmentSlotId
  item?: number
  className?: string
}) {
  if (item >= 13) return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <use href={`/art/gear.svg#${slot}-${item}`} />
    </svg>
  )
  const column = Math.max(0, item)
  return <Sprite sheet="equipment" index={rows[slot] * 13 + column} className={className} />
}
