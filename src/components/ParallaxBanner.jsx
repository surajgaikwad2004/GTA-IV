import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const newsItems = [
  { tag: 'EXCLUSIVE', headline: 'GTA VI features the largest open world Rockstar has ever built', source: 'IGN' },
  { tag: 'PREVIEW', headline: 'Vice City returns — 30 things we know about Grand Theft Auto VI', source: 'GameSpot' },
  { tag: 'INTERVIEW', headline: 'Rockstar on next-gen AI traffic, weather & NPC systems', source: 'Eurogamer' },
  { tag: 'REVEAL', headline: 'Dual protagonists confirmed — Lucia and Jason take centre stage', source: 'Kotaku' },
  { tag: 'ANALYSIS', headline: 'Breaking down every second of the GTA VI trailer', source: 'Digital Foundry' },
]

function MarqueeTrack({ items, reverse }) {
  return (
    <div className="relative overflow-hidden py-2">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: reverse ? ['0%', '50%'] : ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{ width: 'max-content' }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-4 flex-shrink-0">
            <span
              className="font-mono text-[9px] tracking-widest px-2 py-0.5 rounded"
              style={{ background: 'rgba(255,45,120,0.15)', color: '#FF2D78', border: '1px solid rgba(255,45,120,0.2)' }}
            >
              {item.tag}
            </span>
            <span className="font-body text-sm font-medium" style={{ color: 'rgba(255,255,255,0.55)' }}>
              {item.headline}
            </span>
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
              — {item.source}
            </span>
            <span style={{ color: 'rgba(255,45,120,0.3)' }}>✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function ParallaxBanner() {
  const [scrollY, setScrollY] = useState(0)
  const ref = useRef()
  const inView = useInView(ref, { once: false })

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: '#050510' }}>
      {/* Parallax statement banner */}
      <div
        className="relative py-20 px-4 text-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0a0225 0%, #1a0535 50%, #0a0225 100%)',
          borderTop: '1px solid rgba(176,38,255,0.15)',
          borderBottom: '1px solid rgba(176,38,255,0.15)',
        }}
      >
        {/* Parallax background text */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        >
          <span
            className="font-display text-[18vw] leading-none opacity-[0.03] whitespace-nowrap"
            style={{ fontFamily: 'Bebas Neue', color: '#fff' }}
          >
            VICE CITY
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight"
            style={{ fontFamily: 'Bebas Neue', lineHeight: 1.05 }}
          >
            <span className="text-white">THE SUN SETS ON THE </span>
            <span
              className="gradient-text-pink"
              style={{ display: 'inline-block' }}
            >
              OLD RULES.
            </span>
            <br />
            <span style={{ color: 'rgba(255,255,255,0.35)' }}>
              A NEW ERA BEGINS.
            </span>
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-8 mx-auto h-px max-w-xs"
            style={{ background: 'linear-gradient(90deg, transparent, #FF2D78, #B026FF, transparent)' }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            Grand Theft Auto VI · Rockstar Games · 2025
          </motion.p>
        </div>
      </div>

      {/* News ticker */}
      <div
        className="py-2"
        style={{
          background: 'rgba(255,45,120,0.04)',
          borderBottom: '1px solid rgba(255,45,120,0.08)',
        }}
      >
        <MarqueeTrack items={newsItems} reverse={false} />
        <MarqueeTrack items={[...newsItems].reverse()} reverse={true} />
      </div>
    </section>
  )
}
