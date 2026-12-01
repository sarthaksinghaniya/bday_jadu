import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, HeartHandshake } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const chapters = [
  {
    number: '01',
    title: 'When things were easy',
    subtitle: 'Laughter, adventures and celebrations.',
    body: 'The effortless days — inside jokes that made no sense to anyone else, hackathon chaos, stupid phases like Hanubell, and celebrating each other’s wins without keeping score.',
  },
  {
    number: '02',
    title: 'When things got difficult',
    subtitle: 'IIT Roorkee and the moments you needed support.',
    body: 'When the noise faded and things actually hurt. Those heavier evenings proved that this friendship wasn’t built only for good weather — showing up when someone is quiet or hurting is what makes a bond real.',
  },
  {
    number: '03',
    title: 'When we kept growing',
    subtitle: 'Watching each other evolve, fail, succeed and keep moving.',
    body: 'Life keeps changing the scenery, adding pressure and new ambitions. Through every stumble and breakthrough, watching you become bolder and more yourself has been one of the best parts of knowing you.',
  },
]

export default function Bond() {
  const prefersReduced = useReducedMotion()

  return (
    <PageTransition className="relative z-20 mx-auto max-w-4xl px-5 pt-28 pb-16 sm:px-8">
      <div className="mb-14 text-center">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/75 uppercase">
          <HeartHandshake className="h-3.5 w-3.5 text-violet-400" />
          Page 07 · Through Every Version
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-violet-50 sm:text-6xl">
          Not Just the Easy Chapters
        </h1>
      </div>

      {/* Main emotional thesis */}
      <motion.blockquote
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-14 rounded-3xl border border-violet-300/20 bg-gradient-to-b from-[#170e29]/85 to-[#0e0819]/90 p-7 text-center shadow-[0_24px_65px_rgba(0,0,0,0.5)] sm:p-10"
      >
        <p className="font-serif text-2xl leading-relaxed italic text-violet-50 sm:text-3xl">
          &ldquo;We&apos;ve seen each other at our lowest and at our peak. And
          somehow, those contrasting versions became part of the same beautiful
          journey.&rdquo;
        </p>
      </motion.blockquote>

      {/* Three chapters */}
      <div className="space-y-6">
        {chapters.map((ch, idx) => (
          <motion.section
            key={ch.number}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="rounded-3xl border border-violet-300/15 bg-[#120b20]/75 p-6 backdrop-blur-md sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-7">
              <span className="font-serif text-4xl font-light text-violet-400/65 sm:text-5xl">
                {ch.number}
              </span>
              <div>
                <h2 className="font-serif text-2xl text-violet-50 sm:text-3xl">
                  {ch.title}
                </h2>
                <p className="mt-1 font-hand text-xl text-violet-300/85">
                  {ch.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-violet-200/80 sm:text-base">
                  {ch.body}
                </p>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/magic"
          className="text-sm text-violet-200/65 transition hover:text-violet-100"
        >
          ← Back to Kala Jadu Effect
        </Link>
        <Link
          to="/forever"
          className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/25 px-6 py-3 text-sm font-medium text-violet-50 transition hover:border-violet-200/50 hover:bg-violet-600/40"
        >
          <span>Open the Final Letter</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </PageTransition>
  )
}
