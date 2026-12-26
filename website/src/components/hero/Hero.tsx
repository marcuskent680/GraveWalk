import { useState, type MouseEvent } from "react"
import { motion } from "framer-motion"
import { PLAY_URL, gameMeta, liveHighlights } from "../../data/gameMeta"
import { upcomingFeatures } from "../../data/news"
import { useApp } from "../../context/AppContext"
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion"
import { Button3D } from "../ui/Button3D"
import { GravewalkLogo } from "../icons/GravewalkLogo"
import { EmberField } from "../layout/EmberField"
import { FullscreenPlay } from "./FullscreenPlay"

export function Hero() {
  const { showToast, play, triggerHorde } = useApp()
  const reduced = usePrefersReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [launcher, setLauncher] = useState(false)

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12
    setOffset({ x, y })
  }

  const share = async () => {
    play("click")
    const payload = {
      title: "GRAVEWALK",
      text: "The dead never stop. Neither should you. Play GRAVEWALK free.",
      url: PLAY_URL,
    }
    try {
      if (navigator.share) {
        await navigator.share(payload)
        showToast("Thanks for sharing GRAVEWALK")
        return
      }
    } catch {
      /* fall through to copy */
    }
    try {
      await navigator.clipboard.writeText(PLAY_URL)
      showToast("Play link copied")
    } catch {
      showToast(PLAY_URL)
    }
  }

  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden" onMouseMove={onMove}>
      <motion.img
        src="/art/hero-key-art.webp"
        alt="Cartoon survivor facing a zombie horde among glowing cyan crystals"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ transform: `scale(1.08) translate(${offset.x}px, ${offset.y}px)` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#101D32_92%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101D32] via-[#101D32aa] to-[#101D3266]" />
      <EmberField />
      <div className="relative z-10 mx-auto flex min-h-[92vh] w-[min(1180px,100%)] flex-col justify-end px-4 pb-12 pt-24">
        <GravewalkLogo onCrystalClick={triggerHorde} />
        <h1 className="font-display mt-4 max-w-3xl whitespace-pre-line text-5xl leading-[0.95] text-white cartoon-outline sm:text-7xl">
          {"THE DEAD NEVER STOP.\nNEITHER SHOULD YOU."}
        </h1>
        <p className="mt-4 max-w-xl whitespace-pre-line font-chunky text-xl text-[#d7f6ff] sm:text-2xl">
          {"Survive the horde. Evolve your arsenal.\nBecome humanity's last hope."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button3D href={PLAY_URL} external variant="play">
            Play Free
          </Button3D>
          <Button3D href="#gameplay" variant="gold">
            Explore the Game
          </Button3D>
          <Button3D variant="ghost" onClick={() => void share()}>
            Share Game
          </Button3D>
          <Button3D variant="orange" onClick={() => setLauncher(true)}>
            Fullscreen Play
          </Button3D>
        </div>
        <div className="panel mt-8 p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="chip chip-live">Live Now</span>
            <span className="text-sm text-[#b7c9dc]">{gameMeta.roundDurationLabel}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {liveHighlights.map((item) => (
              <div key={item.label} className="panel-inset px-3 py-3 text-center">
                <p className="font-display text-3xl text-[#32D9FF]">{item.value}</p>
                <p className="font-chunky text-xs uppercase tracking-wide text-[#d7e7f7]">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <span className="chip chip-soon">Upcoming</span>
            <p className="mt-2 text-sm text-[#c9d8ea]">{upcomingFeatures.join(" · ")}</p>
          </div>
        </div>
      </div>
      <FullscreenPlay open={launcher} onClose={() => setLauncher(false)} />
    </section>
  )
}
