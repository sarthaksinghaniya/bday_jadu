import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'

export default function MobileMenu({ isOpen, onClose, links }) {
  const prefersReduced = useReducedMotion()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
          />

          <motion.nav
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.25, ease: 'easeOut' }}
            className="fixed top-4 right-4 left-4 z-50 rounded-2xl border border-violet-300/15 bg-[#110b1d]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="mb-4 flex items-center justify-between border-b border-violet-300/10 pb-3">
              <span className="font-serif text-lg tracking-wider text-violet-100">
                Kala Jadu
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/15 bg-violet-950/50 text-violet-200 transition active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm transition ${
                      isActive
                        ? 'border border-violet-400/35 bg-violet-500/20 text-violet-100'
                        : 'border border-transparent bg-white/[0.02] text-violet-200/75 active:bg-violet-500/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}
