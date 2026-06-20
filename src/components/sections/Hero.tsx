'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false })

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroScene />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a] z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]/40 z-[1]" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-orange-500 text-sm tracking-[0.5em] uppercase mb-6">
            Premium Steel Solutions
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8"
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          <span className="text-gradient-steel">ASINOX</span>
          <br />
          <span className="text-3xl md:text-4xl lg:text-5xl text-steel-300 font-light mt-4 block">
            Excellence in Steel & Stainless Steel
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-steel-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Custom Metal Solutions for Industry, Construction, and Architecture
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold rounded overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,69,0,0.4)]"
          >
            <span className="relative z-10">Request a Quote</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#portfolio"
            className="group px-8 py-4 border border-steel-700 text-steel-300 hover:text-white hover:border-steel-500 font-semibold rounded transition-all duration-300 backdrop-blur-sm"
          >
            View Our Projects
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-steel-600 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-orange-500 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
