import { motion } from 'framer-motion'

const contactLinks = [
  { icon: '📧', label: 'contact@visora.ma', href: 'mailto:contact@visora.ma' },
  { icon: '📍', label: 'Maroc', href: '#' },
  { icon: '💼', label: 'LinkedIn', href: 'https://linkedin.com' },
]

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative bg-[#0A0F1E] py-32 px-6 overflow-hidden flex items-center justify-center min-h-[70vh]"
    >
      {/* Centered glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[500px] bg-[#3495CA]/12 rounded-full blur-[140px]" />
      </div>

      {/* Secondary cyan glow offset */}
      <div className="absolute bottom-0 right-[10%] w-[300px] h-[300px] bg-[#58D7E2]/6 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle grid */}
      <div className="absolute inset-0 grid-overlay opacity-30" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Label */}
        <motion.span
          className="inline-flex items-center gap-2 text-[#3495CA] text-sm font-semibold tracking-wider uppercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="w-8 h-[1px] bg-[#3495CA]" />
          Commençons
          <span className="w-8 h-[1px] bg-[#3495CA]" />
        </motion.span>

        {/* Headline */}
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
        >
          Prêt à transformer vos{' '}
          <span className="text-gradient">données en décisions</span> ?
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          On commence toujours par un audit gratuit de vos processus actuels.
          <br />
          <span className="text-white/45">Aucun engagement. Juste une conversation honnête.</span>
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a
            href="mailto:contact@visora.ma"
            className="inline-flex items-center gap-3 bg-[#3495CA] hover:bg-[#37A3CE] text-white rounded-full px-10 py-4 text-base font-bold transition-all duration-300 shadow-xl shadow-[#3495CA]/25 hover:shadow-[#3495CA]/40 hover:-translate-y-1 will-change-transform"
          >
            <span className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />
            Démarrer mon audit gratuit
          </a>
        </motion.div>

        {/* Contact pills */}
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-[#3495CA]/40 hover:bg-[#3495CA]/8 rounded-full px-5 py-2.5 text-sm text-white/55 hover:text-white/80 transition-all duration-300"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </motion.div>

        {/* Bottom trust line */}
        <motion.p
          className="mt-12 text-white/20 text-xs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Standards internationaux. Ancrage local. © {new Date().getFullYear()} Visora — Maroc
        </motion.p>
      </div>
    </section>
  )
}
