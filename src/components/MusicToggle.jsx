import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(t)
  }, [])

  const bars = [1, 0.6, 0.9, 0.4, 0.8, 0.5, 0.95]

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="fixed right-6 bottom-6 z-50"
    >
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setPlaying(!playing)}
        className="flex items-center gap-3 px-4 py-3 rounded-xl glass"
        style={{
          border: `1px solid ${playing ? 'rgba(255,45,120,0.3)' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: playing ? '0 0 20px rgba(255,45,120,0.2)' : 'none',
          transition: 'all 0.3s ease',
        }}
        title={playing ? 'Mute background' : 'Play background music'}
      >
        {/* Equalizer bars */}
        <div className="flex items-end gap-0.5 h-4">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              style={{
                height: `${h * 100}%`,
                width: 4,
                borderRadius: 2,
                background: playing ? '#FF2D78' : 'rgba(255,255,255,0.3)',
                originY: 1,
              }}
              animate={playing ? { scaleY: [h, h * 0.4, h * 1.1, h * 0.6, h] } : { scaleY: 0.2 }}
              transition={playing ? {
                duration: 0.8 + i * 0.1,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.08,
              } : { duration: 0.3 }}
              initial={{ scaleY: h }}
            />
          ))}
        </div>

        <span
          className="font-mono text-xs tracking-wider"
          style={{ color: playing ? '#FF2D78' : 'rgba(255,255,255,0.3)' }}
        >
          {playing ? 'AUDIO ON' : 'AUDIO OFF'}
        </span>
      </motion.button>
    </motion.div>
  )
}
