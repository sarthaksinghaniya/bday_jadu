import { useMemo } from 'react'

/**
 * Lightweight CSS-driven ambient particles and twilight haze.
 * Avoids canvas/WebGL particle libraries for smooth mobile performance.
 */
export default function StarField({ density = 26 }) {
  const particles = useMemo(() => {
    return Array.from({ length: density }, (_, i) => {
      const seed = (i * 37 + 17) % 100
      const top = (i * 53 + 11) % 96
      const left = (i * 71 + 23) % 96
      const size = i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5
      const duration = 6 + (seed % 7)
      const delay = (seed % 9) * 0.5
      const isLavender = i % 3 === 0

      return {
        id: i,
        top: `${top}%`,
        left: `${left}%`,
        size: `${size}px`,
        duration: `${duration}s`,
        delay: `${delay}s`,
        color: isLavender ? 'rgba(196, 181, 253, 0.7)' : 'rgba(233, 213, 255, 0.45)',
      }
    })
  }, [density])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle nocturnal forest aurora */}
      <div className="animate-pulse-aura absolute -top-40 left-1/2 h-[34rem] w-[42rem] -translate-x-1/2 rounded-full bg-violet-900/20 blur-[120px]" />
      <div className="absolute bottom-[-12rem] right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-purple-950/30 blur-[110px]" />
      <div className="absolute top-1/3 left-[-8rem] h-[22rem] w-[22rem] rounded-full bg-indigo-950/25 blur-[100px]" />

      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-drift-slow absolute rounded-full"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 8px ${p.color}`,
            '--drift-duration': p.duration,
            '--drift-delay': p.delay,
          }}
        />
      ))}
    </div>
  )
}
