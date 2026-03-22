import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ progress }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
        style={{ background: '#050510' }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* Animated background rings */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-pink-500/10"
              style={{
                width: `${200 + i * 150}px`,
                height: `${200 + i * 150}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10 + i * 3, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>

        {/* Rockstar Logo area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 relative z-10"
        >
          {/* Rockstar star icon */}
          <motion.div
            className="text-6xl mb-4"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <svg width="80" height="80" viewBox="0 0 80 80" className="mx-auto">
              <polygon
                points="40,5 50,30 77,30 55,48 63,75 40,58 17,75 25,48 3,30 30,30"
                fill="none"
                stroke="#FF2D78"
                strokeWidth="2"
                filter="url(#glow)"
              />
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
            </svg>
          </motion.div>

          <p
            className="font-mono text-xs tracking-[0.4em] uppercase mb-2"
            style={{ color: 'rgba(255,45,120,0.6)' }}
          >
            Rockstar Games Presents
          </p>
          <h1
            className="font-display text-7xl md:text-9xl tracking-wider glow-pink"
            style={{ color: '#FF2D78', fontFamily: 'Bebas Neue, cursive' }}
          >
            GTA VI
          </h1>
          <p className="font-mono text-sm tracking-[0.3em] mt-2" style={{ color: 'rgba(0,212,255,0.8)' }}>
            GRAND THEFT AUTO VI
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="relative z-10 w-72 md:w-96">
          <div className="flex justify-between mb-2">
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
              LOADING VICE CITY
            </span>
            <span className="font-mono text-xs" style={{ color: '#FF2D78' }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div
            className="h-1 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <motion.div
              className="h-full rounded-full shimmer"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between mt-3">
            {['TERRAIN', 'TRAFFIC', 'NPCs', 'AUDIO', 'SHADERS'].map((item, i) => (
              <span
                key={item}
                className="font-mono text-[9px] tracking-widest uppercase"
                style={{
                  color: progress > (i + 1) * 20
                    ? 'rgba(0,212,255,0.8)'
                    : 'rgba(255,255,255,0.2)'
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom hint */}
        <motion.p
          className="absolute bottom-8 font-mono text-xs tracking-widest"
          style={{ color: 'rgba(255,255,255,0.2)' }}
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          © 2025 ROCKSTAR GAMES
        </motion.p>
      </motion.div>
    </AnimatePresence>
  )
}
