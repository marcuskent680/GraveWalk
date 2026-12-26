import { useMemo } from "react"
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion"

export function EmberField({ count = 18, crystals = true }: { count?: number; crystals?: boolean }) {
  const reduced = usePrefersReducedMotion()
  const embers = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 17) % 100}%`,
        delay: `${(i % 9) * 0.45}s`,
        duration: `${7 + (i % 6)}s`,
        size: 5 + (i % 5),
      })),
    [count],
  )
  const sparks = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 23) % 84)}%`,
        top: `${12 + ((i * 19) % 70)}%`,
        delay: `${i * 0.35}s`,
        duration: `${3.4 + (i % 4)}s`,
      })),
    [],
  )

  if (reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {embers.map((ember) => (
        <span
          key={ember.id}
          className="ember"
          style={{
            left: ember.left,
            bottom: "-12px",
            width: ember.size,
            height: ember.size,
            animationDelay: ember.delay,
            animationDuration: ember.duration,
          }}
        />
      ))}
      {crystals
        ? sparks.map((spark) => (
            <span
              key={`c-${spark.id}`}
              className="crystal-particle"
              style={{
                left: spark.left,
                top: spark.top,
                animationDelay: spark.delay,
                animationDuration: spark.duration,
              }}
            />
          ))
        : null}
    </div>
  )
}
