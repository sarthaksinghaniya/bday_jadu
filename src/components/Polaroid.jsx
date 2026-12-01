import { motion, useReducedMotion } from 'framer-motion'
import { Expand } from 'lucide-react'

export default function Polaroid({ item, index, onOpen }) {
  const prefersReduced = useReducedMotion()
  const isPortrait = item.orientation === 'portrait'

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3) }}
      className="mb-6 break-inside-avoid"
    >
      <div
        className="animate-float-gentle"
        style={{
          '--float-duration': `${6.5 + (index % 3) * 1.4}s`,
          '--float-delay': `${(index % 4) * 0.6}s`,
        }}
      >
        <button
          type="button"
          onClick={() => onOpen(item)}
          style={{ transform: prefersReduced ? undefined : `rotate(${item.rotation})` }}
          className="group block w-full rounded-2xl border border-violet-200/15 bg-[#171124]/90 p-3 pb-5 text-left shadow-[0_22px_55px_rgba(0,0,0,0.6)] transition duration-300 hover:rotate-0 hover:border-violet-300/40 hover:shadow-[0_25px_65px_rgba(91,33,182,0.28)]"
        >
          <div
            className={`relative overflow-hidden rounded-xl bg-[#0b0713] ${
              isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]'
            }`}
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-violet-100 opacity-90 backdrop-blur-sm transition group-hover:scale-105 md:opacity-0 md:group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="mt-4 px-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] tracking-[0.2em] text-violet-300/70 uppercase">
                {item.date}
              </span>
              <span className="rounded-full border border-violet-300/15 bg-violet-500/10 px-2.5 py-0.5 text-[10px] text-violet-200/80">
                {item.categoryLabel}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-xl text-violet-50">
              {item.title}
            </h3>
            <p className="mt-1 font-hand text-lg leading-snug text-violet-200/80">
              {item.caption}
            </p>
          </div>
        </button>
      </div>
    </motion.div>
  )
}
