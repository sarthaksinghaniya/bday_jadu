import { useEffect, useState } from 'react'

/**
 * Subtle twilight glow that follows a mouse pointer on desktop devices.
 * Disabled automatically on touch screens and reduced-motion preferences.
 */
export default function MagicCursor() {
  const [coords, setCoords] = useState({ x: -200, y: -200 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches || reducedMotion.matches) {
      return
    }

    setEnabled(true)

    const onMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, rgba(167, 139, 250, 0.09), transparent 70%)`,
      }}
    />
  )
}
