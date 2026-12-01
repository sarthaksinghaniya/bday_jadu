import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Compass,
  Feather,
  HeartHandshake,
  Images,
  Sparkles,
} from 'lucide-react'
import IntroVideo from '../components/IntroVideo'
import PageTransition from '../components/PageTransition'
import { memories } from '../data/memories'

const highlights = [
  {
    icon: BookOpen,
    label: 'The Origin',
    title: 'An SIH interview that went off-script',
    description:
      'Someone else had already been picked. Then you disappeared offline for a day or two — and somehow changed the whole story.',
    to: '/origin',
  },
  {
    icon: Compass,
    label: 'The Journey',
    title: 'From Hanubell nonsense to IIT trips',
    description:
      'Hackathons, deliberate ignoring contests, IIT Mandi adventures, and standing steady through IIT Roorkee.',
    to: '/journey',
  },
  {
    icon: Sparkles,
    label: 'The Case File',
    title: 'The Kala Jadu Effect',
    description:
      'A completely scientific, 100% objective investigation into suspicious levels of boldness, loyalty, and black magic.',
    to: '/magic',
  },
  {
    icon: HeartHandshake,
    label: 'The Bond',
    title: 'Through every version',
    description:
      'Not just the celebrations — the quiet lows, the growth, and everything in between.',
    to: '/bond',
  },
]

export default function Home() {
  const prefersReduced = useReducedMotion()
  const universeRef = useRef(null)
  const location = useLocation()
  const forceReplay = location.state?.replayIntro || 0

  const previewPhotos = memories.filter((m) => m.category !== 'poetry')

  const scrollToUniverse = () => {
    universeRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <PageTransition>
      {/* Level 1, Part 1: Intro video + opening title reveal */}
      <IntroVideo onEnterUniverse={scrollToUniverse} forcePlayKey={forceReplay} />

      {/* Level 1, Part 2: Continuous cinematic scrolling introduction */}
      <div
        ref={universeRef}
        className="relative z-20 mx-auto max-w-5xl space-y-28 px-5 pt-16 pb-12 sm:px-8"
      >
        {/* Short Introduction */}
        <motion.section
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs tracking-[0.3em] text-violet-300/75 uppercase">
            Happy Birthday, Kala Jadu
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-snug font-medium text-violet-50 sm:text-5xl">
            This isn&apos;t a website about how extraordinary she is.
            <span className="mt-2 block text-violet-300/90 italic">
              It&apos;s about how extraordinary an ordinary friendship can become.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-violet-200/75 sm:text-lg">
            No forced drama. No background noise. Just a quiet nocturnal archive of
            how a random recruitment call turned into one of the most unexpected,
            unfiltered, and irreplaceable chapters of life.
          </p>
        </motion.section>

        {/* Friendship Highlights */}
        <section aria-labelledby="highlights-heading">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs tracking-[0.25em] text-violet-300/70 uppercase">
                Chapter Index
              </span>
              <h2
                id="highlights-heading"
                className="mt-2 font-serif text-3xl text-violet-50 sm:text-4xl"
              >
                Fragments of the Spell
              </h2>
            </div>
            <Link
              to="/origin"
              className="inline-flex items-center gap-2 text-sm text-violet-300 transition hover:text-violet-100"
            >
              <span>Start from chapter one</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <Link
                    to={item.to}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-violet-300/15 bg-[#120b20]/70 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-violet-300/35 hover:bg-[#19102b]/85"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-violet-300/75 uppercase">
                          <Icon className="h-4 w-4 text-violet-400" />
                          {item.label}
                        </span>
                        <ArrowRight className="h-4 w-4 text-violet-300/40 transition-transform group-hover:translate-x-1 group-hover:text-violet-200" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-violet-50">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-violet-200/70">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Preview of the Memory Vault */}
        <section aria-labelledby="vault-preview-heading">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs tracking-[0.25em] text-violet-300/70 uppercase">
                <Images className="h-3.5 w-3.5 text-violet-400" />
                The Memory Vault
              </span>
              <h2
                id="vault-preview-heading"
                className="mt-2 font-serif text-3xl text-violet-50 sm:text-4xl"
              >
                Frames Kept Safe
              </h2>
            </div>
            <Link
              to="/memories"
              className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/[0.04] px-4 py-2 text-xs tracking-wider text-violet-200 uppercase transition hover:border-violet-300/40 hover:text-white"
            >
              <span>Open full vault</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {previewPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link
                  to="/memories"
                  className="group block overflow-hidden rounded-2xl border border-violet-300/15 bg-[#140d22]/80 p-3 transition hover:border-violet-300/35"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-black/50">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 px-1">
                    <p className="text-[11px] tracking-[0.18em] text-violet-300/70 uppercase">
                      {photo.categoryLabel}
                    </p>
                    <p className="mt-1 font-serif text-lg text-violet-50">
                      {photo.title}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Magical Portal to Explore the Complete Story */}
        <motion.section
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-violet-300/20 bg-gradient-to-b from-[#1a0f30]/85 to-[#0c0716]/95 px-6 py-14 text-center shadow-[0_25px_80px_rgba(76,29,149,0.28)] sm:px-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[90px]"
          />

          <span className="relative text-xs tracking-[0.3em] text-violet-300/80 uppercase">
            The Portal
          </span>
          <h2 className="relative mt-3 font-serif text-3xl text-violet-50 sm:text-5xl">
            Step Inside the Complete Story
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-violet-200/75 sm:text-base">
            Follow the chapters in order — from an unlikely SIH interview to the
            poem waiting at the centre, and a final letter sealed for your birthday.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/origin"
              className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/35 bg-violet-600/30 px-7 py-3.5 text-sm font-medium text-violet-50 shadow-[0_0_28px_rgba(124,58,237,0.3)] transition hover:bg-violet-600/45"
            >
              <span>Begin at Page 02 · Origin</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/poetry"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm text-violet-200 transition hover:border-violet-300/35 hover:text-white"
            >
              <Feather className="h-4 w-4 text-violet-300" />
              <span>Visit the Poetry Room</span>
            </Link>
          </div>
        </motion.section>
      </div>
    </PageTransition>
  )
}
