import { useEffect, useMemo, useState } from "react"
import { Menu, Volume2, VolumeX, X } from "lucide-react"
import { PLAY_URL } from "../../data/gameMeta"
import { useApp } from "../../context/AppContext"
import { Button3D } from "../ui/Button3D"
import { GravewalkLogo } from "../icons/GravewalkLogo"
import { CrystalIcon } from "../icons/CrystalIcon"

const links = [
  { href: "#home", label: "Home" },
  { href: "#gameplay", label: "Gameplay" },
  { href: "#arsenal", label: "Arsenal" },
  { href: "#mastery", label: "Mastery" },
  { href: "#world", label: "World" },
  { href: "#updates", label: "Updates" },
]

export function Navbar() {
  const { muted, toggleMute, triggerHorde } = useApp()
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [crystalClicks, setCrystalClicks] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const level = useMemo(() => Math.min(6, Math.max(1, Math.floor(progress * 5) + 1)), [progress])

  const onCrystal = () => {
    const next = crystalClicks + 1
    setCrystalClicks(next)
    if (next >= 5) {
      triggerHorde()
      setCrystalClicks(0)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-[#07111F] bg-[#101D32]/95 backdrop-blur-sm">
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <div className="mx-auto flex w-[min(1180px,100%)] items-center justify-between gap-2 px-2 py-2 sm:gap-3 sm:px-3">
        <div className="flex min-w-0 items-center gap-2">
          <GravewalkLogo compact onCrystalClick={onCrystal} />
          <a href="#home" className="sr-only">
            GRAVEWALK home
          </a>
        </div>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-2 font-chunky text-sm font-bold uppercase tracking-wide text-[#d7e7f7] hover:bg-[#193454] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            className="btn-3d btn-ghost !px-2.5 !py-2 sm:!px-3"
            onClick={toggleMute}
            aria-pressed={!muted}
            aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <Button3D href={PLAY_URL} external variant="play" className="!px-2.5 !py-2 text-xs sm:!px-3 sm:text-sm">
            <span className="sm:hidden">Play</span>
            <span className="hidden sm:inline">Play Now</span>
          </Button3D>
          <span className="lg:hidden">
            <button
              type="button"
              className="btn-3d btn-ghost !px-2.5 !py-2"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </span>
        </div>
      </div>
      {open ? (
        <nav id="mobile-drawer" className="border-t-2 border-[#193454] bg-[#12243d] px-4 py-3 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 font-chunky text-base font-bold uppercase text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
      <div className="relative h-3 bg-[#07111F]" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#32D9FF] via-[#48E890] to-[#FFBE32]"
          style={{ width: `${progress * 100}%` }}
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-[#101D32] px-2 py-0.5 text-[10px] font-chunky font-extrabold uppercase text-[#32D9FF]">
          <CrystalIcon className="h-3 w-3" glowing={false} />
          LVL {level} → LVL 6
        </div>
      </div>
      <span className="sr-only">Scroll progress level {level} of 6</span>
    </header>
  )
}
