import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Before / After Visuals (moved from Services.tsx) ─────────────────────────

function BeforeVisual() {
  return (
    <div className="w-full bg-[#111827] rounded-2xl border border-white/8 p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-3 rounded-full bg-red-500/60" />
        <div className="w-3 h-3 rounded-full bg-amber-500/60" />
        <div className="w-3 h-3 rounded-full bg-green-500/60" />
        <span className="ml-2 text-white/25 text-xs font-mono">budget_final_v8.xlsx</span>
      </div>
      <div className="space-y-2 font-mono text-xs">
        {[
          { label: 'A1', val: '=SUM(B1:Z1)', color: 'text-green-400/60' },
          { label: 'B2', val: '#REF! — Erreur de référence', color: 'text-red-400/70' },
          { label: 'C3', val: '=VLOOKUP(A3,$F:$G,2,0)', color: 'text-blue-400/60' },
          { label: 'D4', val: '#N/A', color: 'text-red-400/70' },
          { label: 'E5', val: '=IF(C5>0,"OK","REVOIR")', color: 'text-yellow-400/60' },
          { label: '...', val: '572 cellules supplémentaires', color: 'text-white/20' },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-4 p-2 bg-white/[0.03] rounded">
            <span className="text-white/30 w-8">{row.label}</span>
            <span className={row.color}>{row.val}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 p-3 bg-red-500/8 border border-red-500/20 rounded-xl text-center">
        <span className="text-red-400/70 text-xs">3 jours de consolidation · 6 erreurs détectées</span>
      </div>
    </div>
  )
}

function AfterVisual() {
  return (
    <div className="w-full bg-[#111827] rounded-2xl border border-[#3495CA]/20 p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-white font-semibold text-sm">Dashboard Financier</p>
          <p className="text-white/35 text-xs">Actualisé · il y a 2 min</p>
        </div>
        <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 text-xs font-medium">Temps réel</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'CA Réalisé', val: '4.2M', delta: '+12%', color: 'text-green-400' },
          { label: 'Budget', val: '3.8M', delta: '100%', color: 'text-[#3495CA]' },
          { label: 'Écart', val: '+400K', delta: '+10.5%', color: 'text-[#58D7E2]' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white/5 rounded-xl p-3">
            <div className={`font-bold text-lg ${kpi.color}`}>{kpi.val}</div>
            <div className="text-white/30 text-[10px] mt-0.5">{kpi.label}</div>
            <div className="text-green-400/70 text-[10px] mt-1">{kpi.delta}</div>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {['Jan', 'Fév', 'Mar', 'Avr'].map((month, i) => (
          <div key={month} className="flex items-center gap-3">
            <span className="text-white/30 text-xs w-6">{month}</span>
            <div className="flex-1 h-2 bg-white/8 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#3495CA] to-[#58D7E2] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${[65, 72, 88, 95][i]}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 p-3 bg-[#3495CA]/8 border border-[#3495CA]/20 rounded-xl text-center">
        <span className="text-[#58D7E2]/80 text-xs">Consolidé automatiquement · 0 erreurs</span>
      </div>
    </div>
  )
}

// ─── Value cards data ──────────────────────────────────────────────────────────

const values = [
  {
    icon: '🌍',
    title: 'Ancrage local',
    desc: 'Nous connaissons les défis spécifiques du marché marocain.',
  },
  {
    icon: '🎯',
    title: 'Sans biais vendor',
    desc: "On choisit l'outil qui vous convient, pas celui qu'on revend.",
  },
  {
    icon: '🤝',
    title: 'Partenariat durable',
    desc: "On construit votre autonomie, pas votre dépendance.",
  },
]

// ─── Main component ────────────────────────────────────────────────────────────

export default function WhyVisora() {
  const [showAfter, setShowAfter] = useState(false)

  return (
    <section id="pourquoi-visora" className="bg-[#0A0F1E] py-24 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#3495CA]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-flex items-center gap-2 text-[#3495CA] text-sm font-semibold tracking-wider uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-8 h-[1px] bg-[#3495CA]" />
            Notre différence
            <span className="w-8 h-[1px] bg-[#3495CA]" />
          </motion.span>

          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Pourquoi{' '}
            <span className="text-gradient">Visora</span> ?
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Parce que le marché marocain mérite un partenaire qui comprend ses réalités —
            pas un revendeur d'outils, pas une multinationale déconnectée du terrain.
          </motion.p>
        </div>

        {/* Before / After block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#111827] border border-white/8 rounded-2xl p-8 md:p-12 mb-20"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
              Avant Visora <span className="text-white/30">→</span> Après Visora
            </h3>
            <p className="text-white/40 text-sm">Une transformation concrète et mesurable.</p>
          </div>

          {/* Toggle */}
          <div className="flex justify-center mb-8">
            <div className="flex bg-white/5 border border-white/10 rounded-full p-1">
              <button
                onClick={() => setShowAfter(false)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  !showAfter
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                Avant
              </button>
              <button
                onClick={() => setShowAfter(true)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  showAfter
                    ? 'bg-[#3495CA]/20 text-[#58D7E2] border border-[#3495CA]/30'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                Après
              </button>
            </div>
          </div>

          {/* Cross-fade visual */}
          <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              {!showAfter ? (
                <motion.div
                  key="before"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35, ease: 'easeOut' as const }}
                >
                  <BeforeVisual />
                </motion.div>
              ) : (
                <motion.div
                  key="after"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: 'easeOut' as const }}
                >
                  <AfterVisual />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Founder story */}
        <motion.div
          className="max-w-3xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#3495CA]/10 border border-[#3495CA]/20 rounded-full px-4 py-1.5 text-[#58D7E2] text-xs font-semibold tracking-wider uppercase mb-6">
            Notre histoire
          </div>
          <p className="text-white/60 text-lg leading-relaxed">
            Notre fondateur était contrôleur de gestion. Il a vécu les nuits à consolider des
            fichiers, les réunions avec des chiffres périmés, les décisions prises à l'aveugle.
            Visora est né d'une conviction simple : les entreprises marocaines méritent les mêmes
            outils et méthodes que les leaders mondiaux — adaptés à leur contexte.
          </p>
        </motion.div>

        {/* Value cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="bg-[#111827] border border-white/8 rounded-2xl p-8 relative overflow-hidden group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' as const }}
              whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(52,149,202,0.15)' }}
            >
              {/* Top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3495CA] to-[#58D7E2] rounded-t-2xl" />

              <div className="text-4xl mb-5 w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>

              <h3 className="text-white font-extrabold text-xl mb-3 tracking-tight">{value.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{value.desc}</p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-[#3495CA]/0 group-hover:bg-[#3495CA]/3 transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
