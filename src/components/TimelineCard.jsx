import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'

export default function TimelineCard({ entry, index, onSelect }) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.35) }}
      className="relative pl-8 sm:pl-12"
    >
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute top-6 left-0 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-violet-300/50 bg-[#140d22] shadow-[0_0_14px_rgba(167,139,250,0.5)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
      </span>

      <button
        type="button"
        onClick={() => onSelect(entry)}
        className="group w-full rounded-2xl border border-violet-300/15 bg-[#120b20]/75 p-5 text-left shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-violet-300/35 hover:bg-[#19102b]/85 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-medium tracking-[0.22em] text-violet-300/75 uppercase">
            {entry.era}
          </span>
          <div className="flex items-center gap-2">
            {entry.image && (
              <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/20 bg-violet-500/10 px-2.5 py-0.5 text-[11px] text-violet-200/80">
                <ImageIcon className="h-3 w-3" />
                Photo
              </span>
            )}
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-violet-200/70">
              {entry.tag}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-medium text-violet-50 transition group-hover:text-white sm:text-3xl">
            {entry.title}
          </h3>
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-300/15 bg-white/[0.03] text-violet-200/70 transition group-hover:border-violet-300/40 group-hover:text-violet-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-violet-200/75 sm:text-base">
          {entry.summary}
        </p>

        <p className="mt-4 text-xs font-medium tracking-wide text-violet-300/70 group-hover:text-violet-200">
          Open memory entry →
        </p>
      </button>
    </motion.article>
  )
}
