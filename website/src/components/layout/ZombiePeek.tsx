interface ZombiePeekProps {
  src: string
  side?: "left" | "right"
  label: string
}

export function ZombiePeek({ src, side = "left", label }: ZombiePeekProps) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      title={label}
      className={`pointer-events-none absolute bottom-0 z-0 hidden h-28 w-auto opacity-80 md:block ${
        side === "left" ? "left-2 -scale-x-100" : "right-2"
      }`}
    />
  )
}
