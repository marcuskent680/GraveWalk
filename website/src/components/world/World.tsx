import { useMemo, useState } from "react"
import { bosses, campaignRoutes, conceptRegions, playableRegions, spotlightBossNames } from "../../data/world"
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion"
import { SectionHeading } from "../ui/SectionHeading"
import { ZombiePeek } from "../layout/ZombiePeek"

// Portrait numbers 1–4 are the original spotlights, followed by the rest of the roster.
const portraits = [1, 5, 2, 4, 6, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
const portrait = (index: number) => `/art/boss-${portraits[index]}.webp`

const enemies = [
  { src: "/portraits/portrait-walker-toon.webp", name: "Walker" },
  { src: "/portraits/portrait-runner-toon.webp", name: "Runner" },
  { src: "/portraits/portrait-bloater-toon.webp", name: "Bloater" },
  { src: "/portraits/portrait-brute-toon.webp", name: "Brute" },
  { src: "/portraits/portrait-boss-toon.webp", name: "Boss" },
]

const fxByRegion: Record<string, string> = {
  forest: "leaves",
  ice: "snow",
  desert: "sand",
  ruins: "spores",
  volcanic: "ash",
  haunted: "wisps",
}

function RegionFx({ kind }: { kind: string }) {
  const reduced = usePrefersReducedMotion()
  const bits = useMemo(() => Array.from({ length: reduced ? 0 : 16 }, (_, i) => i), [reduced])
  if (reduced) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {bits.map((i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${(i * 19) % 100}%`,
            top: `${(i * 13) % 80}%`,
            width: kind === "snow" ? 6 : 8,
            height: kind === "snow" ? 6 : 8,
            background:
              kind === "leaves"
                ? "#48E890"
                : kind === "snow"
                  ? "#d9fbff"
                  : kind === "sand"
                    ? "#FFBE32"
                    : kind === "ash"
                      ? "#FF713D"
                      : kind === "wisps"
                        ? "#A769FF"
                        : "#8dffc0",
            opacity: 0.7,
            animation: `floaty ${2.4 + (i % 4) * 0.4}s ease-in-out infinite`,
            animationDelay: `${i * 0.12}s`,
            filter: kind === "wisps" || kind === "spores" ? "blur(0.4px)" : undefined,
          }}
        />
      ))}
    </div>
  )
}

export function World() {
  const regions = [...playableRegions, ...conceptRegions]
  const [regionId, setRegionId] = useState(regions[0].id)
  const region = regions.find((item) => item.id === regionId) ?? regions[0]
  const [bossIndex, setBossIndex] = useState(0)
  const boss = bosses[bossIndex]
  const playable = region.status === "available" ? playableRegions.find((item) => item.id === region.id) : null

  return (
    <section id="world" className="section-shell">
      <ZombiePeek src="/portraits/portrait-brute-toon.webp" side="right" label="Brute" />
      <div className="section-inner relative z-10">
        <SectionHeading
          kicker="Campaign atlas"
          title="Explore the World"
          copy="Three environments are playable now. Overgrown Ruins, Volcanic Wastes, and Haunted Kingdom are concept regions still in development."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Campaign region map">
          {regions.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={regionId === item.id}
              onClick={() => setRegionId(item.id)}
              className={`panel overflow-hidden text-left ${regionId === item.id ? "ring-4 ring-[#32D9FF]" : ""}`}
            >
              <div className="relative aspect-[2.25]">
                <img loading="lazy" decoding="async" src={item.art} alt={`${item.name} region artwork`} className="h-full w-full object-cover" />
                <span className={`chip absolute left-3 top-3 ${item.status === "available" ? "chip-live" : "chip-soon"}`}>
                  {item.status === "available" ? "Playable Now" : "Concept Region (Upcoming)"}
                </span>
              </div>
              <div className="p-3">
                <p className="font-display text-2xl text-white">{item.name}</p>
                {item.status === "available" ? (
                  <p className="text-sm text-[#b7c9dc]">
                    {item.chaptersCount} chapters · span {item.chapterMin}–{item.chapterMax}
                  </p>
                ) : (
                  <p className="text-sm text-[#b7c9dc]">{item.description}</p>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="panel relative mt-6 overflow-hidden">
          <img loading="lazy" decoding="async" key={region.id} src={region.art} alt={`${region.name} landscape in Zomblitz`} className="h-64 w-full object-cover sm:h-80" />
          <RegionFx kind={fxByRegion[region.id] ?? "leaves"} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101D32] via-transparent to-transparent" />
          <div className="relative p-5">
            <span className={`chip ${region.status === "available" ? "chip-live" : "chip-soon"}`}>
              {region.status === "available" ? "Playable Now" : "Concept Region (Upcoming)"}
            </span>
            <h3 className="font-display mt-2 text-4xl text-white">{region.name}</h3>
            {playable ? (
              <>
                <p className="mt-2 text-[#d7e7f7]">
                  In-game name: {playable.inGameName}. {playable.chaptersCount} chapters appear across the 100-chapter campaign, numbered {playable.chapterMin} to {playable.chapterMax}.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {playable.zones.map((zone) => (
                    <span key={zone} className="chip chip-cyan">
                      {zone}
                    </span>
                  ))}
                </div>
              </>
            ) : region.status === "concept" ? (
              <p className="mt-2 max-w-2xl text-[#d7e7f7]">{region.description}</p>
            ) : null}
            <div className="mt-4 flex flex-wrap items-end gap-2 sm:gap-4">
              {enemies.map((enemy) => (
                <figure key={enemy.name} className="text-center">
                  <img loading="lazy" decoding="async" src={enemy.src} alt={`${enemy.name} enemy portrait`} className="enemy-face" />
                  <figcaption className="text-xs text-[#d7e7f7]">{enemy.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 font-chunky text-sm uppercase tracking-wide text-[#32D9FF]">Ten campaign routes</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {campaignRoutes.map((route) => (
              <div key={route.title} className="panel-inset w-[180px] shrink-0 p-3">
                <p className="font-chunky font-extrabold" style={{ color: route.accentHue }}>
                  {route.title}
                </p>
                <p className="text-xs text-[#b7c9dc]">
                  Chapters {route.chapters[0].number}–{route.chapters[route.chapters.length - 1].number}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10" id="bosses">
          <SectionHeading
            kicker="Final bosses"
            title="Boss Showcase"
            copy="Sixteen real final bosses close each arena. Spotlight portraits: Briarjaw, Frostmaw, Hexcap, and Ashwing."
          />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {spotlightBossNames.map((name) => {
              const item = bosses.find((bossItem) => bossItem.name === name)!
              return (
                <button
                  key={name}
                  type="button"
                  className="panel overflow-hidden text-left"
                  aria-pressed={bossIndex === item.index}
                  onClick={() => setBossIndex(item.index)}
                >
                  <img loading="lazy" decoding="async" src={portrait(item.index)} alt={`${item.name} boss portrait`} className="aspect-square w-full" />
                  <div className="p-3">
                    <p className="font-display text-2xl text-[#FFBE32]">{item.name}</p>
                    <p className="text-xs uppercase text-[#b7c9dc]">Motif: {item.motif}</p>
                  </div>
                </button>
              )
            })}
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {bosses.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`btn-3d shrink-0 !px-3 !py-2 text-xs ${bossIndex === item.index ? "btn-gold" : "btn-ghost"}`}
                aria-pressed={bossIndex === item.index}
                onClick={() => setBossIndex(item.index)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="panel boss-pick mt-4 grid gap-4 p-5 sm:grid-cols-[200px_1fr]" aria-live="polite">
            <div className="flex items-center justify-center rounded-2xl border-[3px] border-[#07111F] p-4" style={{ background: boss.primaryColor }}>
              <img loading="lazy" decoding="async" key={boss.index} src={portrait(boss.index)} alt={`${boss.name} final boss portrait`} className="w-48 rounded-xl" />
            </div>
            <div>
              <p className="chip chip-soon">Motif: {boss.motif}</p>
              <h3 className="font-display mt-2 text-4xl" style={{ color: boss.accentColor }}>
                {boss.name}
              </h3>
              <p className="mt-3 font-chunky text-sm uppercase text-[#32D9FF]">Attacks</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {boss.attacks.map((attack) => (
                  <li key={attack.id} className="chip chip-cyan">
                    {attack.name}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-chunky text-sm uppercase text-[#FFBE32]">Tactic</p>
              <p className="text-[#d7e7f7]">{boss.tacticTip}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
