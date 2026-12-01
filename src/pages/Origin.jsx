import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpenText } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const diaryParagraphs = [
  'I was looking for female participants for SIH. Interviews were happening, candidates were being evaluated, and someone else had already been selected.',
  'And then there was you.',
  'The girl who somehow didn’t even show up online for a day or two. 😭',
  'Eventually, you became one of the lucky ones who made it in.',
  'Funny how something that started as a typical recruitment process turned into a friendship I would genuinely cherish.',
  'Little did I know, I had just recruited a little black magic into my life.',
]

export default function Origin() {
  const prefersReduced = useReducedMotion()

  return (
    <PageTransition className="relative z-20 mx-auto max-w-3xl px-5 pt-28 pb-16 sm:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/75 uppercase">
          <BookOpenText className="h-3.5 w-3.5 text-violet-400" />
          Page 02 · The Origin Story
        </span>
        <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-violet-50 sm:text-6xl">
          It all started with an SIH interview.
        </h1>
      </div>

      {/* Diary entry card */}
      <article className="diary-surface relative overflow-hidden rounded-3xl border border-violet-300/15 p-7 sm:p-12">
        <div className="mb-8 flex items-center justify-between border-b border-violet-300/10 pb-4 text-xs tracking-[0.2em] text-violet-300/65 uppercase">
          <span>Diary Entry · 2025</span>
          <span>Archive #01</span>
        </div>

        <div className="space-y-6">
          {diaryParagraphs.map((text, idx) => {
            const isPunchline = idx === 1 || idx === 5
            return (
              <motion.p
                key={idx}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.12, 0.55),
                  ease: 'easeOut',
                }}
                className={
                  isPunchline
                    ? 'font-serif text-2xl italic text-violet-100 sm:text-3xl'
                    : 'text-base leading-relaxed text-violet-200/85 sm:text-lg'
                }
              >
                {text}
              </motion.p>
            )
          })}
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 border-t border-violet-300/10 pt-6 font-hand text-2xl text-violet-300/85"
        >
          — Note to self: never trust an “ordinary” interview again.
        </motion.div>
      </article>

      <div className="mt-10 flex justify-end">
        <Link
          to="/journey"
          className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/25 px-6 py-3 text-sm font-medium text-violet-50 transition hover:border-violet-200/50 hover:bg-violet-600/40"
        >
          <span>And then the adventures began</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </PageTransition>
  )
}
