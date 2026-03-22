import React, { useState, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import SceneSection from './components/SceneSection'
import Characters from './components/Characters'
import Features from './components/Features'
import ParallaxBanner from './components/ParallaxBanner'
import Countdown from './components/Countdown'
import TrailerSection from './components/TrailerSection'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setLoading(false), 600)
          return 100
        }
        return prev + Math.random() * 12
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="noise">
      {loading && <LoadingScreen progress={Math.min(loadProgress, 100)} />}
      {!loading && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <MusicToggle />
          <Navbar />
          <main>
            <Hero />
            <About />
            <SceneSection />
            <Characters />
            <Features />
            <ParallaxBanner />
            <Countdown />
            <TrailerSection />
            <Gallery />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
