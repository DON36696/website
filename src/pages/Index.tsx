import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsTicker from '../components/StatsTicker'
import Problem from '../components/Problem'
import Services from '../components/Services'
import WhyVisora from '../components/WhyVisora'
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

        {/* 3. Problem — storytelling scroll */}
        <Problem />

        {/* 4. Services — 3 service cards + 5-step approach */}
        <Services />

        {/* 5. Why Visora — Before/After + founder story + value cards */}
        <WhyVisora />

        {/* 6. CTA — Contact */}
        <CTA />
      </main>
    </>
  )
}
