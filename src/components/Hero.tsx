import { useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' as const },
})

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Orb follows cursor at 10% intensity
  const orbX = useTransform(mouseX, (v) => v * 0.1)
  const orbY = useTransform(mouseY, (v) => v * 0.1)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section
      id="accueil"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0A0F1E]"
      style={{
        backgroundImage: `linear-gradient(rgba(52,149,202,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(52,149,202,0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }}
    >
      {/* Static background glow — behind all content */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[#3495CA]/15 rounded-full blur-[140px] pointer-events-none -z-10"
        aria-hidden
      />

      {/* Reactive glow orb — follows mouse at 10% */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        aria-hidden
        animate={{ opacity: [0.15, 0.22, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-full h-full bg-[#3495CA]/25 rounded-full blur-[140px]" />
      </motion.div>

      {/* Secondary accent orb — offset right */}
      <div
        className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] bg-[#58D7E2]/8 rounded-full blur-[120px] pointer-events-none"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
        {/* Badge pill */}
        <motion.div {...fadeUp(0)} className="mb-6">
          <div className="inline-flex items-center gap-2 border border-[#3495CA]/40 bg-[#3495CA]/10 text-[#58D7E2] text-sm px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#58D7E2] animate-pulse" />
            Partenaire BI &amp; EPM de référence au Maroc{' '}
            <span className="text-xs bg-[#3495CA]/20 text-[#58D7E2] px-1.5 py-0.5 rounded font-bold">🇲🇦</span>
          </div>
        </motion.div>

        {/* H1 */}
        <div className="mb-6 space-y-1">
          <motion.h1
            className="text-5xl sm:text-6xl md:text-[72px] font-extrabold text-white leading-[1.1] tracking-tight"
            {...fadeUp(0.15)}
          >
            Vos données méritent
          </motion.h1>
          <motion.h1
            className="text-5xl sm:text-6xl md:text-[72px] font-extrabold leading-[1.1] tracking-tight text-gradient"
            {...fadeUp(0.3)}
          >
            mieux qu'un tableur.
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          {...fadeUp(0.45)}
        >
          Visora accompagne les entreprises marocaines — PME et grandes structures — vers des
          décisions plus rapides,<br className="hidden sm:block" /> plus fiables, et plus stratégiques.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          {...fadeUp(0.6)}
        >
          <a
            href="#contact"
            className="bg-[#3495CA] hover:bg-[#37A3CE] text-white rounded-full px-8 py-3.5 font-semibold text-base transition-all duration-300 shadow-lg shadow-[#3495CA]/25 hover:shadow-[#3495CA]/40 hover:-translate-y-0.5 will-change-transform"
          >
            Démarrer avec un audit gratuit
          </a>
          <a
            href="#services"
            className="border border-white/25 hover:border-[#3495CA]/60 text-white/75 hover:text-white rounded-full px-8 py-3.5 font-medium text-base transition-all duration-300 hover:-translate-y-0.5 will-change-transform"
          >
            Découvrir nos services ↓
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-white/30"
          {...fadeUp(0.75)}
        >
          <span>+50 clients accompagnés</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span>Maroc & Afrique francophone</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span>Standards internationaux</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="text-white/25 text-xs tracking-widest uppercase">Défiler</span>
        <motion.div
          className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originY: 0 }}
        />
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A0F1E] to-transparent pointer-events-none" />
    </section>
  )
}
