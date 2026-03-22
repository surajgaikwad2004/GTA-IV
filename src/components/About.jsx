import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '400km²', label: 'Open World Map' },
  { value: '100+', label: 'Story Missions' },
  { value: '4K', label: 'Ultra Graphics' },
  { value: '2025', label: 'Release Year' },
]

function AnimatedStat({ value, label, index }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="text-center p-6 relative"
    >
      <div
        className="font-display text-4xl md:text-5xl glow-pink"
        style={{ fontFamily: 'Bebas Neue', color: '#FF2D78' }}
      >
        {value}
      </div>
      <div
        className="font-mono text-xs tracking-widest uppercase mt-1"
        style={{ color: 'rgba(255,255,255,0.4)' }}
      >
        {label}
      </div>
    </motion.div>
  )
}

function WordReveal({ text, delay = 0 }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true })
  const words = text.split(' ')
  return (
    <span ref={ref} className="inline">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ delay: delay + i * 0.04, duration: 0.5 }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

export default function About() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-28 px-4 md:px-12 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #0a0520 50%, #050510 100%)' }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #FF2D78, #B026FF, transparent)' }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 -left-20 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FF2D78, transparent)' }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 -right-20 w-96 h-96 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, #B026FF, transparent)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px" style={{ background: '#FF2D78' }} />
              <span
                className="font-mono text-xs tracking-[0.3em] uppercase"
                style={{ color: '#FF2D78' }}
              >
                About the Game
              </span>
            </motion.div>

            {/* Title */}
            <h2
              className="font-display text-5xl md:text-7xl leading-none mb-6"
              style={{ fontFamily: 'Bebas Neue' }}
            >
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="block text-white"
              >
                RETURN TO
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="block gradient-text-pink"
              >
                VICE CITY
              </motion.span>
            </h2>

            {/* Description */}
            <div
              className="font-body text-base md:text-lg leading-relaxed mb-6"
              style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}
            >
              <p className="mb-4">
                <WordReveal
                  text="Grand Theft Auto VI takes players back to the sun-soaked streets of Vice City — reimagined with breathtaking next-gen fidelity and an unprecedented level of world detail."
                  delay={0.3}
                />
              </p>
              <p>
                <WordReveal
                  text="Experience the most expansive open world ever created, featuring dual protagonists, a living economy, dynamic law enforcement, and a narrative that redefines the modern crime saga."
                  delay={0.6}
                />
              </p>
            </div>

            {/* Quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="relative pl-5 mt-8"
              style={{ borderLeft: '2px solid #FF2D78' }}
            >
              <p
                className="font-body italic text-sm"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                "The most anticipated game in history returns with a story that will redefine the genre forever."
              </p>
              <span
                className="font-mono text-xs mt-2 block tracking-wider"
                style={{ color: 'rgba(255,45,120,0.6)' }}
              >
                — Rockstar Games
              </span>
            </motion.blockquote>
          </div>

          {/* Right: 3D-ish card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            {/* Main card */}
            <div
              className="glass rounded-2xl p-8 relative overflow-hidden"
              style={{
                border: '1px solid rgba(255,45,120,0.15)',
                boxShadow: '0 25px 80px rgba(255,45,120,0.08), 0 0 0 1px rgba(255,255,255,0.03)',
              }}
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-24 h-24"
                style={{
                  background: 'radial-gradient(circle at top right, rgba(255,45,120,0.15), transparent)',
                }}
              />

              {/* Vice City map placeholder with ASCII art style */}
              <div
                className="relative rounded-xl mb-6 overflow-hidden"
                style={{
                  height: 200,
                  background: 'linear-gradient(135deg, #0a0520 0%, #150a30 100%)',
                  border: '1px solid rgba(255,45,120,0.1)',
                }}
              >
                {/* Stylized map lines */}
                <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 200">
                  {/* Roads */}
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#FF2D78" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="200" stroke="#FF2D78" strokeWidth="1" />
                  <line x1="0" y1="50" x2="400" y2="150" stroke="#B026FF" strokeWidth="0.5" />
                  <line x1="0" y1="150" x2="400" y2="50" stroke="#B026FF" strokeWidth="0.5" />
                  {/* City blocks */}
                  {[50, 100, 150, 200, 250, 300, 350].map(x =>
                    [40, 80, 120, 160].map(y => (
                      <rect key={`${x}-${y}`} x={x-8} y={y-6} width={16} height={12}
                        fill="none" stroke="#00D4FF" strokeWidth="0.3" opacity="0.5" />
                    ))
                  )}
                  {/* Water */}
                  <ellipse cx="300" cy="150" rx="80" ry="40" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.2)" strokeWidth="0.5" />
                </svg>
                {/* Center label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="font-display text-2xl tracking-widest glow-pink"
                      style={{ fontFamily: 'Bebas Neue', color: '#FF2D78', opacity: 0.7 }}
                    >
                      VICE CITY
                    </div>
                    <div
                      className="font-mono text-xs tracking-widest"
                      style={{ color: 'rgba(0,212,255,0.5)' }}
                    >
                      MAP CLASSIFIED
                    </div>
                  </div>
                </div>
              </div>

              {/* Info rows */}
              {[
                { label: 'Platform', value: 'PS5 · Xbox Series X · PC' },
                { label: 'Genre', value: 'Open World Action-Adventure' },
                { label: 'Developer', value: 'Rockstar Games' },
                { label: 'Rating', value: 'M (Mature 17+)' },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between items-center py-3"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <span
                    className="font-mono text-xs tracking-wider uppercase"
                    style={{ color: 'rgba(255,255,255,0.3)' }}
                  >
                    {label}
                  </span>
                  <span
                    className="font-body text-sm font-semibold"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -top-4 -right-4 px-4 py-2 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #FF2D78, #FF6B35)',
                boxShadow: '0 0 20px rgba(255,45,120,0.5)',
              }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <span className="font-mono text-xs font-bold tracking-wider">COMING 2025</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 divide-x"
          style={{ borderTop: '1px solid rgba(255,45,120,0.1)', divideColor: 'rgba(255,45,120,0.1)' }}
        >
          {stats.map((s, i) => (
            <AnimatedStat key={s.label} {...s} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
