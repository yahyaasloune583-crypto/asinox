'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import dynamic from 'next/dynamic'

const AboutScene = dynamic(() => import('@/components/3d/AboutScene'), { ssr: false })

const stats = [
  { value: 25, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 200, suffix: '+', label: 'Satisfied Clients' },
  { value: 50, suffix: '+', label: 'Expert Team Members' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = value
    const duration = 2000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-gradient-molten" style={{ fontFamily: 'Orbitron, sans-serif' }}>
      {count}{suffix}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <AboutScene />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">About ASINOX</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="text-gradient-steel">Forging the Future</span>
              <br />
              <span className="text-steel-400">of Metal Excellence</span>
            </h2>
            <div className="space-y-4 text-steel-400 leading-relaxed">
              <p>
                With over 25 years of experience in the steel and stainless steel industry, ASINOX has established itself as a leader in premium metal fabrication. Our state-of-the-art facilities and expert team deliver precision-crafted solutions for the most demanding projects.
              </p>
              <p>
                From industrial-scale structural steel to intricate architectural metalwork, we combine traditional craftsmanship with cutting-edge technology to exceed our clients' expectations.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-orange-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-steel-300 text-sm">ISO 9001 Certified</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-orange-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-steel-300 text-sm">Premium Materials</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-orange-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-steel-300 text-sm">Global Delivery</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass rounded-xl p-6 text-center hover-glow transition-all duration-500"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-steel-500 text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
