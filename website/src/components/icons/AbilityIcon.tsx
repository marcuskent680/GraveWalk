import type { ReactNode } from "react"

interface AbilityIconProps {
  icon: string
  category?: "Assault" | "Support" | "Evolution"
  className?: string
  title?: string
}

const palettes = {
  Assault: { bg: "#FF713D", bg2: "#c9441c", accent: "#FFBE32" },
  Support: { bg: "#32D9FF", bg2: "#147ea8", accent: "#48E890" },
  Evolution: { bg: "#A769FF", bg2: "#6b32c4", accent: "#FFBE32" },
}

function Frame({
  children,
  category,
}: {
  children: ReactNode
  category: "Assault" | "Support" | "Evolution"
}) {
  const p = palettes[category]
  return (
    <>
      <rect x="3" y="3" width="58" height="58" rx="16" fill="#07111F" />
      <rect x="6" y="6" width="52" height="52" rx="14" fill={p.bg2} />
      <rect x="6" y="6" width="52" height="28" rx="14" fill={p.bg} />
      <rect x="10" y="10" width="20" height="8" rx="4" fill="#fff" opacity="0.28" />
      {children}
    </>
  )
}

function Glyph({ icon }: { icon: string }) {
  const stroke = "#07111F"
  switch (icon) {
    case "knives":
    case "evo-knives":
    case "alt-knives":
      return (
        <g>
          <path d="M22 44 L40 16 L46 20 L28 48 Z" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <path d="M42 44 L24 16 L18 20 L36 48 Z" fill="#FFBE32" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "drone":
    case "evo-drone":
    case "alt-drone":
      return (
        <g>
          <rect x="20" y="26" width="24" height="14" rx="6" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <circle cx="18" cy="22" r="6" fill="#32D9FF" stroke={stroke} strokeWidth="3" />
          <circle cx="46" cy="22" r="6" fill="#32D9FF" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="33" r="3" fill="#FF713D" />
        </g>
      )
    case "lightning":
    case "evo-lightning":
    case "alt-lightning":
      return <path d="M34 12 L20 34 H30 L26 52 L46 28 H34 Z" fill="#FFBE32" stroke={stroke} strokeWidth="3" />
    case "molotov":
    case "evo-molotov":
    case "alt-molotov":
      return (
        <g>
          <rect x="24" y="24" width="16" height="26" rx="4" fill="#48E890" stroke={stroke} strokeWidth="3" />
          <rect x="27" y="16" width="10" height="10" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <path d="M32 10 C36 16 28 16 32 22" fill="#FF713D" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "axe":
    case "evo-axe":
    case "alt-axe":
      return (
        <g>
          <rect x="29" y="16" width="6" height="34" rx="2" fill="#C9843A" stroke={stroke} strokeWidth="3" />
          <path d="M18 18 H40 C46 18 48 28 40 32 H18 Z" fill="#D9E6F2" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "rocket":
    case "evo-rocket":
    case "alt-rocket":
      return (
        <g>
          <path d="M32 10 C42 22 42 36 32 50 C22 36 22 22 32 10Z" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="28" r="4" fill="#32D9FF" stroke={stroke} strokeWidth="2" />
          <path d="M24 42 L18 50 L28 46 Z" fill="#FF713D" stroke={stroke} strokeWidth="2" />
          <path d="M40 42 L46 50 L36 46 Z" fill="#FF713D" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "field":
    case "evo-field":
    case "alt-field":
      return (
        <g>
          <circle cx="32" cy="32" r="16" fill="#32D9FF" opacity="0.45" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="32" r="8" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "shotgun":
    case "evo-shotgun":
    case "alt-shotgun":
      return (
        <g>
          <rect x="12" y="28" width="34" height="8" rx="2" fill="#C9843A" stroke={stroke} strokeWidth="3" />
          <rect x="40" y="26" width="12" height="12" rx="2" fill="#8A93A3" stroke={stroke} strokeWidth="3" />
          <rect x="18" y="36" width="8" height="12" rx="2" fill="#8A5A2A" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "laser":
    case "evo-laser":
    case "alt-laser":
      return (
        <g>
          <rect x="28" y="10" width="8" height="18" rx="2" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <path d="M32 28 L24 52 H40 Z" fill="#FF713D" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "minigun":
    case "evo-minigun":
    case "alt-minigun":
      return (
        <g>
          <rect x="14" y="26" width="28" height="12" rx="3" fill="#8A93A3" stroke={stroke} strokeWidth="3" />
          <circle cx="44" cy="32" r="8" fill="#FFBE32" stroke={stroke} strokeWidth="3" />
          <rect x="20" y="38" width="8" height="10" fill="#C9843A" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "hole":
    case "evo-hole":
    case "alt-hole":
      return (
        <g>
          <circle cx="32" cy="32" r="16" fill="#1a1030" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="32" r="7" fill="#A769FF" />
        </g>
      )
    case "rail":
    case "evo-rail":
    case "alt-rail":
      return (
        <g>
          <rect x="10" y="28" width="44" height="8" rx="3" fill="#32D9FF" stroke={stroke} strokeWidth="3" />
          <polygon points="50,24 58,32 50,40" fill="#FFBE32" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "frost":
    case "evo-frost":
    case "alt-frost":
      return (
        <g>
          <path d="M32 12 V52 M16 22 L48 42 M16 42 L48 22" stroke="#D9FBFF" strokeWidth="5" />
          <path d="M32 12 V52 M16 22 L48 42 M16 42 L48 22" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "mine":
    case "evo-mine":
    case "alt-mine":
      return (
        <g>
          <circle cx="32" cy="34" r="14" fill="#8A93A3" stroke={stroke} strokeWidth="3" />
          <rect x="29" y="14" width="6" height="10" fill="#FF713D" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "disc":
    case "evo-disc":
    case "alt-disc":
      return (
        <g>
          <ellipse cx="32" cy="32" rx="18" ry="10" fill="#FFBE32" stroke={stroke} strokeWidth="3" />
          <ellipse cx="32" cy="32" rx="6" ry="3" fill="#07111F" />
        </g>
      )
    case "hammer":
    case "evo-hammer":
    case "alt-hammer":
      return (
        <g>
          <rect x="29" y="24" width="6" height="26" fill="#C9843A" stroke={stroke} strokeWidth="3" />
          <rect x="16" y="14" width="32" height="14" rx="3" fill="#8A93A3" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "wisp":
    case "evo-wisp":
    case "alt-wisp":
      return (
        <g>
          <circle cx="24" cy="30" r="8" fill="#A769FF" stroke={stroke} strokeWidth="3" />
          <circle cx="40" cy="34" r="7" fill="#32D9FF" stroke={stroke} strokeWidth="3" />
        </g>
      )
    case "belt":
      return <rect x="14" y="26" width="36" height="12" rx="4" fill="#C9843A" stroke={stroke} strokeWidth="3" />
    case "armour":
      return <path d="M32 12 L50 20 V34 C50 46 32 54 32 54 C32 54 14 46 14 34 V20 Z" fill="#D9E6F2" stroke={stroke} strokeWidth="3" />
    case "drink":
      return (
        <g>
          <rect x="22" y="16" width="20" height="34" rx="6" fill="#48E890" stroke={stroke} strokeWidth="3" />
          <rect x="26" y="12" width="12" height="8" fill="#F4FBFF" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "magnet":
      return (
        <path d="M20 18 V34 C20 46 44 46 44 34 V18 H36 V34 C36 38 28 38 28 34 V18 Z" fill="#FF713D" stroke={stroke} strokeWidth="3" />
      )
    case "medkit":
      return (
        <g>
          <rect x="14" y="20" width="36" height="26" rx="6" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <rect x="28" y="26" width="8" height="14" fill="#FF713D" />
          <rect x="24" y="30" width="16" height="6" fill="#FF713D" />
        </g>
      )
    case "scope":
      return (
        <g>
          <circle cx="32" cy="32" r="14" fill="#193454" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="32" r="6" fill="#32D9FF" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "fuel":
      return (
        <g>
          <rect x="18" y="18" width="24" height="32" rx="4" fill="#FF713D" stroke={stroke} strokeWidth="3" />
          <rect x="42" y="24" width="8" height="10" fill="#8A93A3" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "paint":
      return (
        <g>
          <path d="M18 40 C18 24 46 24 46 40 C46 50 18 50 18 40Z" fill="#A769FF" stroke={stroke} strokeWidth="3" />
          <rect x="28" y="14" width="8" height="16" fill="#C9843A" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "heart":
      return <path d="M32 50 C12 36 14 18 32 26 C50 18 52 36 32 50Z" fill="#FF713D" stroke={stroke} strokeWidth="3" />
    case "cell":
      return (
        <g>
          <rect x="22" y="14" width="20" height="36" rx="4" fill="#32D9FF" stroke={stroke} strokeWidth="3" />
          <rect x="27" y="10" width="10" height="6" fill="#F4FBFF" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "notes":
      return (
        <g>
          <rect x="16" y="14" width="32" height="38" rx="4" fill="#F4FBFF" stroke={stroke} strokeWidth="3" />
          <path d="M22 24 H42 M22 32 H42 M22 40 H36" stroke="#193454" strokeWidth="3" />
        </g>
      )
    case "thorn":
      return (
        <g>
          <circle cx="32" cy="32" r="10" fill="#48E890" stroke={stroke} strokeWidth="3" />
          <path d="M32 12 L36 24 H28 Z M32 52 L36 40 H28 Z M12 32 L24 28 V36 Z M52 32 L40 28 V36 Z" fill="#48E890" stroke={stroke} strokeWidth="2" />
        </g>
      )
    case "ward":
      return <path d="M32 12 L50 20 V34 C50 46 32 54 32 54 C32 54 14 46 14 34 V20 Z" fill="#32D9FF" stroke={stroke} strokeWidth="3" />
    default:
      return <circle cx="32" cy="32" r="12" fill="#FFBE32" stroke={stroke} strokeWidth="3" />
  }
}

export function AbilityIcon({ icon, category = "Assault", className = "h-12 w-12", title }: AbilityIconProps) {
  const resolved =
    icon.startsWith("evo-") || icon.startsWith("alt-") ? "Evolution" : category
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={title ?? icon}>
      <Frame category={resolved}>{<Glyph icon={icon} />}</Frame>
    </svg>
  )
}
