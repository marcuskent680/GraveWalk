const paths: Record<string, string> = {
  survive: "M32 10 L50 20 V34 C50 46 32 54 32 54 C32 54 14 46 14 34 V20 Z",
  collect: "M32 8 L50 24 L42 54 H22 L14 24 Z",
  upgrade: "M20 40 L32 16 L44 40 H36 V52 H28 V40 Z",
  evolve: "M18 40 C18 22 46 22 46 40 C40 34 24 34 18 40Z M32 14 V28",
  conquer: "M16 44 H48 V50 H16 Z M22 44 V28 L32 16 L42 28 V44",
  repeat: "M20 24 A14 14 0 1 1 22 42 M20 24 L14 18 M20 24 L26 18",
}

export function LoopIcon({ name, className = "h-12 w-12" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="3" y="3" width="58" height="58" rx="16" fill="#07111F" />
      <rect x="6" y="6" width="52" height="52" rx="14" fill="#193454" />
      <path d={paths[name] ?? paths.survive} fill="#32D9FF" stroke="#07111F" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}
