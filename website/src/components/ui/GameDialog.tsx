import { useEffect, useRef, type ReactNode } from "react"

export function GameDialog({ className, label, onClose, children }: {
  className: string
  label: string
  onClose: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} className={className} aria-label={label} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      {children}
    </dialog>
  )
}
