'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Ahmed Al-Rashid',
    role: 'Construction Director',
    company: 'Al-Rashid Group',
    text: 'ASINOX delivered exceptional quality on our 50-story tower project. Their attention to detail and commitment to deadlines was remarkable.',
    rating: 5,
  },
  {
    name: 'Maria Santos',
    role: 'Project Manager',
    company: 'BuildTech International',
    text: 'Working with ASINOX was a pleasure. Their engineering team provided innovative solutions that saved us 20% on material costs.',
    rating: 5,
  },
  {
    name: 'James Chen',
    role: 'Chief Engineer',
    company: 'Pacific Steel Works',
    text: 'The precision and quality of ASINOX fabrication is unmatched. We have completed 15 projects together with zero defects.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    role: 'Architect',
    company: 'Modern Design Studio',
    text: 'ASINOX brought our architectural vision to life. Their custom metalwork added the perfect industrial elegance to our design.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="testimonials" className="relative py-32 bg-[#050505]">
      <div className="absolute inset-0 brushed-steel opacity-20" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            <span className="text-gradient-steel">Client</span>{' '}
            <span className="text-steel-400">Reviews</span>
          </h2>
        </motion.div>

        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-steel-300 text-lg md:text-xl leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                  {testimonials[current].name[0]}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonials[current].name}</h4>
                  <p className="text-steel-500 text-sm">
                    {testimonials[current].role} at {testimonials[current].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots navigation */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-orange-500' : 'bg-steel-700 hover:bg-steel-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
