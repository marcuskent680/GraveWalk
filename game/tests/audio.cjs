// Exercise the browser mixer without speakers, network access or a real player save.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const src = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8')
const code = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('const SFX=root.SFX'))[1]
const tick = () => new Promise(resolve => setImmediate(resolve))
const store = new Map()
const playing = new Set()
const loads = []
const gain = () => ({ value: 0, setTargetAtTime(v) { this.value = v }, setValueAtTime() {},
  cancelScheduledValues() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} })
const node = () => ({connect() {}, disconnect() {}})
let ctx, fxCount = 0
class AudioContext {
  constructor() { ctx = this; this.currentTime = 1; this.sampleRate = 44100; this.state = 'running' }
  createGain() { return { ...node(), gain: gain() } }
  createDynamicsCompressor() { return { ...node(), threshold: gain(), ratio: gain(), attack: gain(), release: gain() } }
  createBuffer() { return { getChannelData: () => new Float32Array(8) } }
  createBufferSource() {
    return { ...node(), start() { if (this.loop) playing.add(this.buffer); else fxCount++ },
      stop() { if (this.loop) playing.delete(this.buffer); this.onended?.() } }
  }
  createOscillator() { return { ...this.createBufferSource(), frequency: gain() } }
  createBiquadFilter() { return { ...node(), frequency: gain(), Q: gain() } }
  async decodeAudioData(data) { return data }
  async suspend() { this.state = 'suspended' }
  async resume() { this.state = 'running' }
}
const page = {
  AudioContext, document: { hidden: false }, location: { protocol: 'https:' }, AbortController,
  localStorage: { getItem: k => store.get(k), setItem: (k, v) => store.set(k, v) },
  async fetch(url) {
    loads.push(url)
    assert(fs.statSync(path.join(__dirname, '..', url)).size > 500000)
    return {ok:true, async arrayBuffer() { return url }}
  },
}
page.window = page
const init = () => { vm.runInNewContext(code, page); return page.SFX }
async function check() {
  const s = init()
  s.setMuted(true); s.unlock()
  assert.equal(ctx, undefined)
  s.setMuted(false); s.unlock(); await tick()
  assert.deepEqual([...playing], ['audio/lobby.mp3'])
  s.scene('lobby'); await tick()
  assert.equal(loads.length, 1)
  s.scene('ice'); s.scene('desert'); await tick()
  assert.deepEqual([...playing], ['audio/desert.mp3'])
  for (const area of ['forest', 'ice', 'desert', 'boss', 'lobby']) {
    s.scene(area); await tick()
    assert.deepEqual([...playing], ['audio/' + area + '.mp3'])
  }
  s.pause(true); s.visibility(true)
  assert.equal(ctx.state, 'suspended')
  s.visibility(false); s.pause(false)
  assert.equal(ctx.state, 'running')
  for (let i = 0; i < 100; i++) s.play('shoot')
  assert.equal(fxCount, 2)
  // An ordinary bullet no longer consumes either special weapon's cooldown.
  for (const [id, layers] of [['rail',3], ['drone',2], ['rail',0], ['drone',0]]) {
    const before = fxCount
    s.play(id)
    assert.equal(fxCount - before, layers, id)
  }
  for (const cue of ['frost','mine','disc','hammer','wisp','knives','axe','hole','field','ward','thorn',
    'follow','upgrade','frenzy','aura','shield','rush','fallout','sweep','orbital','minigun','shotgun',
    'whoosh','whoomph','crack','boom','lock','counter','hurt','level','evolve']) {
    ctx.currentTime += 1
    const before = fxCount
    s.play(cue)
    assert(fxCount > before, cue)
  }
  ctx.currentTime += 1
  s.play('hurt'); assert(fxCount > 2)
  s.adjust('music', 0); assert.equal(playing.size, 0)
  s.adjust('effects', 0); const n = fxCount
  s.play('level'); s.play('rail'); s.play('drone'); assert.equal(fxCount, n)
  s.adjust('music', 61); await tick()
  assert.deepEqual([...playing], ['audio/lobby.mp3'])
  s.setMuted(true); assert.equal(playing.size, 0)
  const restored = init()
  assert.equal(restored.get('music'), 61)
  assert.equal(restored.get('effects'), 0)
  console.log('Passed volume, music switching, duplicate suppression, mute, pause and visibility checks')
}
check().catch(err => { console.error(err); process.exitCode = 1 })

