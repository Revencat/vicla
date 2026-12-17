import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { VeliaMark } from '../Logo.jsx'

/** Pantalla de carga con el isotipo VELIA girando. */
export default function Preloader({ show }) {
  const reduce = useReducedMotion()

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-[#0A0B0D] text-white"
          initial={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: '-100%' }}
          transition={{ duration: reduce ? 0.2 : 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,rgba(43,107,255,0.16),transparent_70%)]" />
          <motion.div
            className="relative"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.9, ease: 'linear' }}
          >
            <VeliaMark className="h-16 w-16 text-white sm:h-20 sm:w-20" />
          </motion.div>
          <motion.p
            className="relative mt-7 pl-[0.42em] text-2xl font-black tracking-[0.42em] text-white"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            VELIA
          </motion.p>
          <div className="relative mt-7 h-px w-44 overflow-hidden bg-white/15">
            <motion.div
              className="h-full w-full origin-left bg-velia"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0.1 : 1.2, ease: [0.65, 0, 0.35, 1] }}
            />
          </div>
          <p className="relative mt-6 px-6 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
            Tecnología autónoma para ciudades más limpias
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
