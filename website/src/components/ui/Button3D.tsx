import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react"
import { useApp } from "../../context/AppContext"

type Variant = "play" | "gold" | "orange" | "ghost" | "emerald"

interface Button3DProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  href?: string
  external?: boolean
  children: ReactNode
}

const variantClass: Record<Variant, string> = {
  play: "btn-play",
  gold: "btn-gold",
  orange: "btn-orange",
  ghost: "btn-ghost",
  emerald: "btn-emerald",
}

export function Button3D({
  variant = "play",
  href,
  external,
  children,
  className = "",
  onClick,
  onMouseEnter,
  ...rest
}: Button3DProps) {
  const { play } = useApp()
  const classes = `btn-3d ${variantClass[variant]} ${className}`

  const handleEnter = (event: MouseEvent<HTMLElement>) => {
    play("hover")
    onMouseEnter?.(event as MouseEvent<HTMLButtonElement>)
  }

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onMouseEnter={handleEnter}
        onClick={() => play("click")}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      className={classes}
      onMouseEnter={handleEnter}
      onClick={(event) => {
        play("click")
        onClick?.(event)
      }}
      {...rest}
    >
      {children}
    </button>
  )
}
