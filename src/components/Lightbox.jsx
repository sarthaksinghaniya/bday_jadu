import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Feather, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Lightbox({ item, onClose, onPrev, onNext, hasMultiple }) {
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!item) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowLeft') onPrev()
      if (hasMultiple && e.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [item, onClose, onPrev, onNext, hasMultiple])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-violet-300/20 bg-[#120c1f] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-violet-100 backdrop-blur-sm transition hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex max-h-[66vh] items-center justify-center bg-[#07050c] p-3 sm:p-5">
              <img
                src={item.src}
                alt={item.title}
                className="max-h-[60vh] w-auto max-w-full rounded-xl object-contain"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous photograph"
                    className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-violet-100 backdrop-blur-sm transition hover:bg-black/85"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next photograph"
                    className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-violet-100 backdrop-blur-sm transition hover:bg-black/85"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 border-t border-violet-300/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <span className="text-[11px] tracking-[0.2em] text-violet-300/75 uppercase">
                  {item.date} · {item.categoryLabel}
                </span>
                <h3 className="mt-1 font-serif text-2xl text-violet-50">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-violet-200/80">{item.caption}</p>
              </div>

              {item.linkToPoetry && (
                <Link
                  to="/poetry"
                  className="mt-2 inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-violet-300/30 bg-violet-500/20 px-4 py-2 text-xs text-violet-100 transition hover:bg-violet-500/35 sm:mt-0 sm:self-center"
                >
                  <Feather className="h-3.5 w-3.5" />
                  Read the poem →
                </Link>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
