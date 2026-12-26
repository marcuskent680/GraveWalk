type SoundName = "hover" | "click" | "unlock" | "forge" | "crystal" | "horde"

let ctx: AudioContext | null = null
let muted = true

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
  }
  return ctx
}

export function setMuted(next: boolean) {
  muted = next
}

export function isMuted() {
  return muted
}

function tone(freq: number, duration: number, type: OscillatorType, gain = 0.04, delay = 0) {
  const audio = getCtx()
  if (!audio || muted) return
  const now = audio.currentTime + delay
  const osc = audio.createOscillator()
  const amp = audio.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, now)
  amp.gain.setValueAtTime(0.0001, now)
  amp.gain.exponentialRampToValueAtTime(gain, now + 0.02)
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  osc.connect(amp)
  amp.connect(audio.destination)
  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export async function unlockAudio() {
  const audio = getCtx()
  if (audio && audio.state === "suspended") {
    await audio.resume()
  }
}

export function playSound(name: SoundName) {
  if (muted) return
  switch (name) {
    case "hover":
      tone(880, 0.08, "sine", 0.018)
      break
    case "click":
      tone(520, 0.09, "triangle", 0.03)
      tone(780, 0.12, "sine", 0.02, 0.04)
      break
    case "unlock":
      tone(440, 0.1, "square", 0.02)
      tone(660, 0.12, "triangle", 0.025, 0.06)
      tone(990, 0.16, "sine", 0.02, 0.12)
      break
    case "forge":
      tone(180, 0.08, "square", 0.03)
      tone(320, 0.1, "triangle", 0.025, 0.05)
      tone(140, 0.14, "sawtooth", 0.015, 0.1)
      break
    case "crystal":
      tone(1200, 0.14, "sine", 0.025)
      tone(1600, 0.18, "triangle", 0.015, 0.05)
      break
    case "horde":
      tone(90, 0.3, "sawtooth", 0.03)
      tone(140, 0.25, "square", 0.02, 0.08)
      tone(70, 0.4, "sawtooth", 0.025, 0.16)
      break
  }
}
