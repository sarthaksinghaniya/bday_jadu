import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Play, RotateCcw, SkipForward } from 'lucide-react'

/**
 * Page 01 opening sequence:
 * 1. Black screen
 * 2. Muted autoplay rounded cinematic video (/youpretty.mp4)
 * 3. Smooth fade after ~6s (or video end / skip) into dark purple twilight reveal
 * 4. Slow KALA JADU reveal + subtitle + "Enter the little universe ->"
 */
export default function IntroVideo({ onEnterUniverse, forcePlayKey = 0 }) {
  const prefersReduced = useReducedMotion()
  const videoRef = useRef(null)
  const [stage, setStage] = useState(prefersReduced ? 'revealed' : 'black') // 'black' | 'playing' | 'blocked' | 'revealed'
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    if (prefersReduced) {
      setStage('revealed')
      return
    }

    setStage('black')
    const startTimer = setTimeout(() => {
      setStage('playing')
    }, 550)

    return () => clearTimeout(startTimer)
  }, [forcePlayKey, prefersReduced])

  useEffect(() => {
    if (stage !== 'playing') return
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.currentTime = 0

    const playPromise = video.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.catch(() => {
        // Autoplay blocked by browser policy -> show graceful fallback
        setStage('blocked')
      })
    }

    // Smoothly fade from video to the dark purple title reveal after ~6 seconds
    const fadeTimer = setTimeout(() => {
      setStage('revealed')
    }, 6000)

    return () => clearTimeout(fadeTimer)
  }, [stage])

  const handleManualPlay = () => {
    const video = videoRef.current
    if (!video) {
      setStage('revealed')
      return
    }
    video.muted = true
    video
      .play()
      .then(() => {
        setStage('playing')
      })
      .catch(() => {
        setStage('revealed')
      })
  }

  const handleSkip = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setStage('revealed')
  }

  const handleReplay = () => {
    setStage('playing')
  }

  const showVideoLayer = stage === 'playing' || stage === 'blocked'

  return (
    <section
      aria-label="Opening sequence"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-16"
    >
      {/* Pure black backdrop during the opening video phase */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: stage === 'revealed' ? 0 : 1 }}
        transition={{ duration: prefersReduced ? 0 : 1.3, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-10 bg-black"
      />

      {/* Cinematic video phase */}
      <motion.div
        initial={false}
        animate={{
          opacity: showVideoLayer ? 1 : 0,
          scale: showVideoLayer ? 1 : 0.96,
        }}
        transition={{ duration: prefersReduced ? 0 : 1.0, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-20 flex w-full max-w-2xl flex-col items-center ${
          showVideoLayer ? 'pointer-events-auto' : 'pointer-events-none hidden'
        }`}
      >
        <div className="relative w-full overflow-hidden rounded-3xl border border-violet-300/15 bg-black shadow-[0_30px_90px_rgba(91,33,182,0.28)]">
          {/* Ambient vignette inside frame */}
          <div className="pointer-events-none absolute inset-0 z-10 rounded-3xl ring-1 ring-inset ring-white/10" />

          <video
            ref={videoRef}
            src="/youpretty.mp4"
            muted
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onEnded={() => setStage('revealed')}
            onError={() => setStage('revealed')}
            className="max-h-[70vh] w-full bg-black object-contain"
          />

          {!videoReady && stage === 'playing' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80">
              <span className="text-xs tracking-[0.25em] text-violet-200/60 uppercase">
                Entering the woods...
              </span>
            </div>
          )}

          {stage === 'blocked' && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-black/75 p-6 text-center backdrop-blur-sm">
              <p className="font-serif text-xl text-violet-100">
                Your browser paused autoplay.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleManualPlay}
                  className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-600/30 px-5 py-2.5 text-sm text-violet-100 transition hover:bg-violet-600/45"
                >
                  <Play className="h-4 w-4" />
                  Play opening
                </button>
                <button
                  type="button"
                  onClick={handleSkip}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-violet-200/80 transition hover:bg-white/10"
                >
                  Skip intro
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-white/[0.04] px-4 py-2 text-xs tracking-widest text-violet-200/70 uppercase transition hover:border-violet-300/35 hover:text-violet-100"
        >
          <span>Skip intro</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </motion.div>

      {/* Dark purple twilight title reveal */}
      {stage === 'revealed' && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Soft purple glow behind title */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 h-56 w-56 rounded-full bg-violet-700/20 blur-[90px]"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mb-4 text-xs tracking-[0.35em] text-violet-300/75 uppercase"
          >
            A Friendship Written in Unexpected Magic
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, letterSpacing: '0.28em', y: 14 }}
            animate={{ opacity: 1, letterSpacing: '0.14em', y: 0 }}
            transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl font-medium text-violet-50 drop-shadow-[0_0_32px_rgba(167,139,250,0.3)] sm:text-7xl md:text-8xl"
          >
            KALA JADU
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.85 }}
            className="mt-6 max-w-xl font-serif text-xl italic text-violet-200/90 sm:text-2xl"
          >
            &ldquo;I still haven&apos;t figured out what kind of magic you carry.&rdquo;
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 1.15 }}
            className="mt-3 max-w-md text-sm text-violet-200/60"
          >
            &ldquo;Some coincidences are too beautiful to be called coincidences.&rdquo;
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={onEnterUniverse}
              className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/25 px-7 py-3.5 text-sm font-medium tracking-wide text-violet-50 shadow-[0_0_30px_rgba(124,58,237,0.28)] transition hover:border-violet-200/50 hover:bg-violet-600/40"
            >
              <span>Enter the little universe</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3.5 text-xs tracking-wider text-violet-200/65 transition hover:border-violet-300/25 hover:text-violet-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay intro</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
