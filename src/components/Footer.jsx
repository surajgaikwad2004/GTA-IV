import React from 'react'
import { motion } from 'framer-motion'

const socialLinks = [
  {
    name: 'Twitter/X',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: '#',
    color: '#00D4FF',
  },
  {
    name: 'Instagram',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
    href: '#',
    color: '#FF2D78',
  },
  {
    name: 'YouTube',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    href: 'https://www.youtube.com/watch?v=QdBZExpgErs',
    color: '#FF6B35',
  },
  {
    name: 'Facebook',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    href: '#',
    color: '#B026FF',
  },
]

const footerLinks = [
  { group: 'Game', links: ['Overview', 'Story', 'Characters', 'World', 'Features'] },
  { group: 'Media', links: ['Trailer', 'Screenshots', 'Artwork', 'Wallpapers', 'Press Kit'] },
  { group: 'Rockstar', links: ['About Us', 'Careers', 'Social Club', 'Newswire', 'Support'] },
]

export default function Footer() {
  return (
    <footer
      className="relative pt-20 pb-8 px-4 md:px-12 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #020208 100%)' }}
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #FF2D78, #B026FF, #00D4FF, transparent)' }}
      />

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-60 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255,45,120,0.05), transparent)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top area */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <svg width="36" height="36" viewBox="0 0 36 36">
                <polygon
                  points="18,2 23,14 36,14 26,22 30,35 18,27 6,35 10,22 0,14 13,14"
                  fill="none" stroke="#FF2D78" strokeWidth="1.5"
                />
              </svg>
              <div>
                <div
                  className="font-display text-2xl tracking-wider leading-none"
                  style={{ fontFamily: 'Bebas Neue', color: '#FF2D78' }}
                >
                  GTA VI
                </div>
                <div
                  className="font-mono text-[9px] tracking-[0.2em] uppercase"
                  style={{ color: 'rgba(255,255,255,0.3)' }}
                >
                  Rockstar Games
                </div>
              </div>
            </div>

            <p
              className="font-body text-sm leading-relaxed mb-6"
              style={{ color: 'rgba(255,255,255,0.3)', lineHeight: 1.8 }}
            >
              The most anticipated open world experience ever created. Return to Vice City — reimagined.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map(({ name, icon, href, color }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = color
                    e.currentTarget.style.borderColor = color + '40'
                    e.currentTarget.style.background = color + '15'
                    e.currentTarget.style.boxShadow = `0 0 15px ${color}30`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                  title={name}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map(({ group, links }) => (
            <div key={group}>
              <h4
                className="font-mono text-xs tracking-[0.25em] uppercase mb-5"
                style={{ color: 'rgba(255,45,120,0.7)' }}
              >
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm transition-all duration-300 hover:text-white flex items-center gap-2 group"
                      style={{ color: 'rgba(255,255,255,0.35)' }}
                    >
                      <span
                        className="w-0 h-px group-hover:w-3 transition-all duration-300"
                        style={{ background: '#FF2D78' }}
                      />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Pre-order CTA */}
        <div
          className="relative rounded-2xl p-8 mb-12 overflow-hidden"
          style={{
            background: 'rgba(255,45,120,0.04)',
            border: '1px solid rgba(255,45,120,0.1)',
          }}
        >
          <div
            className="absolute inset-0 rounded-2xl opacity-30"
            style={{
              background: 'linear-gradient(135deg, rgba(255,45,120,0.08) 0%, rgba(176,38,255,0.04) 50%, transparent 100%)',
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3
                className="font-display text-3xl md:text-4xl tracking-wider glow-pink"
                style={{ fontFamily: 'Bebas Neue', color: '#FF2D78' }}
              >
                PRE-ORDER NOW
              </h3>
              <p
                className="font-body text-sm mt-1"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                Secure your copy of Grand Theft Auto VI — available 2025
              </p>
            </div>
            <div className="flex gap-3 flex-wrap justify-center">
              {['PlayStation 5', 'Xbox Series X', 'PC'].map((platform) => (
                <motion.button
                  key={platform}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-lg font-body font-bold text-sm tracking-wider uppercase"
                  style={{
                    background: 'linear-gradient(135deg, #FF2D78, #B026FF)',
                    color: '#fff',
                    fontFamily: 'Rajdhani',
                  }}
                >
                  {platform}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p
            className="font-mono text-xs"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            © 2025 Rockstar Games, Inc. All Rights Reserved. Grand Theft Auto and related marks are trademarks of Take-Two Interactive.
          </p>
          <div className="flex items-center gap-1">
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
              Crafted with
            </span>
            <span style={{ color: '#FF2D78' }}>♥</span>
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
              using React + Three.js
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
