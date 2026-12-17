import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { EASE } from './Reveal.jsx'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Diálogo accesible: Esc para cerrar, foco atrapado dentro del panel y scroll bloqueado. */
export default function Modal({ open, onClose, children, labelledBy, size = 'max-w-2xl', tone = 'light' }) {
  const panelRef = useRef(null)
  const reduce = useReducedMotion()
  const light = tone === 'light'

  useEffect(() => {
    if (!open) return undefined

    const panel = panelRef.current
    const previouslyFocused = document.activeElement
    const focusTimer = window.setTimeout(() => {
      const first = panel?.querySelector(FOCUSABLE)
      ;(first || panel)?.focus({ preventScroll: true })
    }, 60)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose?.()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const items = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      )
      if (!items.length) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const { body } = document
    const prevOverflow = body.style.overflow
    const prevPadding = body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPadding
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus({ preventScroll: true })
      }
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            tabIndex={-1}
            className={`relative z-10 max-h-[92svh] w-full overflow-y-auto rounded-t-[28px] p-6 shadow-2xl outline-none sm:rounded-[32px] sm:p-10 ${size} ${
              light ? 'bg-surface text-ink' : 'bg-[#15171A] text-white'
            }`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.98 }}
            transition={{ duration: 0.42, ease: EASE }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ventana"
              className={`absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 sm:right-6 sm:top-6 ${
                light ? 'bg-mist text-ink hover:bg-panel hover:text-white' : 'bg-white/10 text-white hover:bg-white hover:text-ink'
              }`}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
