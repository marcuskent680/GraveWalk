import type { ReactNode } from "react"

interface SectionHeadingProps {
  kicker: string
  title: string
  copy?: string
  children?: ReactNode
}

export function SectionHeading({ kicker, title, copy, children }: SectionHeadingProps) {
  return (
    <div className="chapter-heading mb-8 max-w-3xl">
      <p className="chip chip-cyan mb-3">{kicker}</p>
      <h2 className="font-display text-4xl leading-none text-white sm:text-5xl cartoon-outline">
        {title}
      </h2>
      {copy ? <p className="mt-3 text-base text-[#c9d8ea] sm:text-lg">{copy}</p> : null}
      {children}
    </div>
  )
}
