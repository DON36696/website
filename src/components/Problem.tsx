import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    id: 'overwhelmed',
    headline: 'Votre équipe finance travaille dur.',
    sub: 'Mais les outils ne suivent pas.',
    tag: '01 / 03',
  },
  {
    id: 'cascade',
    headline: 'Des fichiers Excel en cascade.',
    sub: 'Versions multiples. Erreurs cachées. Délais interminables.',
    tag: '02 / 03',
  },
  {
    id: 'result',
    headline: 'Le résultat ?',
    sub: 'Des décisions prises trop tard, sur des données périmées.',
    tag: '03 / 03',
  },
]

function OverwhelmedVisual() {
  return (
    <div className="w-full max-w-sm bg-[#111827] rounded-2xl border border-white/10 p-7 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-xl">
          😰
        </div>
        <div>
          <div className="text-white/80 text-sm font-semibold">Équipe finance</div>
          <div className="text-red-400/70 text-xs">Surchargée</div>
        </div>
      </div>
      <div className="space-y-3">
        {[
          { label: 'Reporting mensuel', pct: 85, color: '#ef4444' },
          { label: 'Saisies manuelles', pct: 72, color: '#f97316' },
          { label: 'Consolidation', pct: 90, color: '#ef4444' },
          { label: 'Analyses ad hoc', pct: 55, color: '#eab308' },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs text-white/40 mb-1">
              <span>{item.label}</span>
              <span>{item.pct}%</span>
            </div>
            <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-white/30 text-xs text-center pt-2">
        Charge de travail — Q1 2024
      </p>
    </div>
  )
}

function CascadeVisual() {
  const files = [
    'budget_v1.xlsx',
    'budget_v2_FINAL.xlsx',
    'budget_v3_vraiment_final.xlsx',
    'budget_OK_def.xlsx',
    'budget_OK_def_2.xlsx',
  ]
  return (
    <div className="w-full max-w-sm bg-[#111827] rounded-2xl border border-white/10 p-6 space-y-2.5">
      <p className="text-white/30 text-xs font-mono mb-4">📁 /Finance/Budget_2024/</p>
      {files.map((file, i) => (
        <motion.div
          key={file}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, duration: 0.3 }}
          className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors"
        >
          <span className="text-green-400 text-sm">📊</span>
          <span className="text-white/50 text-xs font-mono flex-1 truncate">{file}</span>
          {i === files.length - 1 && (
            <span className="text-[10px] text-amber-400/70 border border-amber-400/20 rounded px-1.5 py-0.5">
              ?
            </span>
          )}
        </motion.div>
      ))}
      <div className="mt-4 p-3 bg-red-500/5 border border-red-500/20 rounded-xl">
        <p className="text-red-400/70 text-xs text-center">
          Quelle version est la bonne ?
        </p>
      </div>
    </div>
  )
}

function WarningVisual() {
  return (
    <div className="w-full max-w-sm bg-[#111827] rounded-2xl border border-red-500/20 p-8 flex flex-col items-center gap-6 text-center">
      <motion.div
        className="w-24 h-24 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <span className="text-5xl">⚠️</span>
      </motion.div>
      <div>
        <p className="text-red-400 font-semibold mb-2">Décisions retardées</p>
        <p className="text-white/40 text-sm leading-relaxed">
          Les données arrivent trop tard pour faire une différence.
        </p>
      </div>
      <div className="w-full grid grid-cols-3 gap-2 pt-2">
        {[
          { label: 'Vision temps réel', val: '0%' },
          { label: 'Délai rapport', val: '3j' },
          { label: 'Erreurs Excel', val: '90%' },
        ].map((item) => (
          <div key={item.label} className="bg-white/5 rounded-xl p-3">
            <div className="text-red-400 font-bold text-lg">{item.val}</div>
            <div className="text-white/30 text-[10px] mt-0.5 leading-tight">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const visuals = [OverwhelmedVisual, CascadeVisual, WarningVisual]

export default function Problem() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useGSAP(
    () => {
      const stepEls = containerRef.current?.querySelectorAll<HTMLElement>('.story-step')
      if (!stepEls) return

      stepEls.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveStep(i),
          onEnterBack: () => setActiveStep(i),
        })
      })
    },
    { scope: containerRef },
  )

  const Visual = visuals[activeStep]

  return (
    <section
      id="apropos"
      ref={containerRef}
      className="relative bg-[#0A0F1E]"
      style={{ minHeight: '380vh' }}
    >
      {/* Sticky pinned panel — visible for the entire scroll through the section */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden z-10">
        {/* Subtle left glow */}
        <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3495CA]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left — Changing text */}
          <div className="relative">
            {/* Section label */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex gap-1.5">
                {steps.map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-[2px] rounded-full"
                    animate={{
                      width: i <= activeStep ? 32 : 16,
                      backgroundColor: i <= activeStep ? '#3495CA' : 'rgba(255,255,255,0.15)',
                    }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </div>
              <span className="text-[#3495CA] text-xs font-semibold tracking-wider">
                {steps[activeStep].tag}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-[1.15] tracking-tight">
                  {steps[activeStep].headline}
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed mb-8">
                  {steps[activeStep].sub}
                </p>

                {/* Step 1 stats */}
                {activeStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-3"
                  >
                    {[
                      '90% des fichiers Excel contiennent des erreurs',
                      '3 jours pour consolider un budget',
                      'Aucune vision en temps réel',
                    ].map((stat) => (
                      <div key={stat} className="flex items-start gap-3 text-white/55 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3495CA] flex-shrink-0" />
                        {stat}
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* Step 2 — urgency note */}
                {activeStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 text-red-400 text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                    Votre concurrence, elle, a déjà changé.
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right — Changing visual */}
          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`visual-${activeStep}`}
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.03, y: -16 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="w-full flex justify-center"
              >
                <Visual />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Invisible scroll trigger zones positioned absolutely across the section height */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="story-step" style={{ height: '33.334%' }} />
        <div className="story-step" style={{ height: '33.333%' }} />
        <div className="story-step" style={{ height: '33.333%' }} />
      </div>
    </section>
  )
}
