import { useState } from "react"
import {
  crateOddsNote, currentEquipmentCount, epicUnlockNote, equipmentNote,
  equipmentSlots, gearCrates, mobilePacksPreview, rarities, upgradeTiers,
  type EquipmentItem, type RarityName,
} from "../../data/equipment"
import { useApp } from "../../context/AppContext"
import { GameIcon } from "../icons/GameIcon"
import { SlotIcon } from "../icons/SlotIcon"
import { SectionHeading } from "../ui/SectionHeading"
import { Button3D } from "../ui/Button3D"
import { ZombiePeek } from "../layout/ZombiePeek"

const amounts = new Intl.NumberFormat("en-GB")
const labels: Record<string, string> = {
  hp: "HP", heal: "HP per 5s", crit: "critical chance", rate: "fire rate",
  magnet: "starting pull", block: "block", speed: "speed", gold: "gold", damage: "damage",
}

function formatMods(mods: Record<string, number>) {
  return Object.entries(mods).map(([key, value]) =>
    `${value > 0 ? "+" : ""}${value}${["hp", "heal"].includes(key) ? "" : "%"} ${labels[key] ?? key}`
  ).join(" · ") || "Standard issue"
}

function Crates() {
  return (
    <div id="crates" className="scroll-mt-28">
      <div className="grid gap-4 md:grid-cols-3">
        {gearCrates.map((crate) => (
          <article key={crate.id} className={`supply-card supply-${crate.style}`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-3xl text-white">{crate.name}</h3>
              <span className="chip">10 for 8</span>
            </div>
            <img src={`/art/crate-${crate.style}.svg`} width="170" height="119" alt="" loading="lazy" />
            <div className="supply-price">
              <span>Single <b><GameIcon name="gem" className="size-6" />{crate.costDiamonds}</b></span>
              <span>10 crates <b><GameIcon name="gem" className="size-6" />{amounts.format(crate.tenCostDiamonds)}</b></span>
            </div>
            <ul>
              {crate.rarities.map(({rarity,oddsPercent}) => (
                <li key={rarity}>
                  <span className={`rarity-${rarity.toLowerCase()}`}>{rarity}</span>
                  <strong>{oddsPercent}%</strong>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-5 text-[#c9d8ea]">{crateOddsNote}</p>
      <div className="daily-strip panel-inset my-5 flex items-center gap-4 p-4">
        <GameIcon name="tasks" className="hidden size-14 shrink-0 sm:block" />
        <div>
          <h3 className="font-display text-2xl text-[#60ebe5]">Earn up to 60 diamonds a day</h3>
          <p>Play chapters or trials to complete three daily missions worth 10, 20 and 30 diamonds. Claim them in Missions before local midnight. The shop’s free daily supplies are separate.</p>
        </div>
      </div>
    </div>
  )
}

function Packs() {
  return (
    <details className="panel-inset mt-7 p-4">
      <summary className="cursor-pointer font-chunky text-lg text-[#ffda78]">Mobile packs · Price preview</summary>
      <p className="my-3 text-[#c9d8ea]">All progression is available through play. Payments are off. These prices are for preview only.</p>
      <div className="grid gap-5 md:grid-cols-3">
        {["Bundles", "Diamonds", "Gold"].map((group,i) => (
          <div key={group}>
            <h4 className="mb-2 font-display text-2xl text-[#80e7ff]">{group}</h4>
            {mobilePacksPreview.packs.filter(p => (p.gold && p.gems ? 0 : p.gems ? 1 : 2) === i).map(p => (
              <div className="flex justify-between gap-2 border-t border-white/15 py-2" key={p.sku}>
                <div>{p.name}
                  {i===0 && <small className="block text-[#bed6ec]">{amounts.format(p.gold)} gold · {amounts.format(p.gems)} diamonds</small>}
                </div>
                <strong className="text-[#ffe38a]">{p.previewPriceGbp}</strong>
              </div>
            ))}
          </div>
        ))}
      </div>
    </details>
  )
}

export function Equipment() {
  const { play } = useApp()
  const [slot, setSlot] = useState(equipmentSlots[0])
  const [filter, setFilter] = useState<RarityName | "All">("All")
  const [selected, setSelected] = useState<EquipmentItem>(slot.items.find(o => o.rarity === "Ultra")!)
  const [tierIndex, setTierIndex] = useState(0)
  const tier = upgradeTiers[tierIndex]
  const cap = rarities[selected.rarityIndex].maxTier
  const next = tier.tier === cap ? undefined : upgradeTiers[tierIndex + 1]
  const totals = { ...selected.mods }
  for (const [key, amount] of Object.entries(tier.bonusesBySlot[slot.id])) totals[key] = (totals[key] ?? 0) + amount
  const sorted = [...slot.items].sort((a,b) => b.rarityIndex - a.rarityIndex)
  const visible = sorted.filter(item => filter === "All" || item.rarity === filter)
  const select = (item: EquipmentItem) => { setSelected(item); setTierIndex(0) }
  const forge = () => {
    if (!next) return
    setTierIndex(next.rankIndex)
    play("forge")
  }
  return (
    <section id="equipment" className="section-shell">
      <ZombiePeek src="/portraits/portrait-survivor-toon.webp" label="Survivor" />
      <div className="section-inner relative z-10">
        <SectionHeading kicker="Gear crates" title="Equipment & rarities"
          copy={`Collect ${currentEquipmentCount} pieces across five slots. Hunt for Bloodmoon, Hellforge and Redshift gear in the red Ultra crate. Spend diamonds on a single crate or get ten for the price of eight.`} />
        <Crates />
        <h3 className="mt-9 font-display text-4xl">Try the forge</h3>
        <p className="mt-2 text-[#c9d8ea]">{equipmentNote} {epicUnlockNote}</p>
        <div className="my-5 flex flex-wrap gap-3">
          {equipmentSlots.map((s) => (
            <button type="button" key={s.id} aria-pressed={s === slot}
              className={`btn-3d !px-3 !py-2 ${s === slot ? "btn-gold" : "btn-ghost"}`}
              onClick={() => { setSlot(s); select(s.items[selected.id]) }}>
              <SlotIcon slot={s.id} className="size-6" />{s.name} ({s.items.length})
            </button>
          ))}
        </div>
        <div className="rarity-filters mb-4 flex flex-wrap gap-2">
          {(["All", ...rarities.map(r => r.name)] as const).map(name => (
            <button type="button" key={name} aria-pressed={filter === name}
              className={`chip rarity-${name.toLowerCase()}`}
              onClick={() => {
                setFilter(name)
                if (name !== "All" && selected.rarity !== name) select(sorted.find(o => o.rarity === name)!)
              }}>{name}</button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div key={slot.id+filter} className="locker-grid grid max-h-[min(64vh,640px)] content-start gap-3 overflow-y-auto p-2 pb-4 sm:grid-cols-2">
            {visible.map(item => (
              <button key={item.id} type="button" aria-pressed={selected.id === item.id}
                className={`rarity-card rarity-${item.rarity.toLowerCase()} flex items-center gap-3 rounded-2xl bg-[#12243d] p-3 text-left`}
                onClick={() => select(item)}>
                <SlotIcon slot={slot.id} item={item.id} className="size-12 shrink-0" />
                <span>
                  <span className="block font-chunky font-extrabold text-white">{item.name}</span>
                  <span className="text-sm text-[#cbdff6]">{item.rarity} · Max {rarities[item.rarityIndex].maxTier}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="panel forge-pane p-5">
            <p className="chip chip-cyan">Forge preview</p>
            <div className="forge-result mt-4" key={`${slot.id}-${selected.id}-${tier.tier}`}>
              <SlotIcon slot={slot.id} item={selected.id} className="size-16 shrink-0" />
              <h3 className="font-display text-3xl text-white">{selected.name}</h3>
            </div>
            <p className="mt-2 text-sm text-[#c8ddf6]">{selected.rarity} · {selected.source}</p>
            <div className="panel-inset mt-4 p-4">
              <p className="font-chunky text-sm uppercase text-[#FFBE32]">Tier {tier.tier} of {cap}</p>
              <div className="tier-track my-3">
                {upgradeTiers.map(t => (
                  <button type="button" key={t.tier} aria-pressed={tier === t} disabled={t.rankIndex > upgradeTiers.findIndex(u=>u.tier===cap)}
                    onClick={()=>setTierIndex(t.rankIndex)}>{t.tier}</button>
                ))}
              </div>
              <p aria-live="polite">{formatMods(totals)}</p>
              <p className="mt-3 text-[#bcd5e9]">{next ? `Reach ${next.tier} for ${amounts.format(next.goldCostToReach)} gold, or combine one matching spare for free.` : "Maximum tier reached."}</p>
              <Button3D variant="orange" className="mt-4" onClick={next ? forge : () => setTierIndex(0)}>
                {next ? `Preview ${next.tier} tier` : "Reset preview"}
              </Button3D>
            </div>
            <p className="mt-4 text-sm text-[#bdd1e5]">In the game, open Gear and select Combine gear. You keep the original item and its rarity.</p>
          </div>
        </div>
        <Packs />
      </div>
    </section>
  )
}
