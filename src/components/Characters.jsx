import React, { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const characters = [
  {
    id: 'lucia',
    name: 'LUCIA',
    role: 'Protagonist',
    tagline: 'She came for a better life. She got something else.',
    bio: 'Born into poverty in the fictional state of Leonida, Lucia escaped a life of dead-ends through a series of increasingly dangerous choices. Sharp, ruthless, and fiercely loyal — she is Vice City&#39;s most dangerous new arrival.',
    stats: [
      { label: 'Driving', value: 92 },
      { label: 'Combat', value: 88 },
      { label: 'Stealth', value: 76 },
      { label: 'Charisma', value: 95 },
    ],
    color: '#FF2D78',
    secondaryColor: '#FF6B35',
    gradient: 'linear-gradient(135deg, #1a0510 0%, #2d0a1a 60%, #1a0510 100%)',
    silhouette: (
      <svg viewBox="0 0 200 380" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="lg1" cx="50%" cy="30%">
            <stop offset="0%" stopColor="#FF2D78" stopOpacity="0.25"/>
            <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="body1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a0510"/>
            <stop offset="100%" stopColor="#2d0a1a"/>
          </linearGradient>
        </defs>
        <rect width="200" height="380" fill="url(#lg1)"/>
        {/* Head */}
        <ellipse cx="100" cy="65" rx="26" ry="30" fill="url(#body1)" stroke="#FF2D78" strokeWidth="0.8" strokeOpacity="0.6"/>
        {/* Hair */}
        <path d="M74 55 Q100 30 126 55 Q120 45 100 42 Q80 45 74 55Z" fill="#0d0508" stroke="#FF2D78" strokeWidth="0.5" strokeOpacity="0.4"/>
        {/* Neck */}
        <rect x="93" y="92" width="14" height="18" rx="4" fill="url(#body1)"/>
        {/* Jacket body */}
        <path d="M60 108 Q70 100 100 105 Q130 100 140 108 L148 200 Q130 215 100 218 Q70 215 52 200Z"
          fill="url(#body1)" stroke="#FF2D78" strokeWidth="0.8" strokeOpacity="0.5"/>
        {/* Jacket collar V */}
        <path d="M85 108 L100 130 L115 108" stroke="#FF6B35" strokeWidth="1" fill="none" strokeOpacity="0.7"/>
        {/* Arms */}
        <path d="M60 112 Q42 145 38 185 Q44 195 54 188 Q62 158 72 128Z" fill="url(#body1)" stroke="#FF2D78" strokeWidth="0.6" strokeOpacity="0.4"/>
        <path d="M140 112 Q158 145 162 185 Q156 195 146 188 Q138 158 128 128Z" fill="url(#body1)" stroke="#FF2D78" strokeWidth="0.6" strokeOpacity="0.4"/>
        {/* Hands */}
        <ellipse cx="46" cy="193" rx="9" ry="12" fill="url(#body1)" stroke="#FF2D78" strokeWidth="0.5" strokeOpacity="0.5"/>
        <ellipse cx="154" cy="193" rx="9" ry="12" fill="url(#body1)" stroke="#FF2D78" strokeWidth="0.5" strokeOpacity="0.5"/>
        {/* Pants */}
        <path d="M64 215 Q70 260 66 320 L88 322 Q94 270 100 245 Q106 270 112 322 L134 320 Q130 260 136 215Z"
          fill="#0d0518" stroke="#B026FF" strokeWidth="0.6" strokeOpacity="0.5"/>
        {/* Boots */}
        <rect x="62" y="316" width="28" height="24" rx="4" fill="#080310" stroke="#FF2D78" strokeWidth="0.8" strokeOpacity="0.6"/>
        <rect x="110" y="316" width="28" height="24" rx="4" fill="#080310" stroke="#FF2D78" strokeWidth="0.8" strokeOpacity="0.6"/>
        {/* Neon trim on jacket */}
        <path d="M60 110 Q70 104 100 107 Q130 104 140 110" stroke="#FF2D78" strokeWidth="1.2" fill="none" strokeOpacity="0.8"/>
        {/* Eyes glow */}
        <ellipse cx="91" cy="62" rx="4" ry="3" fill="#FF2D78" opacity="0.5"/>
        <ellipse cx="109" cy="62" rx="4" ry="3" fill="#FF2D78" opacity="0.5"/>
        {/* Ground glow */}
        <ellipse cx="100" cy="345" rx="45" ry="8" fill="#FF2D78" opacity="0.06"/>
      </svg>
    ),
  },
  {
    id: 'jason',
    name: 'JASON',
    role: 'Co-Protagonist',
    tagline: 'Vice City built him. Vice City will bury him.',
    bio: 'A mid-level criminal with connections across every corner of Vice City, Jason has survived years of violence by being smarter than everyone around him. His partnership with Lucia will either make them legends — or get them both killed.',
    stats: [
      { label: 'Driving', value: 85 },
      { label: 'Combat', value: 94 },
      { label: 'Stealth', value: 68 },
      { label: 'Charisma', value: 79 },
    ],
    color: '#00D4FF',
    secondaryColor: '#B026FF',
    gradient: 'linear-gradient(135deg, #050518 0%, #0a1030 60%, #050518 100%)',
    silhouette: (
      <svg viewBox="0 0 200 380" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="lg2" cx="50%" cy="30%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="body2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#070720"/>
            <stop offset="100%" stopColor="#0d1030"/>
          </linearGradient>
        </defs>
        <rect width="200" height="380" fill="url(#lg2)"/>
        {/* Head (slightly larger/broader) */}
        <ellipse cx="100" cy="63" rx="29" ry="31" fill="url(#body2)" stroke="#00D4FF" strokeWidth="0.8" strokeOpacity="0.6"/>
        {/* Short hair */}
        <path d="M71 50 Q100 38 129 50 Q122 40 100 38 Q78 40 71 50Z" fill="#050515" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.4"/>
        {/* Neck */}
        <rect x="92" y="91" width="16" height="18" rx="3" fill="url(#body2)"/>
        {/* Hoodie/jacket - broader shoulders */}
        <path d="M52 108 Q65 98 100 103 Q135 98 148 108 L158 205 Q136 220 100 222 Q64 220 42 205Z"
          fill="url(#body2)" stroke="#00D4FF" strokeWidth="0.8" strokeOpacity="0.5"/>
        {/* Hood hanging back */}
        <path d="M78 103 Q100 90 122 103 Q110 86 100 84 Q90 86 78 103Z" fill="#060618" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.3"/>
        {/* Arms - thicker */}
        <path d="M52 112 Q30 148 26 190 Q33 200 46 194 Q54 162 68 130Z" fill="url(#body2)" stroke="#00D4FF" strokeWidth="0.6" strokeOpacity="0.4"/>
        <path d="M148 112 Q170 148 174 190 Q167 200 154 194 Q146 162 132 130Z" fill="url(#body2)" stroke="#00D4FF" strokeWidth="0.6" strokeOpacity="0.4"/>
        {/* Hands */}
        <ellipse cx="36" cy="198" rx="11" ry="13" fill="url(#body2)" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.5"/>
        <ellipse cx="164" cy="198" rx="11" ry="13" fill="url(#body2)" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.5"/>
        {/* Cargo pants */}
        <path d="M58 218 Q63 264 58 322 L83 324 Q90 272 100 248 Q110 272 117 324 L142 322 Q137 264 142 218Z"
          fill="#080820" stroke="#00D4FF" strokeWidth="0.6" strokeOpacity="0.4"/>
        {/* Cargo pocket */}
        <rect x="60" y="250" width="20" height="18" rx="2" fill="none" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.4"/>
        {/* Boots */}
        <rect x="54" y="318" width="30" height="25" rx="3" fill="#050510" stroke="#00D4FF" strokeWidth="0.8" strokeOpacity="0.6"/>
        <rect x="116" y="318" width="30" height="25" rx="3" fill="#050510" stroke="#00D4FF" strokeWidth="0.8" strokeOpacity="0.6"/>
        {/* Eyes glow */}
        <ellipse cx="89" cy="61" rx="5" ry="3.5" fill="#00D4FF" opacity="0.45"/>
        <ellipse cx="111" cy="61" rx="5" ry="3.5" fill="#00D4FF" opacity="0.45"/>
        {/* Ground glow */}
        <ellipse cx="100" cy="348" rx="50" ry="9" fill="#00D4FF" opacity="0.05"/>
      </svg>
    ),
  },
]

function StatBar({ label, value, color, delay }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</span>
        <span className="font-mono text-xs" style={{ color }}>{value}</span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1, delay: delay + 0.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function Characters() {
  const [active, setActive] = useState(0)
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const char = characters[active]

  return (
    <section
      ref={ref}
      className="relative py-28 px-4 md:px-12 overflow-hidden"
      style={{ background: char.gradient, transition: 'background 0.8s ease' }}
    >
      {/* Top/bottom dividers */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${char.color}, transparent)` }} />
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${char.secondaryColor}, transparent)` }} />

      {/* Atmospheric glow behind character */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-96 h-96 rounded-full"
          style={{ background: `radial-gradient(circle, ${char.color}12, transparent)` }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px" style={{ background: char.color }} />
            <span className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: char.color }}>
              Characters
            </span>
            <div className="w-8 h-px" style={{ background: char.color }} />
          </div>
          <h2
            className="font-display text-5xl md:text-7xl leading-none"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            <span className="text-white">MEET THE </span>
            <span style={{ color: char.color, textShadow: `0 0 30px ${char.color}60` }}>PLAYERS</span>
          </h2>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-3 mb-12">
          {characters.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-2.5 rounded-full font-mono text-xs tracking-widest uppercase transition-all duration-400"
              style={{
                background: active === i ? `linear-gradient(135deg, ${c.color}30, ${c.secondaryColor}20)` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${active === i ? c.color + '50' : 'rgba(255,255,255,0.08)'}`,
                color: active === i ? c.color : 'rgba(255,255,255,0.4)',
                boxShadow: active === i ? `0 0 20px ${c.color}25` : 'none',
              }}
            >
              {c.name}
            </motion.button>
          ))}
        </div>

        {/* Character display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={char.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-5 gap-8 items-center"
          >
            {/* Character silhouette */}
            <div className="md:col-span-2 flex justify-center">
              <motion.div
                className="relative w-56 md:w-72"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {char.silhouette}

                {/* Name plate */}
                <div className="absolute -bottom-4 left-0 right-0 text-center">
                  <div
                    className="inline-block px-5 py-1.5 rounded-full font-mono text-xs tracking-[0.3em]"
                    style={{
                      background: `${char.color}15`,
                      border: `1px solid ${char.color}30`,
                      color: char.color,
                    }}
                  >
                    {char.role}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Info */}
            <div className="md:col-span-3 pt-8 md:pt-0">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <h3
                  className="font-display text-6xl md:text-8xl leading-none mb-2"
                  style={{ fontFamily: 'Bebas Neue', color: char.color, textShadow: `0 0 40px ${char.color}50` }}
                >
                  {char.name}
                </h3>

                <p
                  className="font-body text-base md:text-lg italic mb-5"
                  style={{ color: 'rgba(255,255,255,0.45)', fontStyle: 'italic' }}
                >
                  "{char.tagline}"
                </p>

                <p
                  className="font-body text-sm leading-relaxed mb-8"
                  style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.85 }}
                >
                  {char.bio}
                </p>

                {/* Stat bars */}
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border: `1px solid ${char.color}15`,
                  }}
                >
                  <p
                    className="font-mono text-xs tracking-[0.25em] uppercase mb-4"
                    style={{ color: 'rgba(255,255,255,0.25)' }}
                  >
                    Character Stats
                  </p>
                  {char.stats.map(({ label, value }, i) => (
                    <StatBar key={label} label={label} value={value} color={char.color} delay={i * 0.1} />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
