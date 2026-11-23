import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CustomCursor } from '@/components/common/CustomCursor'
import { FilmGrain } from '@/components/common/FilmGrain'
import { Preloader } from '@/sections/Preloader'
import { Hero } from '@/sections/Hero'
import { Problem } from '@/sections/Problem'
import { Solution } from '@/sections/Solution'
import { Services } from '@/sections/Services'
import { SelectedWork } from '@/sections/SelectedWork'
import { Process } from '@/sections/Process'
import { TechMarquee } from '@/sections/TechMarquee'
import { CTA } from '@/sections/CTA'
import { WorkDetail } from '@/pages/WorkDetail'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

const HomePage: React.FC = () => {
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

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false)
  useSmoothScroll()

  return (
    <Router>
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

        {/* Application routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
        </Routes>

        {/* Global technical footer */}
        <Footer />
      </div>
    </Router>
  )
}

export default App
