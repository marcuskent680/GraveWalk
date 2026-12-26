import { useEffect, useRef, useState } from "react"
import { Menu, Volume2, VolumeX, X, Play } from "lucide-react"
import { PLAY_URL } from "../../data/gameMeta"
import { useApp } from "../../context/AppContext"
import { Button3D } from "../ui/Button3D"
import { GravewalkLogo } from "../icons/GravewalkLogo"

const links = ["Home", "Gameplay", "Arsenal", "Mastery", "World", "Equipment", "Updates"]

export function Navbar() {
  const { muted, toggleMute, triggerHorde } = useApp()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("Home")
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const taps = useRef(0)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = () => {
      const end = document.documentElement.scrollHeight - window.innerHeight
      const fraction = Math.max(0, Math.min(1, window.scrollY / Math.max(end, 1)))
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`
      const current = links.findLast((label) => {
        const section = document.getElementById(label.toLowerCase())
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35
      })
      setActive(fraction === 1 ? "Updates" : current ?? "Home")
    }
    sync()
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)
    return () => {
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        menu.current?.focus()
      }
    }
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", escape)
    document.addEventListener("pointerdown", outside)
    return () => {
      document.removeEventListener("keydown", escape)
      document.removeEventListener("pointerdown", outside)
    }
  }, [open])

  const onCrystal = () => {
    if (++taps.current === 5) {
      triggerHorde()
      taps.current = 0
    }
  }

  return (
    <header className="topbar" ref={header}>
      <a className="skip-link" href="#home">Skip to content</a>
      <div className="nav-inner" onClick={event => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false)
        }}>
        <GravewalkLogo compact onCrystalClick={onCrystal} />
        <div className="nav-actions">
          <button type="button" className="sound-btn" onClick={toggleMute} aria-pressed={!muted}
            aria-label={muted ? "Unmute interface sounds" : "Mute interface sounds"}>
            {muted ? <VolumeX size={21} /> : <Volume2 size={21} />}
          </button>
          <Button3D href={PLAY_URL} external variant="gold" className="nav-play">
            <Play fill="currentColor" size={17} strokeWidth={3} />
            <span>Play<span className="hidden sm:inline"> Now</span></span>
          </Button3D>
          <button ref={menu} type="button" className="nav-burger" aria-expanded={open} aria-controls="navigation"
            aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" data-open={open} aria-label="Primary">
          {links.map(label => (
            <a key={label} href={`#${label.toLowerCase()}`} aria-current={label === active ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="nav-progress" ref={progress} aria-hidden="true" />
    </header>
  )
}
