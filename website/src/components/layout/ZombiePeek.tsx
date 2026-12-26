import { GameIcon } from "../icons/GameIcon"

interface ZombiePeekProps {
  src: string
  side?: "left" | "right"
  label: string
}

const badges: Record<string, string> = {
  Walker: "home", Runner: "xp", Bloater: "talents", Brute: "map", Survivor: "chest", Boss: "tasks",
}

export function ZombiePeek({ src, side = "left", label }: ZombiePeekProps) {
  return (
    <div className="chapter-mark" data-lean={side} aria-hidden="true">
      <img src={src} alt="" loading="lazy" decoding="async" />
      <GameIcon name={badges[label]} className="size-14" />
    </div>
  )
}
