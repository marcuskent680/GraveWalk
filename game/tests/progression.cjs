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
    lootPool, openCrates, foundItem, rollWeight, showDrop, possibleGear, crateInfo, gearArt, gearIndex, gearList, copiesOf,
    promote, rankOf, tierCap, letters, forgeInfo, forgeBonus, equipItem, worn, cashPacks, packsPage, todayMissions, claimToday, dailyPanel,
    sample(seconds,count,reset=false){
      if(!run||reset||seconds===0)run={}
      player={level:1+count}
      stageT=seconds
      run.kills=run.powers=run.gems=count
      trackDaily(true)
    },
    miniKinds, STAGES, routeClear, chapterEvents, packSave, checkSave,
    trail(k) {
      regionPage = k
      return chaptersHTML(meta(), getExtra(), meta().selected)
    },
    stashAt(age) {
      const e = getExtra(), previous = e.patrol
      try {
        e.patrol = Date.now() - age * 60000
        return patrol()
      } finally {
        e.patrol = previous
      }
    },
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
const home = html.split('<section id="home">')[1].split('</section>')[0]
for (const action of ['camp', 'stages', 'tasks', 'chests', 'play', 'gear', 'talents', 'trials', 'shop']) {
  assert.equal(home.split('data-act="' + action + '"').length, 2, action)
}
assert.match(home, /data-act="shop" id="camp-shop">.*Shop<\/button>/)
assert.match(html, /data-act="shop" id="camp-shop"/)
const selection = meta.data.selected
for (let k = 0; k < 10; k++) {
  const trail = api.trail(k)
  assert.equal((trail.match(/data-act="map:/g) || []).length, 10)
  assert.equal((trail.match(/aria-pressed="true"/g) || []).length, 1)
  assert.equal((trail.match(/data-act="select:/g) || []).length, 10)
  for (let i = k * 10; i < (k + 1) * 10; i++) {
    const tag = trail.split('data-act="select:' + i + '"')[1].split('>')[0]
    assert.equal(tag.includes('disabled'), i >= meta.data.unlocked)
  }
  assert.equal(meta.data.selected, selection)
}
for (const [elapsed, expected] of [[0, 0], [3, 0], [4, 1], [479, 119], [480, 120], [720, 120]]) {
  assert.equal(api.stashAt(elapsed), expected)
}
console.log('Camp actions, 10 trail previews, 100 chapter locks and idle stash passed')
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

const expected = [
  [[1,70],[2,30]],
  [[2,55],[3,40],[4,5]],
  [[3,70],[4,25],[5,5]],
]
const gear = data.equipment
assert.equal(api.gearList.length, 330)
assert.equal(new Set(api.gearList.map(api.gearIndex)).size, 330)
assert.equal(api.gearList.filter(o => o.tier === 5).length, 15)
for (const o of api.gearList) {
  const row = gear.slots.find(s => s.id === o.slot).items[o.id]
  assert.equal(row.name, o.name)
  assert.equal(row.rarityIndex, o.tier)
  assert.equal(gear.rarities[o.tier].maxTier, api.letters[api.tierCap(o)])
  assert(!api.gearArt(o).match(/undefined|NaN/))
}
const wallet = () => meta.data.trail
for (const [i, tiers] of expected.entries()) {
  const box = gear.crates[i], price = [160,480,800][i]
  assert.equal(box.costDiamonds, price)
  assert.equal(box.tenCostDiamonds, 8 * price)
  assert.deepEqual(Array.from(api.lootPool(i), p => [p.tier,p.chance]), tiers)
  assert.deepEqual(box.rarities.map(p => [gear.rarities.findIndex(t=>t.name===p.rarity),p.oddsPercent]),tiers)
  let previous = 0
  for (const [rarity,weight] of tiers) {
    for (const roll of [previous, previous + weight - .001]) {
      wallet().gems = price
      const [{item}] = api.openCrates(i, 1, () => roll/100)
      assert.equal(item.tier,rarity)
      meta.load()
      assert.equal(wallet().gems, 0)
      assert(api.foundItem(item))
      assert(!api.openCrates(i))
      assert.equal(meta.data.unlocked,1)
    }
    previous += weight
  }
  assert.equal(previous,100)
  meta.reset()
  wallet().gems = 8 * price - 1
  const before = JSON.stringify(meta.data)
  for (const qty of [10,0,2,11,-1]) assert.equal(api.openCrates(i,qty),null)
  assert.equal(JSON.stringify(meta.data),before)
  wallet().gems++
  const draws = api.openCrates(i,10,()=>0)
  const item = draws[0].item
  assert.equal(draws.length,10)
  assert(draws.slice(1).every(r => r.duplicate && r.item===item))
  assert.equal(api.copiesOf(item),draws[0].duplicate?10:9)
  assert.equal(wallet().gems,0)
  assert(api.showDrop(draws).includes('Saved to Gear'))
  assert.equal(api.possibleGear(i).includes('NaN'),false)
  assert(api.crateInfo(i).includes('Open 10'))
  console.log(box.name,'price, thresholds, insufficient funds and ten-pack passed')
}
// Test the ticket boundary inside a pack, including ownership acquired on draw one.
meta.reset()
const pool = api.lootPool(2)[2]
assert.equal(pool.weight,30)
wallet().gems = 6400
let seq = [.99,0, .99,1.1/29]
const rolls = api.openCrates(2,10,()=>seq.shift()??.995)
assert.equal(rolls[0].item,pool.items[0])
assert.equal(rolls[1].item,pool.items[1])
assert.equal(rolls[2].item,pool.items.at(-1))
assert.equal(api.lootPool(2)[2].weight,27)
assert.equal(api.copiesOf(rolls[2].item),7)
assert(!api.promote(rolls[0].item,0,true))
assert(!api.promote(pool.items[4],0,true))
assert.equal(api.rollWeight(true),.5*api.rollWeight(false))
assert.equal(api.lootPool(0)[0].items.some(o=>o.tier===5),false)
assert(!api.lootPool(1).some(p=>p.tier===5))
// Grant a full collection, without changing any campaign progress.
wallet().crated.fill(8191)
wallet().vault.fill(1)
assert(api.gearList.every(api.foundItem))
for(const [i,box] of gear.crates.entries()){
  wallet().gems=box.tenCostDiamonds
  assert(api.openCrates(i,10).every(r=>r.duplicate))
  assert.equal(wallet().gems,0)
}
for(const o of api.gearList){
  const key=api.gearIndex(o), cap=[6,6,6,6,7,8][o.tier]
  wallet().copies[key]=10
  const coins=meta.data.coins
  assert(api.equipItem(o.slot,o.id))
  for(let n=0;n<cap;n++){
    assert(api.promote(o,n,true))
    assert(!api.promote(o,n,true))
    assert.equal(api.rankOf(o),n+1)
    assert.equal(api.copiesOf(o),9-n)
  }
  assert(!api.promote(o,cap,true))
  assert.equal(api.copiesOf(o),10-cap)
  assert.equal(meta.data.coins,coins)
  assert(api.forgeInfo(o).includes(api.letters[cap]+' tier reached'))
  assert.equal(api.worn(o.slot),o)
}
meta.load()
for(const o of api.gearList){
  assert.equal(api.rankOf(o),api.tierCap(o))
  assert.equal(api.copiesOf(o),10-api.tierCap(o))
}
const ultra=pool.items[0],id=api.gearIndex(ultra)
wallet().forge[id]=6
meta.data.coins=5500
assert(api.promote(ultra,6))
assert(api.promote(ultra,7))
assert.equal(meta.data.coins,0)
assert(!api.promote(ultra,8))
assert.equal(api.forgeBonus('weapon',8).crit,9)
assert.equal(api.forgeBonus('armour',7).block,6)
assert.equal(api.forgeBonus('amulet',8).heal,2)
const old=JSON.parse(JSON.stringify(meta.data))
delete old.trail.copies
delete old.trail.daily
old.trail.worn=[62,62,62,62,62]
old.trail.vault=Array(250).fill(1)
old.trail.forge=Array(315).fill(6)
const migrated=meta.normalise(old)
assert(migrated.trail.forge.slice(0,315).every(n=>n===6))
assert(migrated.trail.forge.slice(315).every(n=>n===0))
assert(migrated.trail.vault.slice(250).every(n=>n===0))
assert(migrated.trail.copies.every(n=>n===0))
assert(!migrated.trail.daily.claimed.some(Boolean))
assert(migrated.trail.worn.every(n=>n===62))
console.log('Weight changes, closed collection, spare consumption, tier caps and migration passed')

assert.equal(gear.mobilePacks.paymentsEnabled,false)
assert.equal(api.cashPacks.length,15)
assert.equal(api.cashPacks.filter(p=>p.gold&&p.gems).length,3)
assert.equal((api.packsPage().match(/data-act="pack:/g)||[]).length,15)
for (const [i,p] of api.cashPacks.entries()){
  const preview=gear.mobilePacks.packs[i]
  assert.equal(preview.pence,p.pence)
  assert.equal(preview.gold,p.gold)
  assert.equal(preview.gems,p.gems)
  assert(preview.previewOnly)
}
console.log('Pack prices, quantities and preview mode passed')

const start = new Date('2026-12-28T12:00:00')
const today = () => api.todayMissions()
const panel = api.dailyPanel()
assert(panel.includes('Daily missions') && panel.includes('local midnight'))
for(let i=0;i<60;i++){
  const date=new Date(start)
  date.setDate(date.getDate()+i)
  const list=api.todayMissions(date)
  assert.equal(new Set(list.map(m=>m.metric)).size,3)
  assert.equal(list.reduce((sum,m)=>sum+m.reward,0),60)
}
wallet().claims=[2,6]
wallet().day='2026-12-28'
wallet().gems=420
api.sample(0,0)
assert(!today().some(m=>m.ready))
assert(!api.claimToday(0,today()[0].date))
api.sample(10,5)
const first=JSON.stringify(today())
meta.load()
assert.equal(JSON.stringify(today()),first)
api.sample(15,6,true)
api.sample(0,0)
api.sample(450,500)
assert(today().every(m=>m.ready))
for (const m of today()){
  assert.equal(api.claimToday(m.i,'2001-1-1'),0)
  assert.equal(api.claimToday(m.i,m.date),m.reward)
  meta.save()
  meta.load()
  assert.equal(api.claimToday(m.i,m.date),0)
}
assert.equal(wallet().gems,480)
assert.equal(wallet().day,'2026-12-28')
assert.equal(wallet().claims.join(','),'2,6')
console.log('Daily rotation, run progress, claims and reload passed')

// An import preview must never overwrite progress, even with a full inventory.
storage.set('zomblitz-performance', 'on')
const before = [...storage]
const backup = JSON.stringify(api.packSave(meta.data))
const preview = api.checkSave(backup)
assert.equal(preview.performance, true)
assert.equal(preview.fps, false)
assert.equal(preview.data.trail.gems, 480)
assert.deepEqual(preview.data.gear, meta.data.gear)
assert.deepEqual(preview.data.trail.copies, meta.data.trail.copies)
assert.deepEqual(preview.data.trail.forge, meta.data.trail.forge)
assert.deepEqual(preview.data.trail.daily,meta.data.trail.daily)
assert.throws(() => api.checkSave('not json'))
assert.throws(() => api.checkSave(JSON.stringify({ ...preview, version: 2 })))
assert.throws(() => api.checkSave(JSON.stringify({ ...preview, data: { ...preview.data, unlocked: 101 } })))
assert.deepEqual([...storage], before)
console.log('Save validation, round trip and read-only preview passed')
