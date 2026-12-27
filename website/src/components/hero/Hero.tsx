import { useState } from "react"
import { Maximize, Play, Share2 } from "lucide-react"
import { PLAY_URL, gameMeta, liveHighlights } from "../../data/gameMeta"
import { upcomingFeatures } from "../../data/news"
import { useApp } from "../../context/AppContext"
import { Button3D } from "../ui/Button3D"
import { GravewalkLogo } from "../icons/GravewalkLogo"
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

export function Hero() {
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
            <GravewalkLogo />
            <h1>THE DEAD NEVER STOP.<br />NEITHER SHOULD YOU.</h1>
            <p>Survive the horde. Evolve your arsenal.<br />Become humanity's last hope.</p>
            <div className="splash-buttons">
              <Button3D href={PLAY_URL} external variant="gold">
                <Play fill="currentColor" strokeWidth={3} /> Play Free
              </Button3D>
              <Button3D href="#gameplay" variant="ghost">
                <GameIcon name="patrol" className="size-8" />Explore the Game
              </Button3D>
            </div>
            <div className="extras">
              <button onClick={() => setLauncher(true)}><Maximize />Fullscreen Play</button>
              <button onClick={() => void share()}><Share2 />Share Game</button>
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
