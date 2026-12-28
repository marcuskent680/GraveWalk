import { useState } from "react"
import { PLAY_URL } from "../../data/gameMeta"
import { useApp } from "../../context/AppContext"
import { ZomblitzLogo } from "../icons/ZomblitzLogo"
import { Button3D } from "../ui/Button3D"

export function Footer() {
  const { triggerHorde, secretQuote } = useApp()
  const [crystalClicks, setCrystalClicks] = useState(0)
  const onCrystal = () => {
    const next = crystalClicks + 1
    setCrystalClicks(next)
    if (next >= 5) {
      triggerHorde()
      setCrystalClicks(0)
    }
  }
  return (
    <footer className="relative border-t-[3px] border-[#07111F] bg-[#0b1628] px-4 py-10">
      <div className="mx-auto flex w-[min(1180px,100%)] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <ZomblitzLogo compact onCrystalClick={onCrystal} />
          <p className="mt-3 max-w-md text-sm text-[#b7c9dc]">
            Official ZOMBLITZ site. Cartoon top-down zombie survival roguelite. Play free in your browser.
          </p>
          <p className="mt-2 text-sm text-[#d7e7f7]">Original game artwork · Created with Grok</p>
          <p className="text-sm text-[#d7e7f7]">Additional art, music and trailer narration created with ChatGPT.</p>
          <nav aria-label="Licences" className="mt-2 flex flex-wrap gap-x-5 text-sm text-[#d7e7f7]">
            <a className="py-2 underline underline-offset-4 hover:text-[#FFBE32]" href="/third-party-notices.txt">
              Third-party software notices
            </a>
            <a className="py-2 underline underline-offset-4 hover:text-[#FFBE32]" href="/fonts/OFL.txt">
              Font licences
            </a>
          </nav>
          {secretQuote ? <p className="mt-2 font-chunky text-[#FFBE32]">{secretQuote}</p> : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button3D href={PLAY_URL} external variant="play">
            Play Free
          </Button3D>
          <Button3D href="#updates" variant="ghost">
            Roadmap
          </Button3D>
        </div>
      </div>
    </footer>
  )
}
