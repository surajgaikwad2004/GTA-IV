import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: 'Open World',
    subtitle: '400km² of Vice City',
    description: 'The most expansive open world ever crafted — from downtown skyscrapers to rural swamplands, every inch is alive with detail.',
    color: '#FF2D78',
    accent: 'rgba(255,45,120,0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    title: 'Realistic Graphics',
    subtitle: 'Native 4K · Ray Tracing',
    description: 'Photorealistic rendering with full ray-traced lighting, subsurface scattering, and nanoscale surface detail.',
    color: '#B026FF',
    accent: 'rgba(176,38,255,0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
        <path d="M22 10.5V6l-4-4H6a2 2 0 0 0-2 2v4" />
      </svg>
    ),
    title: 'Dynamic Weather',
    subtitle: 'Real-time Climate Engine',
    description: 'Hurricanes, tropical storms, scorching heat waves — weather shapes gameplay, traffic, NPC behavior and mission outcomes.',
    color: '#00D4FF',
    accent: 'rgba(0,212,255,0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: 'Story Mode',
    subtitle: 'Dual Protagonists',
    description: 'Experience Vice City through two interconnected stories — a cinematic narrative spanning crime, family, and the American dream.',
    color: '#FF6B35',
    accent: 'rgba(255,107,53,0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Online Multiplayer',
    subtitle: 'Up to 32 Players',
    description: 'Join the Vice City underground. Build criminal empires, race through neon streets, or take down rival crews with friends.',
    color: '#00FFD1',
    accent: 'rgba(0,255,209,0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
    title: 'Immersive Audio',
    subtitle: 'Spatial 3D Sound',
    description: 'A hand-curated soundtrack spanning 5 decades of Miami music, with Dolby Atmos 3D spatial audio and reactive ambient sound design.',
    color: '#FFD700',
    accent: 'rgba(255,215,0,0.15)',
  },
]

function FeatureCard({ feature, index }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl p-7 cursor-pointer group overflow-hidden"
      style={{
        background: hovered ? feature.accent : 'rgba(255,255,255,0.025)',
        border: `1px solid ${hovered ? feature.color + '40' : 'rgba(255,255,255,0.06)'}`,
        transition: 'all 0.4s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 60px ${feature.color}20, 0 0 0 1px ${feature.color}20` : 'none',
      }}
    >
      {/* Background glow blob */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, ${feature.color}15, transparent)` }}
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
        style={{
          background: hovered ? feature.accent : 'rgba(255,255,255,0.04)',
          color: feature.color,
          boxShadow: hovered ? `0 0 20px ${feature.color}30` : 'none',
          border: `1px solid ${hovered ? feature.color + '30' : 'rgba(255,255,255,0.05)'}`,
        }}
      >
        {feature.icon}
      </div>

      {/* Content */}
      <h3
        className="font-display text-2xl mb-1 tracking-wider transition-all duration-300"
        style={{
          fontFamily: 'Bebas Neue',
          color: hovered ? feature.color : 'rgba(255,255,255,0.9)',
        }}
      >
        {feature.title}
      </h3>
      <p
        className="font-mono text-xs tracking-widest uppercase mb-3"
        style={{ color: hovered ? feature.color + 'aa' : 'rgba(255,255,255,0.25)' }}
      >
        {feature.subtitle}
      </p>
      <p
        className="font-body text-sm leading-relaxed"
        style={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.75 }}
      >
        {feature.description}
      </p>

      {/* Bottom arrow */}
      <motion.div
        className="mt-5 flex items-center gap-2 text-xs font-mono tracking-wider uppercase"
        style={{ color: hovered ? feature.color : 'transparent', opacity: hovered ? 1 : 0 }}
        animate={{ x: hovered ? 0 : -8 }}
        transition={{ duration: 0.3 }}
      >
        Learn More
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </motion.div>

      {/* Corner decoration */}
      <div
        className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, transparent 50%, ${feature.color}08 100%)`,
        }}
      />
    </motion.div>
  )
}

export default function Features() {
  const titleRef = useRef()
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section
      id="features"
      className="relative py-28 px-4 md:px-12 overflow-hidden"
      style={{ background: '#050510' }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,45,120,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,45,120,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-px" style={{ background: '#B026FF' }} />
            <span
              className="font-mono text-xs tracking-[0.3em] uppercase"
              style={{ color: '#B026FF' }}
            >
              Game Features
            </span>
            <div className="w-8 h-px" style={{ background: '#B026FF' }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-display text-5xl md:text-7xl leading-none"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            <span className="text-white">WHAT MAKES </span>
            <span className="gradient-text-pink">VI</span>
            <span className="text-white"> LEGENDARY</span>
          </motion.h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
