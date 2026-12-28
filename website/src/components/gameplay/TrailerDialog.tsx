import { X } from "lucide-react"
import { GameDialog } from "../ui/GameDialog"

const trailerVersion = "uk-275f78b7"
const trailerUrl = `/zomblitz-trailer.mp4?v=${trailerVersion}`
const captionsUrl = `/zomblitz-en.vtt?v=${trailerVersion}`

// Only mount on a user gesture. The homepage stays light, even on mobile data.
export function TrailerDialog({ onClose }: { onClose: () => void }) {
  return (
    <GameDialog className="trailer-dialog" label="Zomblitz gameplay trailer" onClose={onClose}>
      <button type="button" className="trailer-close" aria-label="Close trailer" onClick={onClose}>
        <X size={26} />
      </button>
      <video controls playsInline autoPlay poster="/zomblitz-cover.webp"
        src={trailerUrl}
        aria-label="Zomblitz gameplay trailer" aria-describedby="trailer-description">
        <track kind="captions" label="English (UK)" srcLang="en-GB" src={captionsUrl} />
        <a href={trailerUrl}>Play the Zomblitz trailer</a>
      </video>
      <p className="sr-only" id="trailer-description">
        In-game demonstrations with AI narration and music. A survivor fights through a horde. Blade Storm surrounds him with two rings of knives
        and Vortex Axe pulls the zombies together. You can earn everything by playing
        without buying packs or gear. In a slow-motion encounter at eight minutes, the survivor faces the Moon Reaper
        with just four hit points left.
        Play Zomblitz free at www.zomblitz.com.
      </p>
    </GameDialog>
  )
}
