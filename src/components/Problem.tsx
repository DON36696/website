import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Visuals ──────────────────────────────────────────────────────────────────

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
                whileInView={{ width: `${item.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-white/30 text-xs text-center pt-2">Charge de travail — Q1 2024</p>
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
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.3 }}
          className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5"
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
        <p className="text-red-400/70 text-xs text-center">Quelle version est la bonne ?</p>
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

// ─── Step data ────────────────────────────────────────────────────────────────

const steps = [
  {
    tag: '01 / 03',
    headline: 'Vos équipes prennent des décisions.',
    sub: 'Mais sur quelles données ?',
    extra: null,
    Visual: OverwhelmedVisual,
  },
  {
    tag: '02 / 03',
    headline: 'Des fichiers Excel en cascade.',
    sub: 'Des versions multiples. Des heures perdues à consolider.',
    extra: [
      '90% des fichiers Excel contiennent des erreurs',
      '3 jours pour un budget consolidé',
      '0 vision temps réel',
    ],
    Visual: CascadeVisual,
  },
  {
    tag: '03 / 03',
    headline: 'Le résultat ?',
    sub: 'Des décisions trop tardives, sur des données périmées.',
    extra: null,
    urgency: 'Votre compétitivité en paie le prix.',
    Visual: WarningVisual,
  },
]

// ─── Main component ───────────────────────────────────────────────────────────

export default function Problem() {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const stepEls = document.querySelectorAll('.story-step')
    const observers: IntersectionObserver[] = []

    stepEls.forEach((step, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveStep(i)
        },
        { threshold: 0.5 },
      )
      observer.observe(step)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <section id="apropos" className="bg-[#0A0F1E]">
      {steps.map((step, i) => {
        const { Visual } = step
        const isActive = activeStep === i

        return (
          <div
            key={step.tag}
            className="story-step min-h-screen flex items-center relative"
          >
            {/* Subtle left glow per step */}
            <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#3495CA]/4 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center py-24">
              {/* Left — Text */}
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                {/* Progress indicator */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex gap-1.5">
                    {steps.map((_, j) => (
                      <motion.div
                        key={j}
                        className="h-[2px] rounded-full"
                        animate={{
                          width: j <= i ? 32 : 16,
                          backgroundColor:
                            j <= i ? '#3495CA' : 'rgba(255,255,255,0.15)',
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>
                  <span className="text-[#3495CA] text-xs font-semibold tracking-wider">
                    {step.tag}
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-[1.15] tracking-tight">
                  {step.headline}
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed mb-8">{step.sub}</p>

                {/* Bullet stats for step 2 */}
                {step.extra && (
                  <div className="space-y-3">
                    {step.extra.map((stat) => (
                      <div key={stat} className="flex items-start gap-3 text-white/55 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3495CA] flex-shrink-0" />
                        {stat}
                      </div>
                    ))}
                  </div>
                )}

                {/* Urgency badge for step 3 */}
                {'urgency' in step && step.urgency && (
                  <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 text-red-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                    {step.urgency}
                  </div>
                )}
              </motion.div>

              {/* Right — Visual */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
                className="flex items-center justify-center"
              >
                <Visual />
              </motion.div>
            </div>

            {/* Bottom divider — except last */}
            {i < steps.length - 1 && (
              <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            )}
          </div>
        )
      })}
    </section>
  )
}
