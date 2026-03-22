import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function useCountdown(targetDate) {
  const calc = () => {
    const diff = targetDate - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    }
  }
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(t)
  }, [])
  return time
}

function FlipUnit({ value, label, color }) {
  const [prev, setPrev] = useState(value)
  const [flip, setFlip] = useState(false)
  const str = String(value).padStart(2, '0')
  const prevStr = String(prev).padStart(2, '0')

  useEffect(() => {
    if (value !== prev) {
      setFlip(true)
      const t = setTimeout(() => { setFlip(false); setPrev(value) }, 350)
      return () => clearTimeout(t)
    }
  }, [value])

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ perspective: 400 }}>
        {/* Back card (new value) */}
        <div
          className="w-20 h-24 md:w-28 md:h-32 rounded-xl flex items-center justify-center relative overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${color}30`,
            boxShadow: `0 0 30px ${color}15, inset 0 1px 0 rgba(255,255,255,0.05)`,
          }}
        >
          {/* Shimmer line */}
          <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: `${color}20` }} />

          <motion.span
            key={value}
            initial={flip ? { rotateX: -90, opacity: 0 } : false}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="font-display text-5xl md:text-6xl select-none"
            style={{ fontFamily: 'Bebas Neue', color, textShadow: `0 0 20px ${color}80` }}
          >
            {str}
          </motion.span>

          {/* Corner accents */}
          <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l" style={{ borderColor: `${color}40` }} />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r" style={{ borderColor: `${color}40` }} />
          <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l" style={{ borderColor: `${color}40` }} />
          <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r" style={{ borderColor: `${color}40` }} />
        </div>
      </div>
      <span className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
        {label}
      </span>
    </div>
  )
}

export default function Countdown() {
  // Target: September 17, 2025
  const target = new Date('2025-09-17T00:00:00')
  const { days, hours, minutes, seconds } = useCountdown(target)
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const units = [
    { value: days, label: 'Days', color: '#FF2D78' },
    { value: hours, label: 'Hours', color: '#B026FF' },
    { value: minutes, label: 'Minutes', color: '#00D4FF' },
    { value: seconds, label: 'Seconds', color: '#FF6B35' },
  ]

  return (
    <section
      ref={ref}
      className="relative py-24 px-4 md:px-12 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #0c0525 50%, #050510 100%)' }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: ['#FF2D78', '#B026FF', '#00D4FF', '#FF6B35'][i % 4],
            }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: '#FF6B35' }} />
            <span className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: '#FF6B35' }}>
              Release Countdown
            </span>
            <div className="w-8 h-px" style={{ background: '#FF6B35' }} />
          </div>

          <h2
            className="font-display text-5xl md:text-7xl leading-none mb-3"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            <span className="text-white">THE WAIT IS </span>
            <span className="gradient-text-pink">ALMOST OVER</span>
          </h2>
          <p className="font-body text-sm mb-12" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Grand Theft Auto VI drops September 17, 2025
          </p>
        </motion.div>

        {/* Clock */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-start justify-center gap-4 md:gap-8"
        >
          {units.map(({ value, label, color }, i) => (
            <React.Fragment key={label}>
              <FlipUnit value={value} label={label} color={color} />
              {i < units.length - 1 && (
                <div className="flex flex-col gap-4 pt-6 md:pt-8">
                  {[0, 1].map(d => (
                    <motion.div
                      key={d}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: '#FF2D78' }}
                      animate={{ opacity: [1, 0.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity, delay: d * 0.5 }}
                    />
                  ))}
                </div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Pre-order strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,45,120,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-lg font-body font-bold text-sm tracking-[0.2em] uppercase"
            style={{
              background: 'linear-gradient(135deg, #FF2D78, #B026FF)',
              color: '#fff',
              fontFamily: 'Rajdhani',
            }}
          >
            Pre-Order & Save 15%
          </motion.button>
          <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Digital pre-orders include exclusive Vice City starter pack
          </p>
        </motion.div>
      </div>
    </section>
  )
}
