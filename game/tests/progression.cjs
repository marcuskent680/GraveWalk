// Run with node game/tests/progression.cjs. No browser or dependencies required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const data = require('../data/game-data.json')
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8')
const scripts = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g), m => m[1])
const storage = new Map()
const game = vm.createContext({
  localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) },
  matchMedia: () => ({ matches: false })
})
game.window = game
for (const marker of ["var KEY = 'zomblitz-save-v1'", 'root.ZomblitzSkills']) {
  vm.runInContext(scripts.find(script => script.includes(marker)), game)
}
game.ZomblitzMeta.load()

// Expose only the functions under test, inside this disposable VM.
const entry = scripts.find(script => script.includes('function chapterEvents('))
const boot = entry.indexOf('  try { boot(); }')
assert(boot > 0)
vm.runInContext(entry.slice(0, boot) + `
  globalThis.test = {
    finalBossHealth,
    lootPool, spendDiamonds, foundItem, miniKinds, STAGES, routeClear, chapterEvents, packSave, checkSave,
    pacing(i, t) {
      stageIndex = i
      stageT = t
      return { rate: 1 / spawnInterval(), cap: spawnCap() }
    }
  }
})();`, game)

const api = game.test
const meta = game.ZomblitzMeta
const chapters = data.campaignRoutes.flatMap(route => route.chapters)
assert.equal(chapters.length, 100)
assert.equal(api.miniKinds.length, 8)
const previous = []
for (let i = 0; i < chapters.length; i++) {
  assert.equal(api.finalBossHealth(i), 2 * Math.round(3900 + 51960 * i / 99))
  const events = api.chapterEvents(i)
  const minis = events.filter(e => e.kind === 'mini')
  const waves = events.filter(e => e.kind === 'horde')
  assert.equal(minis.length, chapters[i].miniBossCount)
  assert.equal(waves.length, chapters[i].hordeCount)
  assert.equal(Number(api.STAGES[i].diff.toFixed(4)), chapters[i].difficulty)
  assert.equal(new Set(minis.map(e => e.id)).size, minis.length)
  for (const event of [...minis, ...waves]) {
    assert(event.t < 480 && events.some(e => e.t === event.t - 3 && e.kind === 'warn'))
  }
  for (let t = 0; t <= 480; t++) {
    const now = api.pacing(i, t)
    assert(now.cap <= 188 && now.rate > 0 && now.rate <= 10.501)
    if (i) {
      assert(now.rate > previous[t].rate && now.rate - previous[t].rate < 0.06)
      assert(now.cap >= previous[t].cap)
    }
    previous[t] = now
  }
}
assert.equal(chapters[0].miniBossCount, 1)
assert.equal(chapters.at(-1).miniBossCount, 6)
assert.equal(chapters.at(-1).hordeCount, 8)
console.log('Campaign pacing and encounter data passed')

const expected = [[2, 55], [3, 40], [4, 5]]
assert.deepEqual(Array.from(api.lootPool(1), p => [p.tier, p.chance]), expected)
assert.deepEqual(data.equipment.crates[1].rarities.map(p => [p.rarity, p.oddsPercent]),
  [['Rare', 55], ['Epic', 40], ['Legendary', 5]])
assert.deepEqual(Array.from(api.lootPool(0), p => [p.tier, p.chance]), [[1, 70], [2, 30]])
for (const [roll, rarity] of [[0, 2], [.5499, 2], [.55, 3], [.9499, 3], [.95, 4], [.9999, 4]]) {
  meta.data.trail.gems = 480
  const item = api.spendDiamonds(1, () => roll)
  assert.equal(item.tier, rarity)
  meta.load()
  assert.equal(meta.data.trail.gems, 0)
  assert(api.foundItem(item))
  assert(!api.spendDiamonds(1))
  if (rarity === 3) assert(!api.routeClear(item.chapter))
}
assert.equal(meta.data.unlocked, 1)
meta.reset()
meta.data.trail.gems = 480 * 191
const collected = new Set()
while (api.lootPool(1).length) {
  const odds = api.lootPool(1)
  assert.equal(odds.reduce((sum, row) => sum + Math.round(row.chance * 100), 0), 10000)
  const item = api.spendDiamonds(1, () => 0)
  assert(item && [2, 3, 4].includes(item.tier) && !collected.has(item.name))
  collected.add(item.name)
}
assert.equal(collected.size, 190)
assert(!api.spendDiamonds(1))
assert.equal(meta.data.trail.gems, 480)
console.log('Elite crate thresholds, ownership, exhaustion and save reload passed')

// An import preview must never overwrite progress, even with a full inventory.
storage.set('zomblitz-performance', 'on')
const before = [...storage]
const backup = JSON.stringify(api.packSave(meta.data))
const preview = api.checkSave(backup)
assert.equal(preview.performance, true)
assert.equal(preview.fps, false)
assert.equal(preview.data.trail.gems, 480)
assert.deepEqual(preview.data.gear, meta.data.gear)
assert.throws(() => api.checkSave('not json'))
assert.throws(() => api.checkSave(JSON.stringify({ ...preview, version: 2 })))
assert.throws(() => api.checkSave(JSON.stringify({ ...preview, data: { ...preview.data, unlocked: 101 } })))
assert.deepEqual([...storage], before)
console.log('Save validation, round trip and read-only preview passed')
