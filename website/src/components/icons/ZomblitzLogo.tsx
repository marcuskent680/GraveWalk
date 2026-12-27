import { GameIcon } from "./GameIcon"

interface ZomblitzLogoProps {
  compact?: boolean
  onCrystalClick?: () => void
}

export function ZomblitzLogo({ compact = false, onCrystalClick }: ZomblitzLogoProps) {
  return (
    <div className={compact ? "brand brand-small" : "brand brand-hero"}>
      {onCrystalClick && (
        <button type="button" className="crystal-switch" onClick={onCrystalClick} aria-label="Glowing XP crystal">
          <GameIcon name="gem" className="size-full" />
        </button>
      )}
      <a href="#home" aria-label="Zomblitz home">
        <img className="wordmark" src="/art/zomblitz.svg" width="391" height="92" alt="Zomblitz" />
      </a>
    </div>
  )
}
