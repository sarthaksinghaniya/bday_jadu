import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2, RotateCcw, Search, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const traits = [
  {
    label: 'Beauty',
    verdict: 'suspiciously high.',
    threshold: 20,
    note: 'Photographic evidence in /memories confirms effortless presence.',
  },
  {
    label: 'Boldness',
    verdict: 'beyond control.',
    threshold: 40,
    note: 'Shows up late to SIH online, casually owns the room anyway.',
  },
  {
    label: 'Loyalty',
    verdict: 'legendary.',
    threshold: 60,
    note: 'Present for the wins, steady when days turn heavy.',
  },
  {
    label: 'Friendship',
    verdict: 'priceless.',
    threshold: 80,
    note: 'Turns Hanubell ignoring-contests into unforgettable lore.',
  },
  {
    label: 'Black magic',
    verdict: 'highly suspected.',
    threshold: 100,
    note: 'No ordinary explanation accounts for this much impact.',
  },
]

const meterLogs = {
  0: 'Click Investigate to scan the evidence...',
  20: 'Scanning SIH archives... anomalies detected immediately.',
  40: 'Measuring boldness levels... needle broke past the scale.',
  60: 'Cross-checking Hanubell & IIT Mandi incidents... laughter confirmed.',
  80: 'Evaluating loyalty under pressure... off the charts.',
  100: 'Case closed. Definitely black magic. 😭',
}

export default function Magic() {
  const prefersReduced = useReducedMotion()
  const [progress, setProgress] = useState(0)

  const isClosed = progress >= 100

  const handleInvestigate = () => {
    setProgress((prev) => Math.min(100, prev + 20))
  }

  const handleReset = () => {
    setProgress(0)
  }

  return (
    <PageTransition className="relative z-20 mx-auto max-w-4xl px-5 pt-28 pb-16 sm:px-8">
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/75 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          Page 06 · Forensic Dossier
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-violet-50 sm:text-6xl">
          The Kala Jadu Effect
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm text-violet-200/70 sm:text-base">
          Subject under investigation: <strong className="text-violet-100">Kala Jadu</strong>
        </p>
      </div>

      {/* Interactive Investigation Meter Card */}
      <section className="rounded-3xl border border-violet-300/20 bg-[#120b20]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.22em] text-violet-300/70 uppercase">
              Magic Meter
            </p>
            <p className="mt-1 font-serif text-2xl text-violet-50">
              {progress}% Verified
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {!isClosed ? (
              <button
                type="button"
                onClick={handleInvestigate}
                className="inline-flex items-center gap-2 rounded-full border border-violet-300/40 bg-violet-600/35 px-5 py-2.5 text-sm font-medium text-violet-50 shadow-[0_0_24px_rgba(124,58,237,0.3)] transition hover:bg-violet-600/50 active:scale-95"
              >
                <Search className="h-4 w-4" />
                Investigate
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm text-violet-200 transition hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                Re-investigate
              </button>
            )}
          </div>
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-5 h-3.5 w-full overflow-hidden rounded-full border border-violet-300/15 bg-black/50 p-0.5">
          <motion.div
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-violet-600 via-purple-400 to-fuchsia-400 shadow-[0_0_16px_rgba(167,139,250,0.6)]"
          />
        </div>

        <p
          className={`mt-4 text-sm font-medium ${
            isClosed ? 'text-lg font-serif text-violet-100' : 'text-violet-200/75'
          }`}
        >
          {meterLogs[progress]}
        </p>

        {/* Trait Cards */}
        <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
          {traits.map((trait) => {
            const unlocked = progress >= trait.threshold
            return (
              <motion.div
                key={trait.label}
                initial={false}
                animate={{
                  opacity: unlocked ? 1 : 0.55,
                  borderColor: unlocked
                    ? 'rgba(196, 181, 253, 0.35)'
                    : 'rgba(196, 181, 253, 0.1)',
                }}
                transition={{ duration: prefersReduced ? 0 : 0.3 }}
                className="rounded-2xl border bg-black/30 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-xl text-violet-50">
                    {trait.label}:{' '}
                    <span className="italic text-violet-300">{trait.verdict}</span>
                  </span>
                  {unlocked && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-300" />
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-violet-200/70">
                  {unlocked ? trait.note : 'Click Investigate to unlock field note.'}
                </p>
              </motion.div>
            )
          })}
        </div>

        {isClosed && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl border border-violet-300/30 bg-violet-950/50 p-5 text-center"
          >
            <p className="font-serif text-2xl text-violet-50 sm:text-3xl">
              &ldquo;Case closed. Definitely black magic.&rdquo; 😭
            </p>
          </motion.div>
        )}
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/poetry"
          className="text-sm text-violet-200/65 transition hover:text-violet-100"
        >
          ← Back to Poetry
        </Link>
        <Link
          to="/bond"
          className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/25 px-6 py-3 text-sm font-medium text-violet-50 transition hover:border-violet-200/50 hover:bg-violet-600/40"
        >
          <span>Through Every Version</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </PageTransition>
  )
}
