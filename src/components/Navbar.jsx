import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, Sparkles } from 'lucide-react'
import MobileMenu from './MobileMenu'

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/origin', label: 'Origin' },
  { to: '/journey', label: 'Journey' },
  { to: '/memories', label: 'Memories' },
  { to: '/poetry', label: 'Poetry' },
  { to: '/magic', label: 'Kala Jadu' },
  { to: '/bond', label: 'Bond' },
  { to: '/forever', label: 'Letter' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <div className="pointer-events-auto flex w-full max-w-4xl items-center justify-between rounded-full border border-violet-300/15 bg-[#0e0918]/75 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl md:w-auto md:gap-2 md:px-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full px-2.5 py-1 text-sm font-medium tracking-wide text-violet-100 transition hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span className="font-serif text-base tracking-wider">KALA JADU</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1.5 text-xs tracking-wide transition ${
                    isActive
                      ? 'bg-violet-500/25 text-violet-100 shadow-[inset_0_0_0_1px_rgba(196,181,253,0.3)]'
                      : 'text-violet-200/70 hover:bg-white/5 hover:text-violet-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex items-center gap-1.5 rounded-full border border-violet-300/15 bg-violet-950/50 px-3 py-1.5 text-xs text-violet-100 transition active:scale-95 md:hidden"
          >
            <Menu className="h-3.5 w-3.5" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
      />
    </>
  )
}
