import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative z-20 mt-20 border-t border-violet-300/10 bg-[#07050c]/60 px-6 py-10 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-serif text-lg tracking-wide text-violet-100">
            Kala Jadu
          </p>
          <p className="mt-1 text-xs text-violet-200/55">
            How extraordinary an ordinary friendship can become. 🖤
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-violet-200/65">
          <Link to="/origin" className="transition hover:text-violet-100">
            Origin
          </Link>
          <Link to="/journey" className="transition hover:text-violet-100">
            Journey
          </Link>
          <Link to="/memories" className="transition hover:text-violet-100">
            Vault
          </Link>
          <Link to="/poetry" className="transition hover:text-violet-100">
            Poetry
          </Link>
          <Link to="/forever" className="transition hover:text-violet-100">
            Letter
          </Link>
        </div>
      </div>
    </footer>
  )
}
