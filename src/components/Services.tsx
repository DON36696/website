import { motion } from 'framer-motion'

const services = [
  {
    id: 'formation',
    gradient: 'from-[#3495CA] to-[#58D7E2]',
    icon: '🎓',
    title: 'Formation',
    tagline: 'De vraies compétences. Pas juste une certification.',
    features: [
      'Excel avancé & Power BI',
      'Controlling & EPM',
      'Programmes sur mesure',
      'Certification et suivi',
    ],
  },
  {
    id: 'consulting',
    gradient: 'from-[#37A3CE] to-[#3495CA]',
    icon: '🧭',
    title: 'Consulting',
    tagline: "On travaille sur votre réalité, pas sur des templates.",
    features: [
      'Structuration du reporting',
      'Pilotage de la performance',
      'Amélioration des processus',
      'Alignement données & stratégie',
    ],
  },
  {
    id: 'selection',
    gradient: 'from-[#3495CA] to-[#37A3CE]',
    icon: '🔍',
    title: 'Sélection de solution',
    tagline: "L'outil qui vous convient — sans biais vendor.",
    features: [
      'Analyse de vos besoins & budget',
      'Comparatif indépendant des outils',
      'Power BI · Tableau · Adaptive Planning',
      'Recommandation sans biais vendor',
    ],
  },
  {
    id: 'implementation',
    gradient: 'from-[#58D7E2] to-[#37A3CE]',
    icon: '⚙️',
    title: 'Implémentation',
    tagline: "De l'intégration à l'autonomie de vos équipes.",
    features: [
      'Intégration des sources de données',
      'Dashboards & modèles EPM',
      'Formation des équipes incluse',
      'Support post-déploiement',
    ],
  },
]

const steps = [
  {
    num: '01',
    icon: '🔍',
    title: 'Comprendre le besoin',
    desc: 'Clarifier vos objectifs, défis et priorités de décision.',
  },
  {
    num: '02',
    icon: '🗺️',
    title: 'Cartographier données & processus',
    desc: 'Analyser les flux de reporting existants et identifier les gaps.',
  },
  {
    num: '03',
    icon: '💡',
    title: 'Recommander la bonne approche',
    desc: 'Proposer des solutions pratiques sans biais : formation, outil BI/EPM, ou amélioration de processus.',
  },
  {
    num: '04',
    icon: '⚙️',
    title: 'Implémenter & former',
    desc: "Déployer les solutions et construire l'autonomie de vos équipes.",
  },
  {
    num: '05',
    icon: '🛡️',
    title: 'Supporter & optimiser',
    desc: 'Rester disponible pour affiner dashboards, modèles et processus.',
  },
]

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  return (
    <motion.div
      className="relative bg-[#111827] border border-white/8 rounded-2xl p-8 overflow-hidden group flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' as const }}
      whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(52,149,202,0.15)' }}
    >
      {/* Top gradient border */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.gradient} rounded-t-2xl`}
      />

      {/* Hover glow overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#3495CA]/0 to-[#3495CA]/0 group-hover:from-[#3495CA]/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />

      {/* Icon */}
      <div className="text-4xl mb-6 w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="text-white font-extrabold text-xl mb-2 tracking-tight">{service.title}</h3>

      {/* Tagline */}
      <p className="text-[#3495CA] text-sm font-medium mb-6">{service.tagline}</p>

      {/* Features */}
      <ul className="space-y-3 flex-1">
        {service.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3 text-sm text-white/55">
            <span className="mt-0.5 w-4 h-4 rounded-full bg-[#3495CA]/15 border border-[#3495CA]/30 flex items-center justify-center flex-shrink-0">
              <span className="text-[#58D7E2] text-[10px]">✓</span>
            </span>
            {feat}
          </li>
        ))}
      </ul>

      {/* CTA link */}
      <div className="mt-8">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-[#3495CA] text-sm font-semibold hover:gap-3 transition-all duration-200"
        >
          En savoir plus <span>→</span>
        </a>
      </div>
    </motion.div>
  )
}

function StepCard({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0]
  index: number
  isLast: boolean
}) {
  return (
    <motion.div
      className="relative bg-[#0A0F1E] border border-white/8 rounded-2xl p-6 overflow-hidden group flex-1 min-w-[200px]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' as const }}
      whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(52,149,202,0.18)' }}
    >
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#3495CA] to-[#58D7E2] rounded-t-2xl" />

      {/* Connector arrow (all except last) */}
      {!isLast && (
        <div className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 bg-[#080D1A] border border-[#3495CA]/30 rounded-full items-center justify-center">
          <span className="text-[#3495CA] text-xs">→</span>
        </div>
      )}

      {/* Step number */}
      <div className="text-[#3495CA]/40 text-xs font-bold tracking-widest mb-3">{step.num}</div>

      {/* Icon */}
      <div className="text-3xl mb-4 transition-transform duration-300 group-hover:scale-110">
        {step.icon}
      </div>

      {/* Title */}
      <h3 className="text-white font-bold text-base mb-2 leading-snug">{step.title}</h3>

      {/* Desc */}
      <p className="text-white/45 text-sm leading-relaxed">{step.desc}</p>

      {/* Subtle hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-[#3495CA]/0 group-hover:bg-[#3495CA]/3 transition-colors duration-300 pointer-events-none" />
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="bg-[#080D1A] py-24 px-6 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 grid-overlay opacity-50" />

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
            Nos expertises
            <span className="w-8 h-[1px] bg-[#3495CA]" />
          </motion.span>

          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Ce que nous faisons{' '}
            <span className="text-gradient">concrètement</span>
          </motion.h2>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Separator */}
        <div className="relative mb-20">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
          <div className="relative flex justify-center">
            <div className="bg-[#080D1A] px-8 text-center">
              <motion.h3
                className="text-2xl md:text-3xl font-extrabold text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Notre méthode. Toujours{' '}
                <span className="text-gradient">la même.</span>
              </motion.h3>
              <motion.p
                className="text-white/40 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                On commence par comprendre avant de proposer.
              </motion.p>
            </div>
          </div>
        </div>

        {/* Step cards */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 items-stretch mb-14">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>

        {/* Bottom reassurance */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/35"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {[
            { icon: '✅', text: 'Sans engagement initial' },
            { icon: '📍', text: 'Basé au Maroc' },
            { icon: '🔒', text: 'Confidentialité garantie' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
