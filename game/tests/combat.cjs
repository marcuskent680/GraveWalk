const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const path = require('node:path')
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const scripts = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g), m=>m[1])
const nodes = new Map(), cues = []
let clock = new Date(2026,11,28,23,59,59)
class TestDate extends Date {
  constructor(...args) { if(args.length)super(...args);else super(clock) }
  static now(){return +clock}
}
const game = vm.createContext({
  assert, Date:TestDate, matchMedia:()=>({matches:false}), console,
  localStorage:{getItem(){},setItem(){}},
  document:{getElementById(id){
    if(!nodes.has(id))nodes.set(id,{classList:{toggle(){},add(){},remove(){}},style:{setProperty(){}},firstElementChild:{},lastElementChild:{}})
    return nodes.get(id)
  }},
  ZomblitzSprites:{height:()=>64,muzzleOff:()=>({x:10,y:-24})},
  SFX:{play(id){cues.push(id)},scene(){}},
  cues, tomorrow(){clock = new Date(2026,11,29,0,0,1)}
})
game.window = game
for (const code of scripts.filter(s=>s.includes('root.ZomblitzSkills =')||s.includes("var KEY = 'zomblitz-save-v1'")))vm.runInContext(code,game)
game.ZomblitzMeta.load()
vm.runInContext(scripts.find(s=>s.includes('function chapterEvents(')).split('  try { boot(); }')[0]+`
  let seed=2244
  Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  cssW=375;cssH=740;zoom=cssH/720;viewW=cssW/zoom;viewH=720
  buildMaps();makePools();dprTuned=true;detail=2;meta().unlocked=100
  startStage();god=true;player.xpNext=Infinity
  const el=must('pickup-hint')
  for(const [i,power] of SUPERS.entries()){
    giveSuper(i)
    assert.equal(el.firstElementChild.textContent,power.name)
    assert.equal(el.lastElementChild.textContent,power.hint)
    assert(!el.hidden)
    assert.equal(superT,10)
    assert(cues.includes(i===4?'fallout':power.id))
    for(let step=0;step<238;step++){sim(FIXED);anim+=FIXED}
    assert(el.hidden)
    assert(superT>5)
  }
  assert.equal(run.powers,5)
  const yesterday=day()
  assert(getExtra().daily.progress.some(Boolean))
  tomorrow()
  trackDaily(true)
  assert(!getExtra().daily.progress.some(Boolean))
  assert(!claimToday(0,yesterday))
  assert(getExtra().daily.date!==yesterday)
  run.kills+=500;run.gems+=500;player.level+=20;stageT+=340;run.powers+=4
  trackDaily(true)
  assert(todayMissions().every(m=>m.ready))
  assert(!claimToday(0,yesterday))
  for(const m of todayMissions()){
    assert.equal(claimToday(m.i,m.date),m.reward)
    assert.equal(claimToday(m.i,m.date),0)
  }
  assert.equal(getExtra().gems,60)
  console.log('Five pickup messages, effect timing, rollover and stale claims passed')
  const target={type:'walker',x:40,y:0,r:12,alive:true,dying:0,prime:0,serial:1,kx:0,ky:0,vx:0,vy:0}
  const world={player:()=>player,zombies:()=>[target],zmax:()=>1,body:()=>64,anim:()=>anim,bullet(){},burst(){},scorch(){},hurt(){}}
  for(const [id,signal] of Object.entries({
    rail:'rail',drone:'drone',frost:'frost',hammer:'hammer',wisp:'wisp',disc:'disc',mine:'mine',
    axe:'axe',knives:'knives',lightning:'crack',laser:'orbital',hole:'hole',molotov:'whoomph',
    field:'field',rocket:'whoosh',minigun:'minigun'
  })){
    ZomblitzSkills.resetFx()
    player={x:0,y:0,damage:1,facing:0,skills:{[id]:3},evo:{},hp:100,maxHp:100}
    ZomblitzSkills.ensure(player)
    cues.length=0
    target.x=id==='knives'?70:30
    for(let i=0;i<175;i++){anim+=FIXED; ZomblitzSkills.tick(FIXED,world)}
    assert(cues.includes(signal),id+' missing '+signal)
  }
  for(const id of ['rail','drone','lightning','field']){
    target.alive=false
    player={x:0,y:0,damage:1,facing:0,skills:{[id]:2}}
    ZomblitzSkills.ensure(player)
    cues.length=0
    for(let i=0;i<90;i++)ZomblitzSkills.tick(FIXED,world)
    assert.equal(cues.length,0)
  }
  console.log('Rail, drone and assault cue triggers passed')
})();`,game)
