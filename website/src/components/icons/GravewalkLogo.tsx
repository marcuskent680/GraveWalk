import { GameIcon } from "./GameIcon"

interface GravewalkLogoProps {
  compact?: boolean
  onCrystalClick?: () => void
}

export function GravewalkLogo({ compact = false, onCrystalClick }: GravewalkLogoProps) {
  return (
    <div className={compact ? "brand brand-small" : "brand brand-hero"}>
      {onCrystalClick && (
        <button type="button" className="crystal-switch" onClick={onCrystalClick} aria-label="Glowing XP crystal">
          <GameIcon name="gem" className="size-full" />
        </button>
      )}
      <a href="#home" aria-label="Gravewalk home">
        <img className="wordmark" src="/art/gravewalk.svg" width="391" height="80" alt="Gravewalk" />
      </a>
    </div>
  )
}
