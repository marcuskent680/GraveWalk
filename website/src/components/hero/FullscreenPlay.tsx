import { useRef, useState } from "react"
import { PLAY_URL } from "../../data/gameMeta"
import { Button3D } from "../ui/Button3D"

export function FullscreenPlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [showFallback, setShowFallback] = useState(false)

  if (!open) return null

  const launchFullscreen = async () => {
    const node = frameRef.current
    if (node && node.requestFullscreen) {
      try {
        await node.requestFullscreen()
        return
      } catch {
        setShowFallback(true)
      }
    }
    window.open(PLAY_URL, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#07111fcc] p-3" role="dialog" aria-modal="true" aria-label="Fullscreen play">
      <div className="panel flex h-[min(92vh,860px)] w-[min(1100px,100%)] flex-col overflow-hidden p-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl text-white">Fullscreen Play</h2>
          <div className="flex flex-wrap gap-2">
            <Button3D variant="gold" onClick={() => void launchFullscreen()}>
              Go Fullscreen
            </Button3D>
            <Button3D href={PLAY_URL} external variant="play">
              Open in New Tab
            </Button3D>
            <Button3D variant="ghost" onClick={onClose}>
              Close
            </Button3D>
          </div>
        </div>
        <p className="mb-2 text-sm text-[#c9d8ea]">
          If the embedded launcher is restricted, use Open in New Tab. Fullscreen is offered where the browser allows it.
        </p>
        {showFallback ? (
          <div className="panel-inset mb-2 p-3 text-sm text-[#d7e7f7]">
            Fullscreen was blocked. Open the game in a new tab, then use the browser fullscreen control.
          </div>
        ) : null}
        <iframe
          ref={frameRef}
          title="GRAVEWALK playable build"
          src={PLAY_URL}
          className="h-full min-h-[420px] w-full flex-1 rounded-xl border-2 border-[#07111F] bg-black"
          allow="fullscreen; autoplay; gamepad"
          onError={() => setShowFallback(true)}
        />
      </div>
    </div>
  )
}
