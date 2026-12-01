import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Images } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Polaroid from '../components/Polaroid'
import Lightbox from '../components/Lightbox'
import { memories, memoryCategories } from '../data/memories'

export default function Memories() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeItem, setActiveItem] = useState(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return memories
    return memories.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const activeIndex = activeItem
    ? filtered.findIndex((item) => item.id === activeItem.id)
    : -1

  const handlePrev = () => {
    if (activeIndex === -1 || filtered.length === 0) return
    const nextIdx = (activeIndex - 1 + filtered.length) % filtered.length
    setActiveItem(filtered[nextIdx])
  }

  const handleNext = () => {
    if (activeIndex === -1 || filtered.length === 0) return
    const nextIdx = (activeIndex + 1) % filtered.length
    setActiveItem(filtered[nextIdx])
  }

  return (
    <PageTransition className="relative z-20 mx-auto max-w-5xl px-5 pt-28 pb-16 sm:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] text-violet-300/75 uppercase">
          <Images className="h-3.5 w-3.5 text-violet-400" />
          Page 04 · The Memory Vault
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-violet-50 sm:text-6xl">
          Polaroids in the Dark
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-violet-200/70 sm:text-base">
          Kept in their original proportions, unfiltered and unhurried. Tap any
          frame to expand.
        </p>
      </div>

      {/* Category tabs (tap-friendly, no hover required) */}
      <div
        role="tablist"
        aria-label="Memory categories"
        className="mb-12 flex flex-wrap items-center justify-center gap-2"
      >
        {memoryCategories.map((cat) => {
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs tracking-wide transition ${
                isActive
                  ? 'border border-violet-300/40 bg-violet-500/25 text-violet-50 shadow-[0_0_20px_rgba(124,58,237,0.22)]'
                  : 'border border-white/10 bg-white/[0.03] text-violet-200/70 hover:border-violet-300/25 hover:text-violet-100'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Masonry-style Polaroid gallery */}
      <div className="columns-1 gap-7 sm:columns-2">
        {filtered.map((item, idx) => (
          <Polaroid
            key={item.id}
            item={item}
            index={idx}
            onOpen={setActiveItem}
          />
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/journey"
          className="text-sm text-violet-200/65 transition hover:text-violet-100"
        >
          ← Back to Journey
        </Link>
        <Link
          to="/poetry"
          className="group inline-flex items-center gap-2.5 rounded-full border border-violet-300/30 bg-violet-600/25 px-6 py-3 text-sm font-medium text-violet-50 transition hover:border-violet-200/50 hover:bg-violet-600/40"
        >
          <span>Step into the Poetry Room</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <Lightbox
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={filtered.length > 1}
      />
    </PageTransition>
  )
}
