interface CrystalIconProps {
  className?: string
  glowing?: boolean
}

export function CrystalIcon({ className = "h-8 w-8", glowing = true }: CrystalIconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crystalFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#e9feff" />
          <stop offset="45%" stopColor="#32D9FF" />
          <stop offset="100%" stopColor="#147ea8" />
        </linearGradient>
      </defs>
      {glowing ? <circle cx="32" cy="34" r="22" fill="#32D9FF" opacity="0.28" /> : null}
      <polygon
        points="32,4 54,24 44,58 20,58 10,24"
        fill="url(#crystalFill)"
        stroke="#07111F"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon points="32,10 46,24 32,30 18,24" fill="#ffffff" opacity="0.55" />
      <path d="M32 30 L44 54 L32 50 L20 54 Z" fill="#0e6f96" opacity="0.35" />
    </svg>
  )
}
