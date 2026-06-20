'use client'

import { motion } from 'framer-motion'

const footerLinks = {
  services: [
    'Stainless Steel Fabrication',
    'Black Steel Fabrication',
    'Industrial Welding',
    'Metal Structures',
    'Custom Manufacturing',
    'Gates & Railings',
  ],
  company: [
    'About Us',
    'Our Process',
    'Portfolio',
    'Testimonials',
    'Careers',
    'Contact',
  ],
}

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-steel-800/30">
      <div className="absolute inset-0 brushed-steel opacity-30" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold tracking-[0.2em] mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="text-gradient-steel">ASIN</span>
              <span className="text-gradient-molten">OX</span>
            </h3>
            <p className="text-steel-500 max-w-md mb-6 leading-relaxed">
              Excellence in Steel and Stainless Steel Fabrication. Custom metal solutions for industry, construction, and architecture.
            </p>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'linkedin', 'youtube'].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-10 h-10 rounded glass flex items-center justify-center text-steel-500 hover:text-orange-400 hover:border-orange-500/30 transition-all duration-300"
                >
                  <span className="text-xs uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a href="#services" className="text-steel-500 hover:text-orange-400 text-sm transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-steel-500 hover:text-orange-400 text-sm transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-steel-800/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-steel-600 text-sm">
            &copy; {new Date().getFullYear()} ASINOX. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-steel-600">
            <a href="#privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-orange-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
