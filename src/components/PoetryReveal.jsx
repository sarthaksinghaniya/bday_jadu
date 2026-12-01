import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Eye, RotateCcw } from 'lucide-react'

export default function PoetryReveal({ stanzas, signature }) {
  const prefersReduced = useReducedMotion()
  const totalLines = stanzas.reduce((sum, stanza) => sum + stanza.length, 0)
  const [visibleCount, setVisibleCount] = useState(prefersReduced ? totalLines : 0)
  const [replayKey, setReplayKey] = useState(0)

  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(totalLines)
      return
    }

    setVisibleCount(1)
    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= totalLines) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 620)

    return () => clearInterval(interval)
  }, [totalLines, replayKey, prefersReduced])

  const allShown = visibleCount >= totalLines
  let runningIndex = 0

  return (
    <div className="space-y-8">
      <div className="space-y-7">
        {stanzas.map((stanza, stanzaIdx) => (
          <div key={stanzaIdx} className="space-y-2">
            {stanza.map((line, lineIdx) => {
              const currentLineIndex = runningIndex
              runningIndex += 1
              const isVisible = currentLineIndex < visibleCount

              return (
                <motion.p
                  key={lineIdx}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={
                    isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
                  }
                  transition={{ duration: prefersReduced ? 0 : 0.7, ease: 'easeOut' }}
                  className="font-serif text-xl leading-relaxed tracking-wide text-violet-50/95 sm:text-2xl"
                >
                  {line}
                </motion.p>
              )
            })}
          </div>
        ))}
      </div>

      {/* Handwritten signature */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
        animate={allShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
        transition={{ duration: prefersReduced ? 0 : 0.85, delay: 0.25 }}
        className="pt-4 font-hand text-2xl text-violet-200/95 sm:text-3xl"
      >
        {signature}
      </motion.p>

      {/* Subtle controls */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        {!allShown && (
          <button
            type="button"
            onClick={() => setVisibleCount(totalLines)}
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/25 bg-white/[0.05] px-4 py-1.5 text-xs text-violet-200/80 transition hover:bg-white/10 hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
            Reveal full poem
          </button>
        )}

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-violet-200/65 transition hover:border-violet-300/25 hover:text-violet-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Read line by line again
        </button>
      </div>
    </div>
  )
}
