import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { isMuted, playSound, setMuted, unlockAudio } from "../lib/audio"

interface ToastState {
  id: number
  message: string
}

interface AppContextValue {
  muted: boolean
  toggleMute: () => void
  toast: ToastState | null
  showToast: (message: string) => void
  play: (name: Parameters<typeof playSound>[0]) => void
  hordeMode: boolean
  triggerHorde: () => void
  secretQuote: string | null
}

const AppContext = createContext<AppContextValue | null>(null)

const MUTE_KEY = "gravewalk-muted"

export function AppProvider({ children }: { children: ReactNode }) {
  const [muted, setMutedState] = useState(true)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [hordeMode, setHordeMode] = useState(false)
  const [secretQuote, setSecretQuote] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(MUTE_KEY)
    const nextMuted = stored === null ? true : stored === "1"
    setMutedState(nextMuted)
    setMuted(nextMuted)
  }, [])

  const toggleMute = useCallback(() => {
    setMutedState((prev) => {
      const next = !prev
      setMuted(next)
      localStorage.setItem(MUTE_KEY, next ? "1" : "0")
      if (!next) {
        void unlockAudio().then(() => playSound("crystal"))
      }
      return next
    })
  }, [])

  const showToast = useCallback((message: string) => {
    const id = Date.now()
    setToast({ id, message })
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current))
    }, 2800)
  }, [])

  const play = useCallback((name: Parameters<typeof playSound>[0]) => {
    if (!isMuted()) playSound(name)
  }, [])

  const triggerHorde = useCallback(() => {
    setHordeMode(true)
    playSound("horde")
    showToast("HORDE MODE ACTIVATED — secret badge unlocked")
    window.setTimeout(() => setHordeMode(false), 4200)
  }, [showToast])

  useEffect(() => {
    const konami = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ]
    let index = 0
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      if (key === konami[index]) {
        index += 1
        if (index === konami.length) {
          index = 0
          setSecretQuote("The dead never stop. Neither should you. Keep walking, survivor.")
          showToast("Secret survivor quote unlocked")
          playSound("crystal")
        }
      } else {
        index = key === konami[0] ? 1 : 0
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [showToast])

  const value = useMemo(
    () => ({
      muted,
      toggleMute,
      toast,
      showToast,
      play,
      hordeMode,
      triggerHorde,
      secretQuote,
    }),
    [muted, toggleMute, toast, showToast, play, hordeMode, triggerHorde, secretQuote],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
