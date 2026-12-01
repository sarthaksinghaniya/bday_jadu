import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Mail, RotateCcw } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const letterParagraphs = [
  'I don’t know whether you realise how many little memories we’ve collected along the way.',
  'From a random SIH interview to hackathons, trips, stupid phases and difficult days — we’ve experienced quite a bit together.',
  'I’m genuinely grateful that our paths crossed.',
  'I hope life gives you countless reasons to be bold, happy, fearless and unapologetically yourself.',
  'And wherever life takes us, I hope we never lose the ability to look back at these memories and laugh at how ridiculously everything started.',
  'Thank you for being you.',
]

export default function Forever() {
  const prefersReduced = useReducedMotion()
  const navigate = useNavigate()

  const handleRelive = () => {
    navigate('/', { state: { replayIntro: Date.now() } })
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <PageTransition className="relative z-20 mx-auto max-w-3xl px-5 pt-28 pb-16 sm:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/75 uppercase">
          <Mail className="h-3.5 w-3.5 text-violet-400" />
          Page 08 · The Final Letter
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-violet-50 sm:text-5xl">
          Happy Birthday, Kala Jadu
        </h1>
      </div>

      {/* Dark vintage-paper letter */}
      <motion.article
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="vintage-paper relative overflow-hidden rounded-3xl border border-violet-200/20 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:p-12"
      >
        {/* Subtle ink seal */}
        <div
          aria-hidden="true"
          className="mb-8 flex items-center justify-between border-b border-violet-200/10 pb-5"
        >
          <span className="font-hand text-2xl text-violet-200/90">
            Dear Kala Jadu,
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-violet-300/30 bg-violet-950/60 font-serif text-sm tracking-widest text-violet-200 shadow-inner">
            KJ
          </span>
        </div>

        <div className="space-y-5">
          {letterParagraphs.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.08, 0.4) }}
              className="font-hand text-2xl leading-relaxed text-violet-100/90 sm:text-[27px]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <p className="mt-8 font-hand text-3xl text-violet-200">
          Stay magical, Kala Jadu. 🖤
        </p>
      </motion.article>

      {/* Final screen */}
      <motion.section
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mt-16 text-center"
      >
        <p className="font-serif text-2xl italic text-violet-100 sm:text-4xl">
          &ldquo;Some magic deserves to stay unexplained.&rdquo;
        </p>

        <button
          type="button"
          onClick={handleRelive}
          className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-violet-300/35 bg-violet-600/30 px-7 py-3.5 text-sm font-medium text-violet-50 shadow-[0_0_28px_rgba(124,58,237,0.3)] transition hover:border-violet-200/50 hover:bg-violet-600/45 active:scale-95"
        >
          <span>Relive the magic</span>
          <RotateCcw className="h-4 w-4" />
        </button>
      </motion.section>
    </PageTransition>
  )
}
