import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Torus, Icosahedron } from '@react-three/drei'
import { motion, useInView } from 'framer-motion'
import * as THREE from 'three'

/* ── Neon Car (low-poly geometric representation) ── */
function NeonCar({ scrollY }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.4 + (scrollY * 0.002)
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.12
  })

  const neonMat = (color) => (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.7}
      roughness={0.1}
      metalness={0.9}
    />
  )

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.1}>
      {/* Car body - main chassis */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.4, 0.38, 1.1]} />
        <meshStandardMaterial color="#0d0225" emissive="#B026FF" emissiveIntensity={0.12} roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Cabin */}
      <mesh position={[0, 0.38, 0.05]}>
        <boxGeometry args={[1.3, 0.32, 0.85]} />
        <meshStandardMaterial color="#08051a" emissive="#00D4FF" emissiveIntensity={0.08} roughness={0.1} metalness={0.9} transparent opacity={0.85} />
      </mesh>

      {/* Hood slope front */}
      <mesh position={[0.85, 0.17, 0]}>
        <boxGeometry args={[0.6, 0.1, 1.0]} />
        <meshStandardMaterial color="#0d0225" emissive="#B026FF" emissiveIntensity={0.1} roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Trunk slope back */}
      <mesh position={[-0.82, 0.17, 0]}>
        <boxGeometry args={[0.5, 0.1, 1.0]} />
        <meshStandardMaterial color="#0d0225" emissive="#B026FF" emissiveIntensity={0.1} roughness={0.2} metalness={0.85} />
      </mesh>

      {/* Wheels */}
      {[
        [0.82, -0.22, 0.58],
        [-0.82, -0.22, 0.58],
        [0.82, -0.22, -0.58],
        [-0.82, -0.22, -0.58],
      ].map((pos, i) => (
        <group key={i} position={pos} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 0.16, 20]} />
            <meshStandardMaterial color="#050510" roughness={0.8} metalness={0.2} />
          </mesh>
          {/* Rim */}
          <mesh>
            <torusGeometry args={[0.18, 0.02, 8, 20]} />
            {neonMat('#FF2D78')}
          </mesh>
          {/* Spokes */}
          {[0, 1, 2, 3].map(s => (
            <mesh key={s} rotation={[0, 0, s * Math.PI / 2]}>
              <boxGeometry args={[0.3, 0.015, 0.015]} />
              {neonMat('#FF2D78')}
            </mesh>
          ))}
        </group>
      ))}

      {/* Headlights */}
      <mesh position={[1.22, 0.04, 0.35]}>
        <boxGeometry args={[0.06, 0.09, 0.22]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={2} />
      </mesh>
      <mesh position={[1.22, 0.04, -0.35]}>
        <boxGeometry args={[0.06, 0.09, 0.22]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={2} />
      </mesh>

      {/* Taillights */}
      <mesh position={[-1.22, 0.04, 0.35]}>
        <boxGeometry args={[0.06, 0.09, 0.2]} />
        <meshStandardMaterial color="#FF2D78" emissive="#FF2D78" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-1.22, 0.04, -0.35]}>
        <boxGeometry args={[0.06, 0.09, 0.2]} />
        <meshStandardMaterial color="#FF2D78" emissive="#FF2D78" emissiveIntensity={2} />
      </mesh>

      {/* Neon underglow strip */}
      <mesh position={[0, -0.21, 0]}>
        <boxGeometry args={[2.3, 0.02, 1.05]} />
        <meshStandardMaterial color="#FF2D78" emissive="#FF2D78" emissiveIntensity={1.5} transparent opacity={0.6} />
      </mesh>

      {/* Ground reflection glow */}
      <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.5, 2]} />
        <meshBasicMaterial color="#FF2D78" transparent opacity={0.04} />
      </mesh>
    </group>
  )
}

/* ── Orbiting neon rings ── */
function OrbitRings() {
  const r1 = useRef(), r2 = useRef(), r3 = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (r1.current) r1.current.rotation.z = t * 0.5
    if (r2.current) r2.current.rotation.x = t * 0.35
    if (r3.current) {
      r3.current.rotation.y = t * 0.45
      r3.current.rotation.z = t * 0.2
    }
  })
  return (
    <group>
      <mesh ref={r1}>
        <torusGeometry args={[2.2, 0.015, 6, 80]} />
        <meshStandardMaterial color="#B026FF" emissive="#B026FF" emissiveIntensity={0.8} transparent opacity={0.5} />
      </mesh>
      <mesh ref={r2}>
        <torusGeometry args={[2.7, 0.012, 6, 80]} />
        <meshStandardMaterial color="#FF2D78" emissive="#FF2D78" emissiveIntensity={0.6} transparent opacity={0.35} />
      </mesh>
      <mesh ref={r3}>
        <torusGeometry args={[3.1, 0.008, 6, 80]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={0.5} transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

/* ── Floating data crystals ── */
function DataCrystal({ position, color, delay }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay
    if (ref.current) {
      ref.current.rotation.x = t * 0.5
      ref.current.rotation.y = t * 0.7
      ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.18, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        roughness={0}
        metalness={1}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

/* ── Grid floor ── */
function GridFloor() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.z = (clock.getElapsedTime() * 0.6) % 1.5
    }
  })
  return (
    <gridHelper
      ref={ref}
      args={[20, 20, '#FF2D78', '#1a0535']}
      position={[0, -0.8, -5]}
      material-transparent
      material-opacity={0.25}
    />
  )
}

/* ── Scroll camera rig ── */
function ScrollCamera({ scrollY }) {
  useFrame(({ camera }) => {
    const targetY = scrollY * 0.003
    camera.position.y += (targetY - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ── 3D Canvas scene ── */
function CarCanvas({ scrollY }) {
  return (
    <Canvas camera={{ position: [0, 1.2, 5.5], fov: 55 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.1} />
      <pointLight position={[3, 3, 3]} color="#FF2D78" intensity={20} distance={12} />
      <pointLight position={[-3, 2, 2]} color="#B026FF" intensity={15} distance={12} />
      <pointLight position={[0, -1, 2]} color="#FF2D78" intensity={8} distance={6} />
      <pointLight position={[0, 3, -2]} color="#00D4FF" intensity={10} distance={10} />

      <NeonCar scrollY={scrollY} />
      <OrbitRings />
      <GridFloor />

      {[
        { position: [-3.5, 0.5, -1], color: '#FF2D78', delay: 0 },
        { position: [3.5, -0.3, -1.5], color: '#B026FF', delay: 1 },
        { position: [-2.8, -0.8, 0.5], color: '#00D4FF', delay: 2 },
        { position: [2.5, 1.2, 0], color: '#FF6B35', delay: 3 },
        { position: [0.5, 1.8, -2], color: '#00FFD1', delay: 1.5 },
      ].map((props, i) => <DataCrystal key={i} {...props} />)}

      <ScrollCamera scrollY={scrollY} />
    </Canvas>
  )
}

/* ── Main exported section ── */
export default function SceneSection() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const specs = [
    { label: 'Engine', value: 'RAGE IX' },
    { label: 'Resolution', value: '4K / 60FPS' },
    { label: 'Ray Tracing', value: 'Full RT' },
    { label: 'Draw Distance', value: '20km+' },
  ]

  return (
    <section
      ref={ref}
      className="relative py-0 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050510 0%, #0a0220 50%, #050510 100%)' }}
    >
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #FF2D78, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid md:grid-cols-2 gap-0 items-center min-h-[700px]">

          {/* Left: 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="relative h-[500px] md:h-[700px]"
          >
            <CarCanvas scrollY={scrollY} />

            {/* Vignette edges */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 40%, #050510 100%)' }} />

            {/* HUD overlay */}
            <div className="absolute top-6 left-6 pointer-events-none">
              <div className="font-mono text-[9px] tracking-widest" style={{ color: 'rgba(255,45,120,0.5)' }}>
                ◈ RENDERING ENGINE ACTIVE
              </div>
              <motion.div
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="font-mono text-[8px] tracking-widest mt-1"
                style={{ color: 'rgba(0,212,255,0.4)' }}
              >
                ▶ LIVE PREVIEW
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="py-16 md:pl-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: '#FF6B35' }} />
              <span className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: '#FF6B35' }}>
                3D Scene Preview
              </span>
            </div>

            <h2 className="font-display text-5xl md:text-6xl leading-none mb-6" style={{ fontFamily: 'Bebas Neue' }}>
              <span className="block text-white">NEXT-GEN</span>
              <span className="block gradient-text-pink">PERFORMANCE</span>
              <span className="block text-white">ENGINE</span>
            </h2>

            <p className="font-body text-sm leading-relaxed mb-8"
              style={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.85 }}>
              Built on Rockstar Advanced Game Engine IX — every reflection, shadow, and particle is physically simulated in real-time. The most detailed open-world engine ever created for consumer hardware.
            </p>

            {/* Spec grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {specs.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="p-4 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="font-mono text-[9px] tracking-widest uppercase mb-1"
                    style={{ color: 'rgba(255,255,255,0.3)' }}>
                    {label}
                  </div>
                  <div className="font-display text-2xl tracking-wider"
                    style={{ fontFamily: 'Bebas Neue', color: '#FF2D78' }}>
                    {value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Scroll hint */}
            <p className="font-mono text-xs tracking-widest"
              style={{ color: 'rgba(255,255,255,0.2)' }}>
              ↕ Scroll to rotate the scene
            </p>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #B026FF, transparent)' }} />
    </section>
  )
}
