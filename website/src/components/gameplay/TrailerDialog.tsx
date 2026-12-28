import { X } from "lucide-react"
import { GameDialog } from "../ui/GameDialog"

// Only mount on a user gesture. The homepage stays light, even on mobile data.
export function TrailerDialog({ onClose }: { onClose: () => void }) {
  return (
    <GameDialog className="trailer-dialog" label="Zomblitz gameplay trailer" onClose={onClose}>
      <button type="button" className="trailer-close" aria-label="Close trailer" onClick={onClose}>
        <X size={26} />
      </button>
      <video controls playsInline autoPlay poster="/zomblitz-cover.webp"
        src="/zomblitz-trailer.mp4?v=4hp-voice2"
        aria-label="Zomblitz gameplay trailer" aria-describedby="trailer-description">
        <track kind="captions" label="English" srcLang="en" src="/zomblitz-en.vtt" />
        <a href="/zomblitz-trailer.mp4?v=4hp-voice2">Play the Zomblitz trailer</a>
      </video>
      <p className="sr-only" id="trailer-description">
        A survivor escapes a horde and evolves Guardian Knives into Blade Storm.
        The narrator explains that you can earn everything by playing without buying packs or gear.
        After eight minutes, the Moon Reaper rises from the desert. You have just four hit points left.
        Play Zomblitz free at www.zomblitz.com.
      </p>
    </GameDialog>
  )
}
