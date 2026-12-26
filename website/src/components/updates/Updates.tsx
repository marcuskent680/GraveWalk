import { useEffect, useState } from "react"
import { latestUpdates, roadmap } from "../../data/news"
import { useApp } from "../../context/AppContext"
import { SectionHeading } from "../ui/SectionHeading"
import { Button3D } from "../ui/Button3D"
import { ZombiePeek } from "../layout/ZombiePeek"

type Tab = "updates" | "roadmap" | "community"

interface Suggestion {
  id: string
  text: string
}

const STORE_KEY = "gravewalk-suggestions"

export function Updates() {
  const { showToast } = useApp()
  const [tab, setTab] = useState<Tab>("updates")
  const [filter, setFilter] = useState<"all" | "live" | "upcoming">("all")
  const [draft, setDraft] = useState("")
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY)
      if (raw) setSuggestions(JSON.parse(raw) as Suggestion[])
    } catch {
      setSuggestions([])
    }
  }, [])

  const persist = (next: Suggestion[]) => {
    setSuggestions(next)
    localStorage.setItem(STORE_KEY, JSON.stringify(next))
  }

  const addSuggestion = () => {
    const text = draft.trim()
    if (!text) return
    persist([{ id: String(Date.now()), text }, ...suggestions])
    setDraft("")
    showToast("Suggestion saved on this device")
  }

  const copySuggestion = async () => {
    const text = draft.trim() || suggestions[0]?.text
    if (!text) {
      showToast("Write a suggestion first")
      return
    }
    try {
      await navigator.clipboard.writeText(text)
      showToast("Suggestion copied")
    } catch {
      showToast(text)
    }
  }

  const visibleRoadmap = roadmap.filter((item) => filter === "all" || item.status === filter)

  return (
    <section id="updates" className="section-shell">
      <ZombiePeek src="/portraits/portrait-boss-toon.webp" side="right" label="Boss" />
      <div className="section-inner relative z-10">
        <SectionHeading
          kicker="Studio desk"
          title="News, Patch Notes & Roadmap"
          copy="Studio notes from the live expedition: campaign, arsenal, mastery, and the 315-piece armoury, plus what is still on the horizon."
        />
        <div className="mb-4 flex flex-wrap gap-2">
          {(
            [
              ["updates", "Latest Updates"],
              ["roadmap", "Roadmap"],
              ["community", "Community Suggestions"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`btn-3d !px-3 !py-2 text-xs ${tab === id ? "btn-play" : "btn-ghost"}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "updates" ? (
          <div className="grid gap-4 md:grid-cols-2">
            {latestUpdates.map((entry) => (
              <article key={entry.id} className="panel p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip chip-live">Live Now</span>
                  <span className="chip chip-cyan">{entry.tag}</span>
                </div>
                <h3 className="font-display mt-3 text-2xl text-white">{entry.title}</h3>
                <p className="mt-2 text-[#d7e7f7]">{entry.summary}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#c9d8ea]">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : null}

        {tab === "roadmap" ? (
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {(["all", "live", "upcoming"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`btn-3d !px-3 !py-2 text-xs ${filter === id ? "btn-gold" : "btn-ghost"}`}
                  onClick={() => setFilter(id)}
                >
                  {id === "all" ? "All" : id === "live" ? "Live Now" : "Upcoming"}
                </button>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {visibleRoadmap.map((item) => (
                <article key={item.id} className="panel p-4">
                  <span className={`chip ${item.status === "live" ? "chip-live" : "chip-soon"}`}>
                    {item.status === "live" ? "Live Now" : "Upcoming"}
                  </span>
                  <h3 className="font-display mt-2 text-2xl text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#c9d8ea]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "community" ? (
          <div className="panel p-5">
            <p className="text-[#d7e7f7]">
              Leave a local wishlist note for the studio. Suggestions stay on this device. This board does not collect payment or publish public counts.
            </p>
            <label className="mt-4 block">
              <span className="font-chunky text-sm uppercase text-[#32D9FF]">Your suggestion</span>
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                rows={4}
                className="mt-2 w-full rounded-xl border-[3px] border-[#07111F] bg-[#0d1a2c] p-3 text-white"
                placeholder="A new zone, a boss idea, a quality-of-life tweak..."
              />
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button3D variant="emerald" onClick={addSuggestion}>
                Save Suggestion
              </Button3D>
              <Button3D variant="ghost" onClick={() => void copySuggestion()}>
                Copy Suggestion
              </Button3D>
              <Button3D
                variant="gold"
                href={`mailto:?subject=${encodeURIComponent("GRAVEWALK suggestion")}&body=${encodeURIComponent(draft || suggestions[0]?.text || "")}`}
              >
                Email Suggestion
              </Button3D>
            </div>
            <ul className="mt-5 space-y-2">
              {suggestions.map((item) => (
                <li key={item.id} className="panel-inset flex items-start justify-between gap-3 p-3">
                  <p className="text-sm text-[#d7e7f7]">{item.text}</p>
                  <button
                    type="button"
                    className="text-xs font-bold uppercase text-[#FF713D]"
                    onClick={() => persist(suggestions.filter((row) => row.id !== item.id))}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}
