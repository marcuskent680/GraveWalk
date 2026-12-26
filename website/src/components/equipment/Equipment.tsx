import { useMemo, useState } from "react"
import {
  crateOddsNote,
  currentEquipmentCount,
  epicUnlockNote,
  equipmentNote,
  equipmentSlots,
  gearCrates,
  mobilePacksPreview,
  rarities,
  upgradeTiers,
  type EquipmentItem,
  type EquipmentSlotId,
} from "../../data/equipment"
import { useApp } from "../../context/AppContext"
import { SlotIcon } from "../icons/SlotIcon"
import { SectionHeading } from "../ui/SectionHeading"
import { Button3D } from "../ui/Button3D"
import { ZombiePeek } from "../layout/ZombiePeek"

const slotLabels: Record<EquipmentSlotId, string> = {
  weapon: "Weapons",
  armour: "Armour",
  boots: "Boots",
  gloves: "Gloves",
  amulet: "Amulets",
}

function formatMods(mods: Record<string, number>) {
  const entries = Object.entries(mods)
  if (entries.length === 0) return "No bonus mods"
  return entries.map(([key, value]) => `${value > 0 ? "+" : ""}${value} ${key}`).join(" · ")
}

function packContents(gold: number, gems: number) {
  const parts = []
  if (gold) parts.push(`${gold.toLocaleString("en-GB")} gold`)
  if (gems) parts.push(`${gems.toLocaleString("en-GB")} diamonds`)
  return parts.join(" · ")
}

export function Equipment() {
  const { play } = useApp()
  const [slotId, setSlotId] = useState<EquipmentSlotId>("weapon")
  const slot = equipmentSlots.find((item) => item.id === slotId) ?? equipmentSlots[0]
  const [selected, setSelected] = useState<EquipmentItem>(slot.items[0])
  const [tierIndex, setTierIndex] = useState(0)
  const tier = upgradeTiers[tierIndex]
  const next = upgradeTiers[tierIndex + 1]

  const bonuses = useMemo(() => tier.bonusesBySlot[slotId] ?? {}, [tier, slotId])

  const selectSlot = (id: EquipmentSlotId) => {
    const nextSlot = equipmentSlots.find((item) => item.id === id) ?? equipmentSlots[0]
    setSlotId(id)
    setSelected(nextSlot.items[0])
    setTierIndex(0)
  }

  const forge = () => {
    if (!next) return
    setTierIndex((value) => value + 1)
    play("forge")
  }

  return (
    <section id="equipment" className="section-shell">
      <ZombiePeek src="/portraits/portrait-survivor-toon.webp" label="Survivor" />
      <div className="section-inner relative z-10">
        <SectionHeading
          kicker="Forge"
          title="Equipment & Rarities"
          copy={`${currentEquipmentCount} items are live now: 63 Weapons, 63 Armour, 63 Boots, 63 Gloves, and 63 Amulets.`}
        />
        <p className="mb-4 text-sm text-[#c9d8ea]">{equipmentNote}</p>
        <p className="mb-4 text-sm text-[#c9d8ea]">{epicUnlockNote}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {rarities.map((rarity) => (
            <span
              key={rarity.name}
              className={`chip rarity-${rarity.name.toLowerCase()}`}
              style={{ background: rarity.color, color: "#07111F" }}
            >
              {rarity.name}
            </span>
          ))}
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {upgradeTiers.map((item) => (
            <span key={item.tier} className="chip chip-cyan">
              Tier {item.tier}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {equipmentSlots.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn-3d !px-3 !py-2 text-xs ${slotId === item.id ? "btn-gold" : "btn-ghost"}`}
              onClick={() => selectSlot(item.id)}
            >
              <SlotIcon slot={item.id} className="size-6" />{slotLabels[item.id]} ({item.items.length})
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="locker-grid grid max-h-[min(70vh,720px)] gap-3 overflow-y-auto sm:grid-cols-2">
            {slot.items.map((item) => (
              <button
                key={item.id}
                aria-pressed={selected.id === item.id}
                type="button"
                className={`rarity-card rarity-${item.rarity.toLowerCase()} rounded-2xl bg-[#12243d] p-3 text-left ${
                  selected.id === item.id ? "ring-2 ring-white" : ""
                }`}
                onClick={() => {
                  setSelected(item)
                  setTierIndex(0)
                }}
              >
                <div className="flex items-center gap-3">
                  <SlotIcon slot={slot.id} item={item.id} />
                  <div>
                    <p className="font-chunky font-extrabold text-white">{item.name}</p>
                    <p className="text-xs" style={{ color: rarities[item.rarityIndex]?.color }}>
                      {item.rarity}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="panel forge-pane p-5">
            <p className="chip chip-cyan">Item inspection</p>
            <div className="forge-result" key={`${slot.id}-${selected.id}-${tier.tier}`}>
              <SlotIcon slot={slot.id} item={selected.id} className="size-16" />
              <h3 className="font-display text-3xl text-white">{selected.name}</h3>
            </div>
            <p className="text-sm text-[#b7c9dc]">
              {slotLabels[slot.id]} · {selected.rarity} · Source: {selected.source}
            </p>
            <p className="mt-2 text-[#d7e7f7]">{formatMods(selected.mods)}</p>
            <div className="panel-inset mt-4 p-4">
              <p className="font-chunky text-sm uppercase text-[#FFBE32]">Permanent upgrade tier</p>
              <p className="font-display text-5xl text-[#32D9FF]">{tier.tier}</p>
              <p className="text-sm text-[#d7e7f7]">Forge bonus: {formatMods(bonuses)}</p>
              {next ? (
                <p className="mt-2 text-sm text-[#b7c9dc]">
                  Next forge to {next.tier} costs {next.goldCostToReach} gold.
                </p>
              ) : (
                <p className="mt-2 text-sm text-[#48E890]">Maximum permanent tier reached.</p>
              )}
              <Button3D variant="orange" className="mt-3" onClick={forge} disabled={!next}>
                Forge Upgrade
              </Button3D>
            </div>
            <div className="mt-4">
              <p className="font-chunky text-sm uppercase text-[#32D9FF]">Gear crates</p>
              {gearCrates.map((crate) => (
                <p key={crate.id} className="mt-1 text-sm text-[#d7e7f7]">
                  {crate.name}: {crate.costDiamonds} diamonds ·{" "}
                  {crate.rarities.map((row) => `${row.rarity} ${row.oddsPercent}%`).join(" / ")}
                </p>
              ))}
              <p className="mt-2 text-sm text-[#b7c9dc]">{crateOddsNote}</p>
            </div>
            <div className="panel-inset mt-4 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-chunky text-sm uppercase text-[#FFBE32]">Mobile packs</p>
                <span className="chip chip-soon">Preview Mode / Upcoming</span>
              </div>
              <p className="mt-2 text-sm text-[#d7e7f7]">
                Mobile currency purchases and beginner packs are preview-only. Payments are off, and this page does not collect payment details.
              </p>
              <ul className="mt-3 space-y-2">
                {mobilePacksPreview.packs.map((pack) => (
                  <li key={pack.sku} className="text-sm text-[#d7e7f7]">
                    <span className="font-chunky font-extrabold text-white">{pack.name}</span>
                    {" · "}
                    {packContents(pack.gold, pack.gems)}
                    {" · Preview price "}
                    {pack.previewPriceGbp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
