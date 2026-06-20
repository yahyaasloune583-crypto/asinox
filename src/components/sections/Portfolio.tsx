'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'Industrial Plant Structure',
    category: 'Structural Steel',
    description: 'Complete structural steel framework for a 50,000 sq ft industrial facility.',
    gradient: 'from-orange-600/20 to-steel-900/20',
  },
  {
    id: 2,
    title: 'Architectural Facade',
    category: 'Stainless Steel',
    description: 'Custom stainless steel facade system for a luxury commercial building.',
    gradient: 'from-steel-700/20 to-orange-600/10',
  },
  {
    id: 3,
    title: 'Bridge Railings',
    category: 'Gates & Railings',
    description: 'Precision-crafted stainless steel railings for pedestrian bridge.',
    gradient: 'from-orange-500/15 to-steel-800/20',
  },
  {
    id: 4,
    title: 'Processing Equipment',
    category: 'Industrial Equipment',
    description: 'Custom stainless steel processing tanks and piping systems.',
    gradient: 'from-steel-800/20 to-orange-500/10',
  },
  {
    id: 5,
    title: 'Architectural Staircase',
    category: 'Custom Manufacturing',
    description: 'Sculptural metal staircase with glass and LED integration.',
    gradient: 'from-orange-600/15 to-steel-900/15',
  },
  {
    id: 6,
    title: 'Security Gates',
    category: 'Gates & Railings',
    description: 'Automated security gate system with integrated access control.',
    gradient: 'from-steel-700/15 to-orange-500/15',
  },
]

const categories = ['All', 'Structural Steel', 'Stainless Steel', 'Gates & Railings', 'Industrial Equipment', 'Custom Manufacturing']

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="portfolio" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            <span className="text-gradient-steel">Featured</span>{' '}
            <span className="text-steel-400">Projects</span>
          </h2>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white'
                  : 'glass text-steel-400 hover:text-white hover:border-orange-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative overflow-hidden rounded-xl cursor-pointer"
              >
                {/* Placeholder gradient background */}
                <div className={`aspect-[4/3] bg-gradient-to-br ${project.gradient} relative`}>
                  <div className="absolute inset-0 bg-[#0a0a0a]/60" />
                  <div className="absolute inset-0 brushed-steel opacity-30" />
                  
                  {/* Decorative steel elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 border border-steel-700/30 rounded-full group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute w-20 h-20 border border-orange-500/20 rounded-full group-hover:scale-125 transition-transform duration-700" />
                  </div>
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-orange-500 text-xs tracking-wider uppercase">{project.category}</span>
                  <h3 className="text-white text-xl font-semibold mt-1">{project.title}</h3>
                  <p className="text-steel-400 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>

                {/* Hover border effect */}
                <div className={`absolute inset-0 border-2 rounded-xl transition-all duration-500 ${
                  hoveredId === project.id ? 'border-orange-500/50' : 'border-transparent'
                }`} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 border border-steel-700 text-steel-300 hover:text-white hover:border-orange-500/50 rounded transition-all duration-300"
          >
            View All Projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
