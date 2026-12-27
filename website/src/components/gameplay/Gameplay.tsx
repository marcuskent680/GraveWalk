import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import * as m from "framer-motion/m"
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react"
import { GameDialog } from "../ui/GameDialog"
import { SectionHeading } from "../ui/SectionHeading"
import { GameIcon } from "../icons/GameIcon"
import { LoopIcon } from "../icons/LoopIcon"
import { ZombiePeek } from "../layout/ZombiePeek"
import { companions, survivalTrials } from "../../data/news"
import { gameMeta } from "../../data/gameMeta"

const steps = [
  {
    id: "survive",
    title: "SURVIVE",
    copy: "Hold the arena for 8 minutes while walkers, runners, bloaters, and brutes close in. Keep moving, kite the pack, and stay off the marked danger lanes.",
  },
  {
    id: "collect",
    title: "COLLECT",
    copy: "Fallen foes drop glowing cyan XP crystals. Sweep them up with Magnetism, Field Notes, and a greedy route through the zone.",
  },
  {
    id: "upgrade",
    title: "UPGRADE",
    copy: "Spend levels on assault and support abilities. Each of the 30 live abilities climbs from Lv. 1 to Lv. 5 with a real upgrade step at every rank.",
  },
  {
    id: "evolve",
    title: "EVOLVE",
    copy: "Max a base ability, hold its partner, and choose one of two evolution recipes. Sixty evolutions rewrite how your kit fights the horde.",
  },
  {
    id: "conquer",
    title: "CONQUER",
    copy: "When the timer ends, the enclosed final boss arena opens. Sixteen bosses wait with named attacks and a tactic for each fight.",
  },
  {
    id: "repeat",
    title: "REPEAT",
    copy: "Bank mastery points, forge equipment from F toward S, and push the next chapter across Evergreen Forests, Frozen Wilderness, and Desert Wastelands.",
  },
]

const shots = [
  { src: "/screenshots/zomblitz-menu.svg", label: "Zomblitz main menu", caption: "Launch the expedition from the live menu." },
  { src: "/screenshots/forest-horde.webp", label: "Zomblitz forest horde", caption: "Top-down survival in Evergreen Forests." },
  { src: "/screenshots/ice-fight.webp", label: "Zomblitz ice fight", caption: "Hold the Frozen Wilderness against fast packs." },
  { src: "/screenshots/desert-run.webp", label: "Zomblitz desert run", caption: "Kite the horde across Desert Wastelands." },
]

export function Gameplay() {
  const [trailer, setTrailer] = useState(false)
  const [step, setStep] = useState(0)
  const [shot, setShot] = useState(0)
  const [touchX, setTouchX] = useState<number | null>(null)
  const active = steps[step]

  const goShot = (dir: number) => setShot((current) => (current + dir + shots.length) % shots.length)

  return (
    <section id="gameplay" className="section-shell">
      <ZombiePeek src="/portraits/portrait-walker-toon.webp" label="Walker" />
      <div className="section-inner relative z-10">
        <SectionHeading
          kicker="Core loop"
          title="Survive. Collect. Evolve. Repeat."
          copy={`Every round runs ${gameMeta.roundDurationLabel}. Learn the six-beat loop, then jump into the live build.`}
        />
        <div className="play-layout grid gap-6 lg:grid-cols-[1.35fr_0.9fr]">
          <div className="panel play-guide p-4 sm:p-6">
            <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Core loop steps">
              {steps.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={step === index}
                  className={`btn-3d !px-3 !py-2 text-xs ${step === index ? "btn-play" : "btn-ghost"}`}
                  onClick={() => setStep(index)}
                >
                  {item.title}
                </button>
              ))}
            </div>
            <AnimatePresence initial={false} mode="wait">
              <m.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="panel-inset flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
              >
                <LoopIcon name={active.id} className="h-16 w-16" />
                <div>
                  <p className="font-display text-3xl text-[#FFBE32]">{active.title}</p>
                  <p className="mt-2 text-[#d7e7f7]">{active.copy}</p>
                </div>
              </m.div>
            </AnimatePresence>
            <div className="companions mt-5 grid gap-3 sm:grid-cols-3">
              {companions.map((companion) => (
                <div key={companion.id} className="panel-inset p-3">
                  <GameIcon name={companion.id} className="mb-1 size-12" />
                  <p className="font-chunky font-extrabold" style={{ color: companion.color }}>
                    {companion.name}
                  </p>
                  <p className="text-sm text-[#c9d8ea]">{companion.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {survivalTrials.map((trial, i) => (
                <div key={trial.name} className="panel-inset trial-card p-3">
                  <img alt={`${["Walker", "Runner", "Brute"][i]} portrait for the ${trial.name} survival trial`} loading="lazy" src={`/portraits/portrait-${["walker", "runner", "brute"][i]}-toon.webp`} className="enemy-face mb-2" />
                  <p className="font-chunky font-extrabold text-[#FFBE32]">{trial.name}</p>
                  <p className="text-sm text-[#c9d8ea]">{trial.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="panel gallery flex flex-col items-center p-4 sm:p-6">
            <p className="mb-3 font-chunky text-sm uppercase tracking-wide text-[#32D9FF]">Gameplay gallery</p>
            <div
              className="phone-frame"
              onTouchStart={(event) => setTouchX(event.changedTouches[0]?.clientX ?? null)}
              onTouchEnd={(event) => {
                if (touchX == null) return
                const dx = (event.changedTouches[0]?.clientX ?? touchX) - touchX
                if (dx > 40) goShot(-1)
                if (dx < -40) goShot(1)
                setTouchX(null)
              }}
            >
              <img key={shot} loading="lazy" src={shots[shot].src} alt={shots[shot].label} className="h-full w-full" />
            </div>
            <p aria-live="polite" className="mt-3 text-center text-sm text-[#d7e7f7]">{shots[shot].caption}</p>
            <div className="mt-3 flex items-center gap-2">
              <button type="button" className="btn-3d btn-ghost !px-3 !py-2" onClick={() => goShot(-1)} aria-label="Previous screenshot">
                <ChevronLeft size={18} />
              </button>
              {shots.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  className="shot-select"
                  aria-pressed={shot === index}
                  aria-label={`Show ${item.label}`}
                  onClick={() => setShot(index)}
                />
              ))}
              <button type="button" className="btn-3d btn-ghost !px-3 !py-2" onClick={() => goShot(1)} aria-label="Next screenshot">
                <ChevronRight size={18} />
              </button>
            </div>
            <button type="button" className="trailer-tile" aria-haspopup="dialog" onClick={() => setTrailer(true)}>
              <img src="/zomblitz-cover.webp" alt="" loading="lazy" width="540" height="960" />
              <span>Watch trailer<small>Zomblitz · 0:24</small></span>
              <Play aria-hidden="true" fill="currentColor" size={34} />
            </button>
            {trailer && (
              <GameDialog className="trailer-dialog" label="Zomblitz gameplay trailer" onClose={() => setTrailer(false)}>
                <button type="button" className="trailer-close" aria-label="Close trailer" onClick={() => setTrailer(false)}>
                  <X size={26} />
                </button>
                <video controls playsInline autoPlay poster="/zomblitz-cover.webp" src="/zomblitz-trailer.mp4"
                  aria-label="Zomblitz gameplay trailer" aria-describedby="trailer-description">
                  <a href="/zomblitz-trailer.mp4">Play the Zomblitz trailer</a>
                </video>
                <p className="sr-only" id="trailer-description">
                  A survivor escapes a horde, chooses Guardian Knives and evolves them into Blade Storm.
                  After eight minutes the Moon Reaper rises from the desert. Play free at www.zomblitz.com.
                  Music and game sound effects only.
                </p>
              </GameDialog>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
