'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  speed: number
  delay: number
}

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [particles, setParticles] = useState<Particle[]>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 100 + Math.random() * 20,
      size: 2 + Math.random() * 4,
      speed: 1 + Math.random() * 3,
      delay: Math.random() * 0.5,
    }))
    setParticles(newParticles)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a]"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Sparks background */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                width: p.size,
                height: p.size,
                background: `radial-gradient(circle, #ff8c00, #ff4500)`,
                boxShadow: `0 0 ${p.size * 2}px #ff4500`,
              }}
              initial={{ y: `${p.y}vh`, opacity: 0 }}
              animate={{
                y: '-20vh',
                opacity: [0, 1, 1, 0],
                x: [0, (Math.random() - 0.5) * 100],
              }}
              transition={{
                duration: 2 + p.speed,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>

        {/* Molten glow */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-orange-600/20 to-transparent" />

        {/* Logo */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0, rotateY: 180 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.5, type: 'spring', bounce: 0.4 }}
            className="mb-8"
          >
            <div className="relative">
              <div className="absolute inset-0 blur-3xl bg-orange-500/30 rounded-full" />
              <h1 className="relative text-6xl md:text-8xl font-bold tracking-[0.3em]" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                <span className="text-gradient-steel">ASIN</span>
                <span className="text-gradient-molten">OX</span>
              </h1>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-steel-400 text-sm tracking-[0.5em] uppercase mb-12"
          >
            Steel & Stainless Steel Fabrication
          </motion.p>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 300 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="relative h-[2px] bg-steel-800 rounded-full overflow-hidden"
          >
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600"
              style={{ width: `${progress}%` }}
            />
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              animate={{ x: [-300, 300] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              style={{ width: 60 }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="mt-4 text-steel-600 text-xs tracking-widest"
          >
            {progress}%
          </motion.p>
        </div>

        {/* Corner accents */}
        {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
          <motion.div
            key={corner}
            className={`absolute w-16 h-16 border-steel-700/30 ${
              corner.includes('top') ? 'top-8' : 'bottom-8'
            } ${corner.includes('left') ? 'left-8' : 'right-8'} ${
              corner.includes('top') && corner.includes('left') ? 'border-t border-l' :
              corner.includes('top') && corner.includes('right') ? 'border-t border-r' :
              corner.includes('bottom') && corner.includes('left') ? 'border-b border-l' :
              'border-b border-r'
            }`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
