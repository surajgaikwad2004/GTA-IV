import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function TrailerSection() {
  const [playing, setPlaying] = useState(false)
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="trailer"
      ref={ref}
      className="relative py-28 px-4 md:px-12 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #0d0520 50%, #050510 100%)' }}
    >
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #B026FF, #FF2D78, transparent)' }}
      />

      {/* Decorative lights */}
      <div className="absolute top-1/2 left-0 w-64 h-64 -translate-y-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(176,38,255,0.08), transparent)' }} />
      <div className="absolute top-1/2 right-0 w-64 h-64 -translate-y-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,45,120,0.08), transparent)' }} />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px" style={{ background: '#FF6B35' }} />
            <span className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: '#FF6B35' }}>
              Official Trailer
            </span>
            <div className="w-8 h-px" style={{ background: '#FF6B35' }} />
          </div>
          <h2
            className="font-display text-5xl md:text-7xl leading-none"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            <span className="text-white">EXPERIENCE THE </span>
            <span className="gradient-text-pink">LEGEND</span>
          </h2>
          <p
            className="font-body text-sm mt-3 tracking-wider"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            Get your first look at the world of Grand Theft Auto VI
          </p>
        </motion.div>

        {/* Video container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,45,120,0.2)',
            boxShadow: '0 0 80px rgba(255,45,120,0.1), 0 0 160px rgba(176,38,255,0.05)',
          }}
        >
          {/* Iframe or play state */}
          {playing ? (
            <div className="yt-container">
              <iframe
                src="https://www.youtube.com/embed/QdBZY2fkU-0?autoplay=1&rel=0&modestbranding=1"
                title="GTA VI Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none' }}
              />
            </div>
          ) : (
            <div
              className="relative cursor-pointer group"
              style={{ paddingBottom: '56.25%', background: '#080818' }}
              onClick={() => setPlaying(true)}
            >
              {/* Thumbnail background */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,107,53,0.12) 0%, transparent 70%),
                    linear-gradient(135deg, #050510 0%, #0d0525 50%, #050510 100%)
                  `,
                }}
              />

              {/* Animated scan lines */}
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,45,120,0.03) 3px, rgba(255,45,120,0.03) 4px)',
                }}
              />

              {/* Vice City text background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="font-display text-[15vw] select-none pointer-events-none opacity-5"
                  style={{ fontFamily: 'Bebas Neue', color: '#FF2D78', letterSpacing: '0.1em' }}
                >
                  VICE CITY
                </span>
              </div>

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  {/* Outer ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: '1px solid rgba(255,45,120,0.4)' }}
                    animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: '1px solid rgba(255,45,120,0.3)' }}
                    animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                  />

                  {/* Main button */}
                  <div
                    className="relative w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{
                      background: 'linear-gradient(135deg, #FF2D78, #B026FF)',
                      boxShadow: '0 0 40px rgba(255,45,120,0.5), 0 0 80px rgba(176,38,255,0.2)',
                    }}
                  >
                    <svg
                      width="28" height="28"
                      viewBox="0 0 24 24"
                      fill="white"
                      style={{ marginLeft: 4 }}
                    >
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </div>
                </motion.div>
              </div>

              {/* Bottom info bar */}
              <div
                className="absolute bottom-0 left-0 right-0 px-6 py-4 flex items-center justify-between"
                style={{
                  background: 'linear-gradient(0deg, rgba(5,5,16,0.9), transparent)',
                }}
              >
                <div>
                  <p className="font-display text-lg tracking-widest" style={{ fontFamily: 'Bebas Neue', color: '#fff' }}>
                    GRAND THEFT AUTO VI — OFFICIAL TRAILER 1
                  </p>
                  <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    Rockstar Games • 12M+ Views
                  </p>
                </div>
                <div
                  className="px-3 py-1 rounded font-mono text-xs"
                  style={{ background: 'rgba(255,45,120,0.2)', color: '#FF2D78', border: '1px solid rgba(255,45,120,0.3)' }}
                >
                  HD 4K
                </div>
              </div>
            </div>
          )}

          {/* Corner brackets */}
          {[
            'top-3 left-3 border-t-2 border-l-2',
            'top-3 right-3 border-t-2 border-r-2',
            'bottom-3 left-3 border-b-2 border-l-2',
            'bottom-3 right-3 border-b-2 border-r-2',
          ].map((cls, i) => (
            <div key={i} className={`absolute w-5 h-5 ${cls}`} style={{ borderColor: 'rgba(255,45,120,0.4)' }} />
          ))}
        </motion.div>

        {/* View count strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-8"
        >
          {[
            { icon: '▶', label: '12.4M Views' },
            { icon: '♡', label: '1.2M Likes' },
            { icon: '⤷', label: 'Share' },
          ].map(({ icon, label }) => (
            <button
              key={label}
              className="flex items-center gap-2 font-mono text-xs tracking-wider transition-all duration-300 hover:text-pink-400"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              <span>{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
