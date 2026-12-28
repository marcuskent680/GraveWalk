import { useState } from "react"
import { CirclePlay, Maximize, Play, Share2 } from "lucide-react"
import { PLAY_URL, gameMeta, liveHighlights } from "../../data/gameMeta"
import { upcomingFeatures } from "../../data/news"
import { useApp } from "../../context/AppContext"
import { Button3D } from "../ui/Button3D"
import { ZomblitzLogo } from "../icons/ZomblitzLogo"
import { GameIcon } from "../icons/GameIcon"
import { EmberField } from "../layout/EmberField"
import { FullscreenPlay } from "./FullscreenPlay"

const highlights: Record<typeof liveHighlights[number]["label"], string> = {
  Chapters: "map", Bosses: "skull", Abilities: "home", Evolutions: "talents",
  "Mastery Trees": "xp", Equipment: "gear",
}

const targets: Record<string, string> = {
  Chapters: "world", Bosses: "bosses", Abilities: "arsenal", Evolutions: "arsenal",
  "Mastery Trees": "mastery", Equipment: "equipment",
}

export function Hero({ onTrailer }: { onTrailer: () => void }) {
  const { showToast, play } = useApp()
  const [launcher, setLauncher] = useState(false)

  const share = async () => {
    play("click")
    const payload = {
      title: "ZOMBLITZ",
      text: "The dead never stop. Neither should you. Play ZOMBLITZ free.",
      url: PLAY_URL,
    }
    try {
      if (navigator.share) {
        await navigator.share(payload)
        showToast("Thanks for sharing ZOMBLITZ")
        return
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return
    }
    try {
      await navigator.clipboard.writeText(PLAY_URL)
      showToast("Play link copied")
    } catch {
      showToast(PLAY_URL)
    }
  }

  return (
    <section id="home" aria-label="Zomblitz" className="relative z-20">
      <div className="splash">
        <div className="splash-scene">
          <img src="/art/hero-key-art.webp" alt="Zomblitz key art: the survivor racing through the forest with walkers close behind"
            width="1983" height="793" fetchPriority="high" />
          <EmberField count={12} crystals={false} />
        </div>
        <div className="splash-frame">
          <div className="splash-copy">
            <ZomblitzLogo />
            <h1>THE DEAD NEVER STOP.<br />NEITHER SHOULD YOU.</h1>
            <p>Survive the horde. Evolve your arsenal.<br />Become humanity's last hope.</p>
            <div className="splash-buttons">
              <Button3D href={PLAY_URL} external variant="gold">
                <Play fill="currentColor" strokeWidth={3} /> Play Free
              </Button3D>
              <Button3D variant="ghost" type="button" aria-haspopup="dialog" onClick={onTrailer}>
                <CirclePlay aria-hidden="true" strokeWidth={2.5} /> Watch trailer
              </Button3D>
            </div>
            <div className="extras">
              <a href="#gameplay"><GameIcon name="patrol" className="size-6" />Explore</a>
              <button onClick={() => setLauncher(true)}><Maximize /><span>Fullscreen<span className="extra-label"> Play</span></span></button>
              <button onClick={() => void share()}><Share2 /><span>Share<span className="extra-label"> Game</span></span></button>
            </div>
          </div>
        </div>
      </div>
      <div className="scoreboard">
        <div className="stats-band">
          {liveHighlights.map(({ label, value }) => (
            <a href={`#${targets[label]}`} key={label}>
              <GameIcon name={highlights[label]} />
              <div><b>{value}</b><span>{label}</span></div>
            </a>
          ))}
        </div>
        <div className="round-strip">
          <span className="live-dot">Live Now</span>
          <span>{gameMeta.roundDurationLabel}</span>
          <details className="z-20">
            <summary>Upcoming</summary>
            <ul>{upcomingFeatures.map(item => <li key={item}>{item}</li>)}</ul>
          </details>
        </div>
      </div>
      <FullscreenPlay open={launcher} onClose={() => setLauncher(false)} />
    </section>
  )
}
