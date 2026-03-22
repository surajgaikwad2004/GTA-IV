import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

/* ───── Floating Neon Grid ───── */
function NeonGrid() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.z = (clock.getElapsedTime() * 0.4) % 2
      ref.current.material.opacity = 0.15 + Math.sin(clock.getElapsedTime() * 0.5) * 0.05
    }
  })
  return (
    <gridHelper
      ref={ref}
      args={[80, 40, '#FF2D78', '#B026FF']}
      position={[0, -3, -10]}
      rotation={[0, 0, 0]}
      material-transparent
      material-opacity={0.15}
    />
  )
}

/* ───── Floating Orbs ───── */
function FloatingOrb({ position, color, size, speed }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t) * 0.5
      ref.current.rotation.x = t * 0.3
      ref.current.rotation.y = t * 0.4
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.35}
        speed={2}
        roughness={0}
        transparent
        opacity={0.7}
        emissive={color}
        emissiveIntensity={0.4}
      />
    </mesh>
  )
}

/* ───── Palm Tree Silhouette ───── */
function PalmTree({ position }) {
  const trunkPoints = useMemo(() => {
    const pts = []
    for (let i = 0; i <= 20; i++) {
      const t = i / 20
      pts.push(new THREE.Vector3(Math.sin(t * 2) * 0.08, t * 4 - 2, 0))
    }
    return pts
  }, [])

  const curve = new THREE.CatmullRomCurve3(trunkPoints)

  return (
    <group position={position}>
      {/* Trunk */}
      <mesh>
        <tubeGeometry args={[curve, 20, 0.06, 8, false]} />
        <meshStandardMaterial color="#1a0a00" emissive="#FF6B35" emissiveIntensity={0.05} />
      </mesh>
      {/* Fronds */}
      {[...Array(7)].map((_, i) => {
        const angle = (i / 7) * Math.PI * 2
        const frondCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(angle) * 0.8, 0.3, Math.sin(angle) * 0.8),
          new THREE.Vector3(Math.cos(angle) * 1.8, -0.3, Math.sin(angle) * 1.8),
        ])
        return (
          <mesh key={i} position={[0, 2, 0]}>
            <tubeGeometry args={[frondCurve, 10, 0.025, 4, false]} />
            <meshStandardMaterial color="#0a1a08" emissive="#00D4FF" emissiveIntensity={0.08} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ───── Horizon Sun ───── */
function SunsetSun() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.6 + Math.sin(clock.getElapsedTime() * 0.5) * 0.15
    }
  })
  return (
    <mesh ref={ref} position={[0, -0.5, -30]}>
      <circleGeometry args={[5, 64]} />
      <meshStandardMaterial
        color="#FF6B35"
        emissive="#FF2D78"
        emissiveIntensity={0.7}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

/* ───── Horizon Line ───── */
function HorizonLine() {
  return (
    <mesh position={[0, -1.5, -30]}>
      <planeGeometry args={[200, 1]} />
      <meshStandardMaterial
        color="#FF2D78"
        emissive="#FF6B35"
        emissiveIntensity={1}
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}

/* ───── Particle Field ───── */
function ParticleField() {
  const count = 400
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#FF2D78'),
      new THREE.Color('#B026FF'),
      new THREE.Color('#00D4FF'),
      new THREE.Color('#FF6B35'),
    ]
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10
      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { positions, colors }
  }, [])

  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.02
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.05
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  )
}

/* ───── Camera Rig ───── */
function CameraRig() {
  useFrame(({ camera, mouse }) => {
    camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.03
    camera.position.y += (mouse.y * 0.8 - camera.position.y) * 0.03
    camera.lookAt(0, 0, -5)
  })
  return null
}

/* ───── Main Scene ───── */
export default function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 70 }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, -0.5, -28]} color="#FF6B35" intensity={80} distance={60} />
      <pointLight position={[-5, 2, -5]} color="#FF2D78" intensity={12} distance={20} />
      <pointLight position={[5, 2, -5]} color="#B026FF" intensity={12} distance={20} />
      <pointLight position={[0, 5, 2]} color="#00D4FF" intensity={8} distance={15} />

      {/* Environment */}
      <Stars radius={80} depth={40} count={2500} factor={3} saturation={0.8} fade speed={0.5} />
      <ParticleField />
      <NeonGrid />
      <SunsetSun />
      <HorizonLine />

      {/* Palm Trees */}
      <PalmTree position={[-7, -3.5, -18]} />
      <PalmTree position={[7, -3.5, -18]} />
      <PalmTree position={[-11, -3.5, -25]} />
      <PalmTree position={[11, -3.5, -25]} />

      {/* Floating orbs */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingOrb position={[-4, 1, -8]} color="#FF2D78" size={0.6} speed={0.8} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <FloatingOrb position={[4, 0.5, -8]} color="#B026FF" size={0.5} speed={0.6} />
      </Float>
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.4}>
        <FloatingOrb position={[0, 2, -10]} color="#00D4FF" size={0.3} speed={1.2} />
      </Float>

      {/* Camera interaction */}
      <CameraRig />
    </Canvas>
  )
}
