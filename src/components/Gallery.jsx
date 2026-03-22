import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Gallery items with SVG placeholder art
const galleryItems = [
  {
    id: 1, span: 'md:col-span-2 md:row-span-2', label: 'Vice City Skyline',
    tag: 'Environment',
    gradient: 'linear-gradient(135deg, #0d0525 0%, #1a0535 40%, #2d0a0a 100%)',
    accent: '#FF2D78',
    icon: (
      <svg viewBox="0 0 400 300" className="w-full h-full absolute inset-0">
        {/* Sky */}
        <defs>
          <radialGradient id="sun1" cx="50%" cy="80%">
            <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#FF2D78" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#sun1)" />
        {/* Sun */}
        <circle cx="200" cy="220" r="45" fill="#FF6B35" opacity="0.6" />
        {/* Buildings */}
        {[
          [30,80,40,220],[80,50,35,250],[125,120,30,180],[165,40,45,260],[220,90,40,210],
          [270,60,35,240],[315,100,40,200],[360,70,30,230]
        ].map(([x,y,w,h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h}
            fill={`rgba(10,5,25,${0.7+i*0.03})`}
            stroke="rgba(255,45,120,0.15)" strokeWidth="0.5" />
        ))}
        {/* Neon window lights */}
        {[...Array(40)].map((_, i) => (
          <rect key={i}
            x={30 + (i % 8) * 46 + Math.random() * 20}
            y={60 + Math.floor(i/8) * 35 + Math.random() * 15}
            width="4" height="5"
            fill={['#FF2D78','#B026FF','#00D4FF','#FF6B35'][i%4]}
            opacity={0.3 + Math.random() * 0.5}
          />
        ))}
        {/* Reflection in water */}
        <rect x="0" y="240" width="400" height="60" fill="rgba(0,212,255,0.04)" />
        <line x1="0" y1="242" x2="400" y2="242" stroke="rgba(0,212,255,0.15)" strokeWidth="0.5" />
      </svg>
    )
  },
  {
    id: 2, label: 'Street Racing', tag: 'Action',
    gradient: 'linear-gradient(135deg, #050510 0%, #150825 100%)',
    accent: '#B026FF',
    icon: (
      <svg viewBox="0 0 200 150" className="w-full h-full absolute inset-0">
        {/* Road */}
        <rect width="200" height="150" fill="#070715" />
        <path d="M0 100 Q100 60 200 80" stroke="rgba(176,38,255,0.3)" strokeWidth="30" fill="none" />
        {/* Car body */}
        <ellipse cx="100" cy="90" rx="45" ry="14" fill="#1a0535" stroke="#B026FF" strokeWidth="1" />
        <ellipse cx="100" cy="82" rx="28" ry="10" fill="#120328" />
        {/* Wheels */}
        <circle cx="68" cy="100" r="9" fill="#050510" stroke="#B026FF" strokeWidth="1.5" />
        <circle cx="132" cy="100" r="9" fill="#050510" stroke="#B026FF" strokeWidth="1.5" />
        {/* Headlights */}
        <ellipse cx="143" cy="88" rx="5" ry="3" fill="#00D4FF" opacity="0.9" />
        {/* Speed lines */}
        {[75,82,89,96,103].map((y,i) => (
          <line key={i} x1="0" y1={y} x2={40-i*5} y2={y}
            stroke="rgba(176,38,255,0.3)" strokeWidth="0.8" />
        ))}
        {/* Neon ground reflection */}
        <ellipse cx="100" cy="108" rx="40" ry="5" fill="rgba(176,38,255,0.08)" />
      </svg>
    )
  },
  {
    id: 3, label: 'Neon Beach', tag: 'Locations',
    gradient: 'linear-gradient(135deg, #050520 0%, #0d1535 100%)',
    accent: '#00D4FF',
    icon: (
      <svg viewBox="0 0 200 150" className="w-full h-full absolute inset-0">
        <rect width="200" height="150" fill="#060818" />
        {/* Ocean */}
        <rect x="0" y="100" width="200" height="50" fill="rgba(0,50,80,0.5)" />
        {/* Waves */}
        {[105,115,125].map((y,i) => (
          <path key={i} d={`M0 ${y} Q50 ${y-6} 100 ${y} Q150 ${y+6} 200 ${y}`}
            stroke="rgba(0,212,255,0.2)" strokeWidth="1" fill="none" />
        ))}
        {/* Palm trees */}
        <line x1="40" y1="100" x2="44" y2="40" stroke="#1a0a00" strokeWidth="3" />
        {[-40,-25,-10,5,20,35].map((a,i) => (
          <line key={i}
            x1="44" y1="40"
            x2={44 + Math.cos(a*Math.PI/180)*35}
            y2={40 + Math.sin(a*Math.PI/180)*20}
            stroke="#0a1a08" strokeWidth="2" />
        ))}
        {/* Sunset gradient */}
        <defs>
          <radialGradient id="sg" cx="70%" cy="60%">
            <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#FF2D78" stopOpacity="0.15" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="150" fill="url(#sg)" />
        {/* Neon sign */}
        <text x="110" y="80" fontSize="8" fill="#FF2D78" opacity="0.8" fontFamily="monospace">VICE CITY</text>
        <text x="110" y="92" fontSize="5" fill="#00D4FF" opacity="0.6" fontFamily="monospace">BEACH CLUB</text>
      </svg>
    )
  },
  {
    id: 4, label: 'Protagonist', tag: 'Characters',
    gradient: 'linear-gradient(135deg, #0d0520 0%, #1a0510 100%)',
    accent: '#FF6B35',
    icon: (
      <svg viewBox="0 0 200 150" className="w-full h-full absolute inset-0">
        <rect width="200" height="150" fill="#0a0318" />
        {/* Figure silhouette */}
        <ellipse cx="100" cy="55" rx="18" ry="22" fill="#0d0225" stroke="rgba(255,107,53,0.3)" strokeWidth="0.5" />
        <rect x="78" y="73" width="44" height="50" rx="5" fill="#0d0225" stroke="rgba(255,107,53,0.3)" strokeWidth="0.5" />
        <rect x="62" y="75" width="16" height="38" rx="4" fill="#0d0225" stroke="rgba(255,107,53,0.2)" strokeWidth="0.5" />
        <rect x="122" y="75" width="16" height="38" rx="4" fill="#0d0225" stroke="rgba(255,107,53,0.2)" strokeWidth="0.5" />
        {/* Neon outline glow */}
        <ellipse cx="100" cy="55" rx="19" ry="23" fill="none" stroke="rgba(255,107,53,0.2)" strokeWidth="1" />
        {/* Background glow */}
        <radialGradient id="pg" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <rect width="200" height="150" fill="url(#pg)" />
        {/* Text */}
        <text x="100" y="140" textAnchor="middle" fontSize="7" fill="rgba(255,107,53,0.5)" fontFamily="monospace">LUCIA — PROTAGONIST</text>
      </svg>
    )
  },
  {
    id: 5, label: 'Police Chase', tag: 'Gameplay',
    gradient: 'linear-gradient(135deg, #050510 0%, #0a1520 100%)',
    accent: '#FF2D78',
    icon: (
      <svg viewBox="0 0 200 150" className="w-full h-full absolute inset-0">
        <rect width="200" height="150" fill="#050510" />
        {/* Road */}
        <rect x="0" y="80" width="200" height="40" fill="#0a0a18" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="15,10" />
        {/* Police lights */}
        <rect x="20" y="65" width="50" height="20" rx="4" fill="#080820" stroke="rgba(0,150,255,0.4)" strokeWidth="1" />
        <circle cx="28" cy="65" r="5" fill="rgba(0,150,255,0.8)" />
        <circle cx="62" cy="65" r="5" fill="rgba(255,50,50,0.8)" />
        {/* Target car */}
        <rect x="110" y="78" width="55" height="18" rx="4" fill="#1a0535" stroke="rgba(255,45,120,0.4)" strokeWidth="1" />
        <rect x="120" y="72" width="35" height="12" rx="3" fill="#120328" />
        {/* Speed effects */}
        {[70,80,90].map((y,i) => (
          <line key={i} x1="0" y1={y} x2="35" y2={y} stroke="rgba(255,45,120,0.2)" strokeWidth="0.7" />
        ))}
        {/* Stars wanted */}
        {[...Array(3)].map((_, i) => (
          <polygon key={i}
            points={`${155+i*14},25 ${157+i*14},31 ${163+i*14},31 ${159+i*14},35 ${161+i*14},41 ${155+i*14},37 ${149+i*14},41 ${151+i*14},35 ${147+i*14},31 ${153+i*14},31`}
            fill="rgba(255,215,0,0.7)"
          />
        ))}
        <text x="10" y="35" fontSize="6" fill="rgba(255,255,255,0.3)" fontFamily="monospace">WANTED ★★★</text>
      </svg>
    )
  },
  {
    id: 6, label: 'Vice City Nights', tag: 'Night Life',
    gradient: 'linear-gradient(135deg, #0a0520 0%, #1a0a30 100%)',
    accent: '#B026FF',
    icon: (
      <svg viewBox="0 0 200 150" className="w-full h-full absolute inset-0">
        <rect width="200" height="150" fill="#06041a" />
        {/* Club neon signs */}
        <rect x="20" y="40" width="70" height="60" rx="3" fill="#0a0825" stroke="rgba(176,38,255,0.3)" strokeWidth="1" />
        <text x="55" y="65" textAnchor="middle" fontSize="9" fill="#FF2D78" fontFamily="monospace" opacity="0.9">VICE</text>
        <text x="55" y="80" textAnchor="middle" fontSize="9" fill="#B026FF" fontFamily="monospace" opacity="0.9">CLUB</text>
        <text x="55" y="92" textAnchor="middle" fontSize="5" fill="#00D4FF" fontFamily="monospace" opacity="0.7">★ OPEN ★</text>
        {/* Second building */}
        <rect x="110" y="25" width="80" height="75" rx="3" fill="#08061e" stroke="rgba(0,212,255,0.2)" strokeWidth="1" />
        {/* Windows */}
        {[...Array(15)].map((_, i) => (
          <rect key={i}
            x={115 + (i%5)*15} y={30 + Math.floor(i/5)*20}
            width="10" height="12"
            fill={['rgba(255,45,120,0.3)','rgba(176,38,255,0.3)','rgba(0,212,255,0.3)'][i%3]}
          />
        ))}
        {/* Ground reflection */}
        <rect x="0" y="100" width="200" height="50" fill="rgba(0,0,0,0.5)" />
        <ellipse cx="55" cy="102" rx="35" ry="4" fill="rgba(176,38,255,0.1)" />
      </svg>
    )
  },
]

function GalleryItem({ item, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.07, duration: 0.6 }}
      className={`relative rounded-xl overflow-hidden cursor-pointer group ${item.span || ''}`}
      style={{ minHeight: 180, background: item.gradient }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* SVG art */}
      {item.icon}

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-5"
        style={{
          background: `linear-gradient(0deg, rgba(5,5,16,0.9) 0%, rgba(5,5,16,0.4) 50%, transparent 100%)`,
          opacity: hovered ? 1 : 0.6,
          transition: 'opacity 0.3s ease',
        }}
      >
        <motion.div
          animate={{ y: hovered ? 0 : 8 }}
          transition={{ duration: 0.3 }}
        >
          <span
            className="font-mono text-xs tracking-widest uppercase px-2 py-0.5 rounded"
            style={{
              background: `${item.accent}22`,
              color: item.accent,
              border: `1px solid ${item.accent}33`,
            }}
          >
            {item.tag}
          </span>
          <p
            className="font-display text-xl tracking-widest mt-2"
            style={{ fontFamily: 'Bebas Neue', color: '#fff' }}
          >
            {item.label}
          </p>
        </motion.div>
      </motion.div>

      {/* Border glow on hover */}
      <div
        className="absolute inset-0 rounded-xl transition-all duration-300 pointer-events-none"
        style={{
          border: `1px solid ${hovered ? item.accent + '40' : 'rgba(255,255,255,0.06)'}`,
          boxShadow: hovered ? `inset 0 0 20px ${item.accent}10` : 'none',
        }}
      />

      {/* Zoom icon */}
      <motion.div
        className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)' }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
        transition={{ duration: 0.2 }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  return (
    <section
      id="gallery"
      className="relative py-28 px-4 md:px-12 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #08051a 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #00D4FF, #B026FF, transparent)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px" style={{ background: '#00D4FF' }} />
            <span className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: '#00D4FF' }}>
              Gallery
            </span>
            <div className="w-8 h-px" style={{ background: '#00D4FF' }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-7xl leading-none"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            <span className="text-white">SCENES FROM </span>
            <span className="gradient-text-blue">VICE CITY</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4" style={{ gridAutoRows: '220px' }}>
          {galleryItems.map((item, i) => (
            <GalleryItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
