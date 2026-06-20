'use client'

import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'

const LoadingScreen = dynamic(() => import('@/components/ui/LoadingScreen'), { ssr: false })
const Navbar = dynamic(() => import('@/components/layout/Navbar'), { ssr: false })
const Hero = dynamic(() => import('@/components/sections/Hero'), { ssr: false })
const About = dynamic(() => import('@/components/sections/About'), { ssr: false })
const Services = dynamic(() => import('@/components/sections/Services'), { ssr: false })
const Portfolio = dynamic(() => import('@/components/sections/Portfolio'), { ssr: false })
const Process = dynamic(() => import('@/components/sections/Process'), { ssr: false })
const WhyChoose = dynamic(() => import('@/components/sections/WhyChoose'), { ssr: false })
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), { ssr: false })
const Contact = dynamic(() => import('@/components/sections/Contact'), { ssr: false })
const Footer = dynamic(() => import('@/components/layout/Footer'), { ssr: false })
const WhatsAppButton = dynamic(() => import('@/components/ui/WhatsAppButton'), { ssr: false })

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <WhyChoose />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
