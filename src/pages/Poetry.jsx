import { Link } from 'react-router-dom'
import { ArrowRight, Feather } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PoetryReveal from '../components/PoetryReveal'
import { poemData } from '../data/poetry'

export default function Poetry() {
  return (
    <PageTransition className="relative min-h-screen overflow-hidden">
      {/* Full-screen photograph backdrop (handles tall portrait semcy.jpeg cleanly) */}
      <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden bg-[#06040a]">
        {/* Soft ambient blur layer for wide desktop aspect ratios */}
        <img
          src="/semcy.jpeg"
          alt=""
          className="h-full w-full scale-110 object-cover opacity-35 blur-2xl"
        />
        {/* Crisp full-height portrait anchor */}
        <img
          src="/semcy.jpeg"
          alt=""
          className="absolute inset-0 mx-auto h-full w-full object-contain object-center opacity-55 md:object-right md:pr-12 lg:pr-24"
        />
        {/* Dark translucent gradient overlay for poetic legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07050c]/85 via-[#090612]/72 to-[#07050c]/92 md:bg-gradient-to-r md:from-[#07050c]/95 md:via-[#080510]/80 md:to-[#07050c]/55" />
      </div>

      {/* Emotional centrepiece content */}
      <div className="relative z-20 mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-5 pt-28 pb-16 sm:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/80 uppercase">
            <Feather className="h-3.5 w-3.5 text-violet-300" />
            Page 05 · Poetry
          </span>

          <h1 className="mt-4 font-serif text-4xl font-medium italic text-violet-50 sm:text-6xl">
            {poemData.title}
          </h1>
          <p className="mt-2 text-sm text-violet-200/65">{poemData.subtitle}</p>

          <div className="mt-10 rounded-3xl border border-violet-200/10 bg-black/35 p-6 backdrop-blur-md sm:p-10">
            <PoetryReveal
              stanzas={poemData.stanzas}
              signature={poemData.signature}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/memories"
            className="text-sm text-violet-200/70 transition hover:text-violet-100"
          >
            ← Back to Memory Vault
          </Link>
          <Link
            to="/magic"
            className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/30 px-6 py-3 text-sm font-medium text-violet-50 backdrop-blur-md transition hover:border-violet-200/50 hover:bg-violet-600/45"
          >
            <span>Inspect The Kala Jadu Effect</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
