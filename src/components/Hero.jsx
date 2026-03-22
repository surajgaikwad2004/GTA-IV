import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ThreeScene from './ThreeScene'

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  const scrollToTrailer = () => {
    document.getElementById('trailer')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden scanlines"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #0A0520 40%, #1A051A 70%, #0A0510 100%)' }}
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <ThreeScene />
      </div>

      {/* Sunset gradient overlay */}
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 40% at 50% 85%, rgba(255,107,53,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,5,16,0.8) 100%)',
        }}
      />

      {/* Horizontal scan line */}
      <motion.div
        className="absolute w-full h-px z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,45,120,0.5), transparent)' }}
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      />

      {/* Main Content */}
      <div
        className="relative z-10 text-center px-4 select-none"
        style={{
          transform: `translate(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        {/* Rockstar badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border-glow-anim"
          style={{
            background: 'rgba(255,45,120,0.08)',
            border: '1px solid rgba(255,45,120,0.3)',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#FF2D78', boxShadow: '0 0 6px #FF2D78' }}
          />
          <span
            className="font-mono text-xs tracking-[0.25em] uppercase"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            Rockstar Games • 2025
          </span>
        </motion.div>

        {/* Main title with glitch */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1
            className="glitch font-display leading-none"
            data-text="GRAND THEFT AUTO"
            style={{
              fontFamily: 'Bebas Neue, cursive',
              fontSize: 'clamp(2.5rem, 8vw, 8rem)',
              letterSpacing: '0.05em',
              color: 'rgba(255,255,255,0.92)',
              textShadow: '0 0 40px rgba(255,45,120,0.3)',
            }}
          >
            GRAND THEFT AUTO
          </h1>

          {/* VI with neon glow */}
          <div className="relative inline-block my-2">
            <h1
              className="font-display glow-pink"
              style={{
                fontFamily: 'Bebas Neue, cursive',
                fontSize: 'clamp(5rem, 18vw, 18rem)',
                lineHeight: 0.85,
                letterSpacing: '-0.02em',
                color: '#FF2D78',
                textShadow: `
                  0 0 20px #FF2D78,
                  0 0 60px rgba(255,45,120,0.6),
                  0 0 120px rgba(255,45,120,0.3),
                  0 0 200px rgba(176,38,255,0.2)
                `,
              }}
            >
              VI
            </h1>
            {/* Reflection */}
            <div
              className="absolute top-full left-0 right-0"
              style={{
                transform: 'scaleY(-0.3)',
                transformOrigin: 'top',
                opacity: 0.15,
                filter: 'blur(3px)',
                fontFamily: 'Bebas Neue, cursive',
                fontSize: 'clamp(5rem, 18vw, 18rem)',
                color: '#FF2D78',
                lineHeight: 0.85,
                pointerEvents: 'none',
              }}
            >
              VI
            </div>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-10"
        >
          <p
            className="font-mono text-base md:text-xl tracking-[0.5em] uppercase"
            style={{ color: 'rgba(0,212,255,0.8)', textShadow: '0 0 20px rgba(0,212,255,0.3)' }}
          >
            Welcome to Vice City
          </p>
          <p
            className="font-body text-sm md:text-base tracking-widest mt-2"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            The sun never sets on ambition
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA */}
          <motion.button
            onClick={scrollToTrailer}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,45,120,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="relative px-10 py-4 rounded font-body font-bold text-sm tracking-[0.2em] uppercase overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #FF2D78 0%, #B026FF 100%)',
              fontFamily: 'Rajdhani',
              color: '#fff',
              minWidth: 200,
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21" />
              </svg>
              Watch Trailer
            </span>
            {/* Shimmer overlay */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1), transparent)' }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded font-body font-bold text-sm tracking-[0.2em] uppercase"
            style={{
              background: 'transparent',
              border: '1px solid rgba(0,212,255,0.4)',
              color: 'rgba(0,212,255,0.9)',
              fontFamily: 'Rajdhani',
              minWidth: 200,
              boxShadow: '0 0 20px rgba(0,212,255,0.1)',
            }}
          >
            Pre-Order Now
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span
          className="font-mono text-xs tracking-[0.3em] uppercase"
          style={{ color: 'rgba(255,255,255,0.3)' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,45,120,0.6), transparent)',
          }}
        />
      </motion.div>

      {/* Corner decorations */}
      {[
        { corner: 'top-4 left-4', rx: 'border-t border-l' },
        { corner: 'top-4 right-4', rx: 'border-t border-r' },
        { corner: 'bottom-20 left-4', rx: 'border-b border-l' },
        { corner: 'bottom-20 right-4', rx: 'border-b border-r' },
      ].map(({ corner, rx }, i) => (
        <div
          key={i}
          className={`absolute ${corner} ${rx} w-6 h-6`}
          style={{ borderColor: 'rgba(255,45,120,0.3)' }}
        />
      ))}
    </section>
  )
}
