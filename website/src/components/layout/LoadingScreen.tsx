import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CrystalIcon } from "../icons/CrystalIcon"
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion"

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setVisible(false)
      onDone()
    }, reduced ? 120 : 900)
    return () => window.clearTimeout(timeout)
  }, [onDone, reduced])

  const skip = () => {
    setVisible(false)
    onDone()
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#101D32]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.28 }}
          role="dialog"
          aria-label="Loading GRAVEWALK"
        >
          <motion.div
            animate={reduced ? undefined : { scale: [1, 1.08, 1], rotate: [0, 6, 0] }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          >
            <CrystalIcon className="h-24 w-24" />
          </motion.div>
          <p className="font-display mt-4 text-5xl text-[#FFBE32] cartoon-outline">GRAVEWALK</p>
          <p className="mt-2 font-chunky text-sm uppercase tracking-[0.2em] text-[#32D9FF]">
            Loading the expedition
          </p>
          <button type="button" className="btn-3d btn-ghost mt-8" onClick={skip}>
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
