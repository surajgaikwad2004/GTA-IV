import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = ['Home', 'About', 'Features', 'Trailer', 'Gallery']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(5,5,16,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,45,120,0.1)' : 'none',
      }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <svg width="32" height="32" viewBox="0 0 32 32">
          <polygon
            points="16,2 20,12 31,12 22,19 25,30 16,23 7,30 10,19 1,12 12,12"
            fill="none"
            stroke="#FF2D78"
            strokeWidth="1.5"
          />
        </svg>
        <span className="font-display text-2xl tracking-widest" style={{ color: '#FF2D78', fontFamily: 'Bebas Neue' }}>
          GTA VI
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            className="font-body text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:text-pink-400 relative group"
            style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Rajdhani' }}
          >
            {link}
            <span
              className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
              style={{ background: 'var(--neon-pink)' }}
            />
          </button>
        ))}
      </div>

      {/* CTA */}
      <div className="hidden md:flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollTo('Trailer')}
          className="px-5 py-2 font-body text-sm tracking-widest uppercase rounded border transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, #FF2D78, #B026FF)',
            border: 'none',
            color: '#fff',
            fontFamily: 'Rajdhani',
            fontWeight: 600,
            letterSpacing: '0.15em',
          }}
        >
          Watch Trailer
        </motion.button>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-0.5 rounded"
            style={{ background: '#FF2D78', width: i === 1 ? 20 : 28 }}
            animate={{ width: menuOpen ? 28 : i === 1 ? 20 : 28 }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute top-full left-0 right-0 py-6 flex flex-col items-center gap-5"
          style={{ background: 'rgba(5,5,16,0.97)', borderBottom: '1px solid rgba(255,45,120,0.2)' }}
        >
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-body text-base tracking-widest uppercase"
              style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'Rajdhani' }}
            >
              {link}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
