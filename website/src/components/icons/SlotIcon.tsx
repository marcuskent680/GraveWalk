import type { EquipmentSlotId } from "../../data/equipment"

const fills: Record<EquipmentSlotId, string> = {
  weapon: "#FF713D",
  armour: "#32D9FF",
  boots: "#48E890",
  gloves: "#FFBE32",
  amulet: "#A769FF",
}

export function SlotIcon({ slot, className = "h-10 w-10" }: { slot: EquipmentSlotId; className?: string }) {
  const fill = fills[slot]
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="3" y="3" width="58" height="58" rx="16" fill="#07111F" />
      <rect x="6" y="6" width="52" height="52" rx="14" fill={fill} />
      {slot === "weapon" ? (
        <path d="M18 40 L40 16 L48 22 L26 46 Z" fill="#F4FBFF" stroke="#07111F" strokeWidth="3" />
      ) : null}
      {slot === "armour" ? (
        <path d="M32 12 L50 20 V34 C50 46 32 54 32 54 C32 54 14 46 14 34 V20 Z" fill="#F4FBFF" stroke="#07111F" strokeWidth="3" />
      ) : null}
      {slot === "boots" ? (
        <path d="M20 18 H34 V36 H48 V48 H16 V30 Z" fill="#F4FBFF" stroke="#07111F" strokeWidth="3" />
      ) : null}
      {slot === "gloves" ? (
        <path d="M20 28 V20 H26 V28 H30 V16 H36 V28 H40 V20 H46 V40 C46 48 20 48 20 40 Z" fill="#F4FBFF" stroke="#07111F" strokeWidth="3" />
      ) : null}
      {slot === "amulet" ? (
        <g>
          <circle cx="32" cy="36" r="12" fill="#F4FBFF" stroke="#07111F" strokeWidth="3" />
          <path d="M22 18 H42 L32 28 Z" fill="#FFBE32" stroke="#07111F" strokeWidth="3" />
        </g>
      ) : null}
    </svg>
  )
}
