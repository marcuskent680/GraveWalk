import { CrystalIcon } from "./CrystalIcon"

interface GravewalkLogoProps {
  compact?: boolean
  onCrystalClick?: () => void
}

export function GravewalkLogo({ compact = false, onCrystalClick }: GravewalkLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${compact ? "" : "flex-col sm:flex-row sm:items-end"}`}>
      <button
        type="button"
        className="relative shrink-0 rounded-full p-0.5"
        onClick={onCrystalClick}
        aria-label="Glowing XP crystal"
      >
        <CrystalIcon className={compact ? "h-9 w-9" : "h-16 w-16 sm:h-20 sm:w-20"} />
      </button>
      <div className="relative">
        <span
          className={`font-display leading-none text-[#FFBE32] ${
            compact ? "text-lg sm:text-2xl" : "text-4xl sm:text-6xl"
          }`}
          style={{
            WebkitTextStroke: compact ? "1.5px #07111F" : "3px #07111F",
            paintOrder: "stroke fill",
            textShadow: compact ? "0 2px 0 #07111F" : "0 5px 0 #07111F",
          }}
        >
          GRAVEWALK
        </span>
        {!compact ? (
          <span className="absolute -right-3 -top-2" aria-hidden="true">
            <CrystalIcon className="h-6 w-6" />
          </span>
        ) : null}
      </div>
    </div>
  )
}
