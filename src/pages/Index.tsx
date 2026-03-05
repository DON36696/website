import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsTicker from '../components/StatsTicker'
import Problem from '../components/Problem'
import Solution from '../components/Solution'
import Services from '../components/Services'
import CTA from '../components/CTA'
import ScrollProgress from '../components/ScrollProgress'
import CustomCursor from '../components/CustomCursor'

export default function Index() {
  return (
    <>
      {/* Global UI overlays */}
      <ScrollProgress />
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Sections in order */}
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Stats Ticker */}
        <StatsTicker />

        {/* 3. Problem — GSAP storytelling scroll */}
        <Problem />

        {/* 4. Solution — 5 step cards */}
        <Solution />

        {/* 5. Services — 3 service cards + before/after */}
        <Services />

        {/* 6. CTA — Contact */}
        <CTA />
      </main>
    </>
  )
}
