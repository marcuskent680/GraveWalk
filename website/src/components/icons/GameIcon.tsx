// Exported from the game's SVG and canvas renderers. Cells have a transparent gutter.
const symbols = [
  "home", "map", "trials", "skull", "xp", "talents", "gem", "patrol", "gear", "chest",
  "wisp", "ember", "moss", "camp", "tasks", "clock", "hp", "gold", "check", "lock",
]

type Sheet = "skills" | "equipment" | "symbols"
const layout: Record<Sheet, [number, number]> = { skills: [10, 9], equipment: [13, 5], symbols: [5, 4] }

export function Sprite({ sheet, index, className, title }: {
  sheet: Sheet
  index: number
  className: string
  title?: string
}) {
  const [cols, rows] = layout[sheet]
  const x = (index % cols) / (cols - 1)
  const y = Math.floor(index / cols) / (rows - 1)
  return (
    <span
      className={`game-icon ${className}`}
      style={{
        backgroundImage: `url(/art/${sheet}.webp?v=camp)`,
        backgroundSize: `${cols * 100}% ${rows * 100}%`,
        backgroundPosition: `${x * 100}% ${y * 100}%`,
      }}
      aria-hidden={!title}
      role={title ? "img" : undefined}
      aria-label={title}
    />
  )
}

export function GameIcon({ name, className = "size-8" }: { name: string; className?: string }) {
  return <Sprite sheet="symbols" index={Math.max(0, symbols.indexOf(name))} className={className} />
}
