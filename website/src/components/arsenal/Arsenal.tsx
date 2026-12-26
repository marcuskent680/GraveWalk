import { useMemo, useState } from "react"
import { GameDialog } from "../ui/GameDialog"
import { Search, X } from "lucide-react"
import {
  allAbilities,
  assaultAbilities,
  evolutions,
  supportAbilities,
  type Ability,
  type Evolution,
} from "../../data/abilities"
import { equipmentSlots } from "../../data/equipment"
import { AbilityIcon } from "../icons/AbilityIcon"
import { SlotIcon } from "../icons/SlotIcon"
import { SectionHeading } from "../ui/SectionHeading"
import { ZombiePeek } from "../layout/ZombiePeek"

type Tab = "Assault" | "Support" | "Evolutions" | "Equipment"

export function Arsenal() {
  const [tab, setTab] = useState<Tab>("Assault")
  const [query, setQuery] = useState("")
  const [ability, setAbility] = useState<Ability | null>(null)
  const [evolution, setEvolution] = useState<Evolution | null>(null)

  const q = query.trim().toLowerCase()

  const abilityList = useMemo(() => {
    const source = tab === "Assault" ? assaultAbilities : tab === "Support" ? supportAbilities : allAbilities
    return source.filter((item) => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q))
  }, [q, tab])

  const evoList = useMemo(
    () =>
      evolutions.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.recipe.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      ),
    [q],
  )

  const gearList = useMemo(() => {
    return equipmentSlots.flatMap((slot) =>
      slot.items
        .filter((item) => item.name.toLowerCase().includes(q) || slot.name.toLowerCase().includes(q))
        .map((item) => ({ ...item, slot: slot.id, slotName: slot.name })),
    )
  }, [q])

  const openAbility = (item: Ability) => {
    setAbility(item)
    setEvolution(null)
  }

  return (
    <section id="arsenal" className="section-shell">
      <ZombiePeek src="/portraits/portrait-runner-toon.webp" side="right" label="Runner" />
      <div className="section-inner relative z-10">
        <SectionHeading
          kicker="Encyclopaedia"
          title="Interactive Arsenal"
          copy="Filter assault, support, evolutions, and equipment. Search instantly, then open a card for Lv. 1 → Lv. 5 steps and both evolution recipes."
        />
        <div className="panel p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="arsenal-tabs flex flex-wrap gap-2" role="group" aria-label="Arsenal categories">
              {(
                [
                  ["Assault", `Assault (${assaultAbilities.length})`],
                  ["Support", `Support (${supportAbilities.length})`],
                  ["Evolutions", `Evolutions (${evolutions.length})`],
                  ["Equipment", `Equipment (${equipmentSlots.reduce((n, s) => n + s.items.length, 0)})`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={tab === id}
                  className={`btn-3d !px-3 !py-2 text-xs ${tab === id ? "btn-gold" : "btn-ghost"}`}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#32D9FF]" size={16} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the encyclopaedia"
                className="w-full rounded-xl border-[3px] border-[#07111F] bg-[#0d1a2c] py-2 pl-9 pr-3 text-white"
                aria-label="Search arsenal"
              />
            </label>
          </div>

          {(tab === "Equipment" ? gearList : tab === "Evolutions" ? evoList : abilityList).length === 0 && (
            <p className="p-6 text-center" role="status">No matches. Try a different search.</p>
          )}
          {tab === "Assault" || tab === "Support" ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {abilityList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="panel-inset flex items-center gap-3 p-3 text-left hover:border-[#32D9FF]"
                  onClick={() => openAbility(item)}
                >
                  <AbilityIcon icon={item.icon} category={item.category} title={item.name} />
                  <span>
                    <span className="block font-chunky font-extrabold text-white">{item.name}</span>
                    <span className="block text-xs text-[#b7c9dc]">{item.description}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {tab === "Evolutions" ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {evoList.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`panel-inset p-3 text-left ${evolution?.name === item.name ? "border-[#FFBE32]" : ""}`}
                  onClick={() => {
                    setEvolution(item)
                    const base = allAbilities.find((abilityItem) => abilityItem.name === item.baseName) ?? null
                    setAbility(base)
                  }}
                >
                  <div className="flex items-center gap-3">
                    <AbilityIcon icon={item.icon} category="Evolution" title={item.name} />
                    <div>
                      <p className="font-chunky font-extrabold text-[#FFBE32]">{item.name}</p>
                      <p className="text-xs text-[#b7c9dc]">{item.recipe}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[#d7e7f7]">{item.description}</p>
                </button>
              ))}
            </div>
          ) : null}

          {tab === "Equipment" ? (
            <div className="mt-4 grid max-h-[min(70vh,720px)] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
              {gearList.map((item) => (
                <a
                  key={`${item.slot}-${item.id}`}
                  href="#equipment"
                  className={`rarity-card rarity-${item.rarity.toLowerCase()} rounded-2xl bg-[#12243d] p-3`}
                >
                  <div className="flex items-center gap-3">
                    <SlotIcon slot={item.slot} item={item.id} />
                    <div>
                      <p className="font-chunky font-extrabold text-white">{item.name}</p>
                      <p className="text-xs text-[#b7c9dc]">
                        {item.slotName} · {item.rarity}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {ability ? (
        <GameDialog className="ability-dialog" label={`${ability.name} details`} onClose={() => setAbility(null)}>
          <aside className="panel relative z-10 max-h-[92vh] w-full overflow-y-auto p-5 sm:h-full sm:max-w-md">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <AbilityIcon icon={ability.icon} category={ability.category} title={ability.name} className="h-14 w-14" />
                <div>
                  <p className="chip chip-cyan">{ability.category}</p>
                  <h3 className="font-display text-3xl text-white">{ability.name}</h3>
                </div>
              </div>
              <button type="button" className="btn-3d btn-ghost !px-3 !py-2" onClick={() => setAbility(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <p className="text-[#d7e7f7]">{ability.description}</p>
            <h4 className="mt-4 font-chunky text-lg font-extrabold text-[#32D9FF]">Lv. 1 → Lv. 5</h4>
            <ol className="mt-2 space-y-2">
              {ability.upgradeProgression.map((step) => (
                <li key={step.level} className="panel-inset px-3 py-2 text-sm">
                  <span className="font-chunky font-extrabold text-[#FFBE32]">Lv. {step.level}</span> — {step.effect}
                </li>
              ))}
            </ol>
            <h4 className="mt-4 font-chunky text-lg font-extrabold text-[#A769FF]">Evolution paths</h4>
            <div className="mt-2 space-y-2">
              {ability.evolutions.map((evo) => (
                <button
                  key={evo.name}
                  type="button"
                  className={`panel-inset w-full p-3 text-left ${evolution?.name === evo.name ? "border-[#FFBE32]" : ""}`}
                  onClick={() => setEvolution(evo)}
                >
                  <AbilityIcon icon={evo.icon} className="float-left mr-3 size-11" />
                  <p className="font-chunky font-extrabold text-[#FFBE32]">{evo.name}</p>
                  <p className="text-sm text-[#d7e7f7]">{evo.recipe}</p>
                  <p className="text-sm text-[#b7c9dc]">{evo.description}</p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-[#32D9FF]">Partner: {evo.partnerName}</p>
                </button>
              ))}
            </div>
          </aside>
        </GameDialog>
      ) : null}
    </section>
  )
}
