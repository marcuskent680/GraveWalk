import { useEffect, useMemo, useState } from "react"
import { AbilityIcon } from "../icons/AbilityIcon"
import { useReducedMotion } from "framer-motion"
import * as m from "framer-motion/m"
import {
  DEMO_POINTS,
  masteryCategories,
  masteryTotals,
  masteryTrees,
  type MasteryCategory,
  type MasteryNode,
  type MasteryTree,
} from "../../data/mastery"
import { useApp } from "../../context/AppContext"
import { SectionHeading } from "../ui/SectionHeading"
import { Button3D } from "../ui/Button3D"
import { ZombiePeek } from "../layout/ZombiePeek"

function canUnlock(tree: MasteryTree, node: MasteryNode, unlocked: Set<number>): boolean {
  if (unlocked.has(node.index)) return false
  if (node.requires.includes("any_two_branches_complete")) {
    const complete = [1, 2, 3].filter((branch) => {
      const tier1 = tree.nodes.find((n) => n.role === "tier1" && n.branchIndex === branch)
      const tier2 = tree.nodes.find((n) => n.role === "tier2" && n.branchIndex === branch)
      return Boolean(tier1 && tier2 && unlocked.has(tier1.index) && unlocked.has(tier2.index))
    })
    return complete.length >= 2
  }
  return node.requires.every((req) => typeof req === "number" && unlocked.has(req))
}

function AnimatedCount({ value, label }: { value: number; label: string }) {
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900)
      setShown(Math.round(value * t))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, reduced])
  return (
    <div className="panel-inset px-3 py-4 text-center">
      <p className="font-display text-3xl text-[#32D9FF] sm:text-4xl">{reduced ? value : shown}</p>
      <p className="font-chunky text-xs uppercase tracking-wide text-[#d7e7f7]">{label}</p>
    </div>
  )
}

const survivorIcons: Record<string, string> = {
  hp: "heart", damage: "scope", rate: "belt", speed: "drink", greed: "notes",
}

const positions: Record<number, { x: number; y: number }> = {
  0: { x: 50, y: 86 },
  1: { x: 18, y: 62 },
  2: { x: 50, y: 62 },
  3: { x: 82, y: 62 },
  4: { x: 18, y: 36 },
  5: { x: 50, y: 36 },
  6: { x: 82, y: 36 },
  7: { x: 50, y: 12 },
}

export function Mastery() {
  const { play } = useApp()
  const [category, setCategory] = useState<MasteryCategory>("Survivor")
  const trees = masteryTrees.filter((tree) => tree.category === category)
  const [treeId, setTreeId] = useState(trees[0]?.id ?? "hp")
  const tree = masteryTrees.find((item) => item.id === treeId && item.category === category) ?? trees[0]
  const treeKey = `${category}-${tree?.id}`
  const [unlocked, setUnlocked] = useState<Record<string, number[]>>({})
  const [spent, setSpent] = useState(0)
  const [selected, setSelected] = useState<MasteryNode | null>(tree?.nodes[0] ?? null)
  const [burst, setBurst] = useState<number | null>(null)

  const unlockedSet = useMemo(() => new Set(unlocked[treeKey] ?? []), [unlocked, treeKey])
  const remaining = DEMO_POINTS - spent

  const summary = useMemo(() => {
    const lines: string[] = []
    for (const current of masteryTrees) {
      const ids = unlocked[`${current.category}-${current.id}`] ?? []
      for (const node of current.nodes) {
        if (ids.includes(node.index)) lines.push(`${current.name}: ${node.description}`)
      }
    }
    return lines
  }, [unlocked])

  const selectCategory = (next: MasteryCategory) => {
    setCategory(next)
    const first = masteryTrees.find((item) => item.category === next)
    if (first) {
      setTreeId(first.id)
      setSelected(first.nodes[0])
    }
  }

  const unlock = (node: MasteryNode) => {
    if (!tree) return
    if (!canUnlock(tree, node, unlockedSet)) return
    if (remaining < node.cost) return
    setUnlocked((prev) => ({ ...prev, [treeKey]: [...(prev[treeKey] ?? []), node.index] }))
    setSpent((value) => value + node.cost)
    setBurst(node.index)
    play("unlock")
    window.setTimeout(() => setBurst(null), 500)
  }

  const reset = () => {
    setUnlocked({})
    setSpent(0)
    play("click")
  }

  if (!tree) return null

  return (
    <section id="mastery" className="section-shell">
      <ZombiePeek src="/portraits/portrait-bloater-toon.webp" label="Bloater" />
      <div className="section-inner relative z-10">
        <SectionHeading
          kicker="Build simulator"
          title="Mastery Tree Simulator"
          copy="Experiment freely. This demo does not affect your live Gravewalk save."
        />
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="chip chip-soon">Build Simulator</span>
          <p className="text-sm text-[#c9d8ea]">Build Simulator — experiment freely. This demo does not affect your live Gravewalk save.</p>
        </div>
        <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <AnimatedCount value={masteryTotals.trees} label="Skill Trees" />
          <AnimatedCount value={masteryTotals.branches} label="Branches" />
          <AnimatedCount value={masteryTotals.nodes} label="Mastery Nodes" />
          <AnimatedCount value={masteryTotals.evolutions} label="Evolutions" />
        </div>
        <div className="panel p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            {masteryCategories.map((item) => (
              <button
                key={item}
                aria-pressed={category === item}
                type="button"
                className={`btn-3d !px-3 !py-2 text-xs ${category === item ? "btn-play" : "btn-ghost"}`}
                onClick={() => selectCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {trees.map((item) => (
              <button
                key={`${item.category}-${item.id}`}
                aria-pressed={tree.id === item.id}
                type="button"
                className={`btn-3d shrink-0 !px-3 !py-2 text-xs ${tree.id === item.id ? "btn-gold" : "btn-ghost"}`}
                onClick={() => {
                  setTreeId(item.id)
                  setSelected(item.nodes[0])
                }}
              >
                <AbilityIcon className="size-6" icon={category === "Survivor"
                  ? survivorIcons[item.id] ?? item.id
                  : item.id} />
                {item.name}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="panel-inset skill-map relative min-h-[440px] overflow-hidden p-3" data-school={category}>
              <svg preserveAspectRatio="none" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                {tree.nodes.map((node) =>
                  node.requires
                    .filter((req): req is number => typeof req === "number")
                    .map((req) => {
                      const from = positions[req]
                      const to = positions[node.index]
                      const lit = unlockedSet.has(req) && unlockedSet.has(node.index)
                      return (
                        <line
                          key={`${req}-${node.index}`}
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke={lit ? "#32D9FF" : "#34557a"}
                          strokeWidth={lit ? 1.6 : 0.8}
                          style={{ filter: lit ? "drop-shadow(0 0 2px #32D9FF)" : undefined }}
                        />
                      )
                    }),
                )}
                {tree.nodes
                  .filter((node) => node.role === "capstone")
                  .flatMap((node) =>
                    [4, 5, 6].map((req) => {
                      const from = positions[req]
                      const to = positions[node.index]
                      const lit = unlockedSet.has(node.index)
                      return (
                        <line
                          key={`cap-${req}`}
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke={lit ? "#FFBE32" : "#34557a"}
                          strokeWidth={lit ? 1.4 : 0.6}
                          strokeDasharray="2 1.5"
                        />
                      )
                    }),
                  )}
              </svg>
              {tree.nodes.map((node) => {
                const pos = positions[node.index]
                const isOn = unlockedSet.has(node.index)
                const available = canUnlock(tree, node, unlockedSet) && remaining >= node.cost
                return (
                  <button
                    key={`${treeKey}-${node.index}`}
                    aria-pressed={isOn}
                    data-selected={selected?.index === node.index}
                    type="button"
                    className="skill-stop absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-[3px] border-[#07111F] text-center"
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      background: isOn ? "#32D9FF" : available ? "#FFBE32" : "#193454",
                      color: isOn || available ? "#07111F" : "#d7e7f7",
                      boxShadow: isOn ? "0 0 16px #32D9FF" : "0 4px 0 #07111F",
                    }}
                    onClick={() => {
                      setSelected(node)
                      unlock(node)
                    }}
                    aria-label={`${node.name}, cost ${node.cost}`}
                  >
                    <span className="px-1 text-[10px] font-chunky font-extrabold leading-tight">{node.name}</span>
                    <span className="text-[10px] font-bold">{node.cost}</span>
                    {burst === node.index ? (
                      <m.span
                        className="absolute inset-0 rounded-full border-2 border-white"
                        initial={{ scale: 0.6, opacity: 1 }}
                        animate={{ scale: 1.6, opacity: 0 }}
                      />
                    ) : null}
                  </button>
                )
              })}
            </div>
            <div className="space-y-3">
              <div className="panel-inset p-4">
                <p className="font-chunky text-sm uppercase text-[#32D9FF]">Demonstration points</p>
                <p className="font-display text-4xl text-[#FFBE32]">{remaining}</p>
                <p className="text-sm text-[#b7c9dc]">Spent {spent} of {DEMO_POINTS}</p>
                <Button3D variant="orange" className="mt-3" onClick={reset}>
                  Reset Build
                </Button3D>
              </div>
              {selected ? (
                <div className="panel-inset p-4">
                  <p className="chip chip-cyan">{selected.branchLabel}</p>
                  <h3 className="mt-2 font-display text-2xl text-white">{selected.name}</h3>
                  <p className="mt-1 text-[#d7e7f7]">{selected.description}</p>
                  <p className="mt-2 text-sm text-[#FFBE32]">Point cost: {selected.cost}</p>
                  <p className="text-sm text-[#b7c9dc]">
                    {unlockedSet.has(selected.index)
                      ? "Unlocked in this demo build."
                      : canUnlock(tree, selected, unlockedSet)
                        ? remaining >= selected.cost
                          ? "Ready to unlock."
                          : "Not enough demonstration points."
                        : "Locked until prerequisites are met."}
                  </p>
                </div>
              ) : null}
              <div className="panel-inset max-h-56 overflow-y-auto p-4 scrollbar-thin">
                <p className="font-chunky font-extrabold text-[#48E890]">Unlocked stat summary</p>
                {summary.length === 0 ? (
                  <p className="mt-2 text-sm text-[#b7c9dc]">No nodes unlocked yet.</p>
                ) : (
                  <ul className="mt-2 space-y-1 text-sm text-[#d7e7f7]">
                    {summary.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
