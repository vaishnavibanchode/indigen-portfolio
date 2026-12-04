import React, { useState, useEffect, Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CustomCursor } from '@/components/common/CustomCursor'
import { FilmGrain } from '@/components/common/FilmGrain'
import { MagneticButton } from '@/components/common/MagneticButton'
import { Preloader } from '@/sections/Preloader'
import { Hero } from '@/sections/Hero'
import { Problem } from '@/sections/Problem'
import { Solution } from '@/sections/Solution'
import { Services } from '@/sections/Services'
import { SelectedWork } from '@/sections/SelectedWork'
import { Process } from '@/sections/Process'
import { TechMarquee } from '@/sections/TechMarquee'
import { CTA } from '@/sections/CTA'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { TransitionProvider, RouteCurtain } from '@/lib/flipTransition'
import { getLenis } from '@/lib/lenis'
import { ScrollTrigger } from '@/lib/gsap'

const LazyWorkDetail = lazy(() => import('@/pages/WorkDetail'))

const HomePage: React.FC = () => {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const timer = setTimeout(() => {
      const target = document.querySelector<HTMLElement>(hash)
      if (target) {
        const lenis = getLenis()
        if (lenis) {
          lenis.scrollTo(target, { duration: 1 })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
      ScrollTrigger.refresh()
    }, 350)

    return () => clearTimeout(timer)
  }, [hash])

  return (
    <main className="relative">
      <Hero />
      <Problem />
      <Solution />
      <Services />
      <SelectedWork />
      <Process />
      <TechMarquee />
      <CTA />
    </main>
  )
}

const NotFoundPage: React.FC = () => (
  <main className="min-h-screen pt-40 pb-24 px-4 text-center flex flex-col items-center justify-center space-y-6">
    <span className="font-mono text-xs tracking-widest text-accent uppercase">[ERROR // 404]</span>
    <h1 className="font-display font-black text-4xl sm:text-6xl text-white">Page Not Found</h1>
    <p className="text-text-secondary max-w-md text-sm">
      The requested route does not exist in the Indigen Services archive.
    </p>
    <Link to="/">
      <MagneticButton variant="primary">Return Home</MagneticButton>
    </Link>
  </main>
)

const AppRoutes: React.FC = () => {
  const location = useLocation()

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 450)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <RouteCurtain>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center font-mono text-xs text-accent tracking-widest">
            [LOADING MODULE...]
          </div>
        }
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<LazyWorkDetail />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </RouteCurtain>
  )
}

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false)
  useSmoothScroll()

  return (
    <Router>
      <TransitionProvider>
        <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent selection:text-black relative">
          {/* Analog film grain texture */}
          <FilmGrain />

          {/* Custom interactive cursor */}
          <CustomCursor />

          {/* 0-100 Diagnostic preloader */}
          {!preloaderDone && (
            <Preloader onComplete={() => setPreloaderDone(true)} />
          )}

          {/* Header navigation */}
          <Header />

          {/* Route view with curtain transitions */}
          <AppRoutes />

          {/* Footer */}
          <Footer />
        </div>
      </TransitionProvider>
    </Router>
  )
}

export default App
