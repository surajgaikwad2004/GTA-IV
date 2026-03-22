import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [section, setSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)

      // Detect active section
      const sections = ['home', 'about', 'features', 'trailer', 'gallery']
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) {
          setSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[9990]" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <motion.div
          className="h-full"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #FF2D78, #B026FF, #00D4FF)',
            boxShadow: '0 0 8px rgba(255,45,120,0.6)',
          }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Side nav dots */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
        {['home', 'about', 'features', 'trailer', 'gallery'].map((s) => (
          <button
            key={s}
            onClick={() => document.getElementById(s)?.scrollIntoView({ behavior: 'smooth' })}
            title={s.charAt(0).toUpperCase() + s.slice(1)}
            className="group flex items-center gap-2 justify-end"
          >
            <span
              className="font-mono text-[9px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ color: 'rgba(255,45,120,0.7)' }}
            >
              {s}
            </span>
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: section === s ? 8 : 5,
                height: section === s ? 8 : 5,
                background: section === s ? '#FF2D78' : 'rgba(255,255,255,0.2)',
                boxShadow: section === s ? '0 0 8px rgba(255,45,120,0.8)' : 'none',
              }}
            />
          </button>
        ))}
      </div>
    </>
  )
}
