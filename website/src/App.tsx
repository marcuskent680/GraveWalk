import { useState } from "react"
import { TrailerDialog } from "./components/gameplay/TrailerDialog"
import { LazyMotion, MotionConfig } from "framer-motion"
import { AppProvider, useApp } from "./context/AppContext"
import { Navbar } from "./components/layout/Navbar"
import { Footer } from "./components/layout/Footer"
import { Hero } from "./components/hero/Hero"
import { Gameplay } from "./components/gameplay/Gameplay"
import { Arsenal } from "./components/arsenal/Arsenal"
import { Mastery } from "./components/mastery/Mastery"
import { World } from "./components/world/World"
import { Equipment } from "./components/equipment/Equipment"
import { Updates } from "./components/updates/Updates"
import { CrystalIcon } from "./components/icons/CrystalIcon"

function HordeOverlay() {
  const { hordeMode } = useApp()
  if (!hordeMode) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-[65] overflow-hidden" aria-live="polite">
      <div className="absolute left-1/2 top-8 -translate-x-1/2 rounded-2xl border-[3px] border-[#07111F] bg-[#FFBE32] px-4 py-2 font-display text-2xl text-[#07111F]">
        HORDE MODE ACTIVATED
      </div>
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className="crystal-particle"
          style={{
            left: `${(i * 13) % 100}%`,
            top: `${10 + ((i * 17) % 70)}%`,
            animationDuration: `${1.4 + (i % 5) * 0.2}s`,
          }}
        />
      ))}
    </div>
  )
}

function ToastHost() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div className="fixed bottom-4 left-1/2 z-[66] -translate-x-1/2 rounded-2xl border-[3px] border-[#07111F] bg-[#32D9FF] px-4 py-2 font-chunky font-extrabold text-[#07111F] shadow-[0_6px_0_#07111F]" role="status">
      {toast.message}
    </div>
  )
}

function SecretBadge() {
  const { hordeMode, secretQuote } = useApp()
  if (!hordeMode && !secretQuote) return null
  return (
    <div className="fixed bottom-4 right-4 z-[64] flex items-center gap-2 rounded-2xl border-[3px] border-[#07111F] bg-[#193454] px-3 py-2">
      <CrystalIcon className="h-7 w-7" />
      <span className="font-chunky text-xs font-extrabold uppercase text-[#FFBE32]">Secret survivor badge</span>
    </div>
  )
}

const loadMotion = () => import("./components/ui/motionFeatures").then(module => module.default)

function Site() {
  const [showTrailer, setShowTrailer] = useState(false)
  const openTrailer = () => setShowTrailer(true)

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotion} strict>
        <Navbar />
        <main>
          <Hero onTrailer={openTrailer} />
          <Gameplay onTrailer={openTrailer} />
          <Arsenal />
          <Mastery />
          <World />
          <Equipment />
          <Updates />
        </main>
        <Footer />
        {showTrailer && <TrailerDialog onClose={() => setShowTrailer(false)} />}
        <HordeOverlay />
        <SecretBadge />
        <ToastHost />
      </LazyMotion>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Site />
    </AppProvider>
  )
}
