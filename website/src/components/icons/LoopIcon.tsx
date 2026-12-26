import { GameIcon } from "./GameIcon"

const icons: Record<string, string> = {
  survive: "home", collect: "gem", upgrade: "xp", evolve: "talents", conquer: "trials", repeat: "patrol",
}

export function LoopIcon({ name, className = "size-12" }: { name: string; className?: string }) {
  return <GameIcon name={icons[name]} className={className} />
}
