import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StarField from './components/StarField'
import MagicCursor from './components/MagicCursor'
import Home from './pages/Home'
import Origin from './pages/Origin'
import Journey from './pages/Journey'
import Memories from './pages/Memories'
import Poetry from './pages/Poetry'
import Magic from './pages/Magic'
import Bond from './pages/Bond'
import Forever from './pages/Forever'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/origin" element={<Origin />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/poetry" element={<Poetry />} />
        <Route path="/magic" element={<Magic />} />
        <Route path="/bond" element={<Bond />} />
        <Route path="/forever" element={<Forever />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative flex min-h-screen flex-col">
          <StarField />
          <MagicCursor />
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}
