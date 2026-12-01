import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Compass, X } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import TimelineCard from '../components/TimelineCard'
import { timelineEntries } from '../data/timeline'

export default function Journey() {
  const prefersReduced = useReducedMotion()
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <PageTransition className="relative z-20 mx-auto max-w-4xl px-5 pt-28 pb-16 sm:px-8">
      <div className="mb-14 text-center">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/75 uppercase">
          <Compass className="h-3.5 w-3.5 text-violet-400" />
          Page 03 · Our Journey
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-violet-50 sm:text-6xl">
          Every Chapter Along the Way
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-violet-200/70 sm:text-base">
          Select any milestone on the timeline to open its full memory entry.
        </p>
      </div>

      {/* Vertical interactive timeline */}
      <div className="relative ml-2 border-l border-violet-300/20 space-y-8 sm:ml-4">
        {timelineEntries.map((entry, idx) => (
          <TimelineCard
            key={entry.id}
            entry={entry}
            index={idx}
            onSelect={setSelected}
          />
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/origin"
          className="text-sm text-violet-200/65 transition hover:text-violet-100"
        >
          ← Back to Origin
        </Link>
        <Link
          to="/memories"
          className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/25 px-6 py-3 text-sm font-medium text-violet-50 transition hover:border-violet-200/50 hover:bg-violet-600/40"
        >
          <span>Open the Memory Vault</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Dedicated Modal for each timeline event */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: prefersReduced ? 0 : 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-violet-300/20 bg-[#120b20] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close memory entry"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-violet-100 backdrop-blur-sm transition hover:bg-black/85"
              >
                <X className="h-4 w-4" />
              </button>

              {selected.image && (
                <div className="aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={selected.image}
                    alt={selected.imageAlt || selected.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs tracking-[0.22em] text-violet-300/80 uppercase">
                    {selected.era}
                  </span>
                  <span className="rounded-full border border-violet-300/20 bg-violet-500/10 px-2.5 py-0.5 text-[11px] text-violet-200/85">
                    {selected.tag}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-3xl text-violet-50 sm:text-4xl">
                  {selected.title}
                </h2>

                <p className="mt-2 font-hand text-xl text-violet-300/90">
                  {selected.caption}
                </p>

                <p className="mt-5 text-base leading-relaxed text-violet-200/85">
                  {selected.story}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
