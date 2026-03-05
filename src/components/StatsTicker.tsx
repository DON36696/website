const stats = [
  { icon: '🏢', text: '+50 clients accompagnés' },
  { icon: '⏱️', text: '250h+ perdues/an sur budgets manuels' },
  { icon: '📉', text: '70% des projets BI échouent sans accompagnement' },
  { icon: '📊', text: '46% du temps finance est automatisable (PwC)' },
  { icon: '🎯', text: 'Standards internationaux. Ancrage local.' },
  { icon: '✅', text: 'Audit → Conseil → Implémentation → Formation → Support' },
]

function TickerItem({ icon, text }: { icon: string; text: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 px-8 text-sm text-white/50 font-medium whitespace-nowrap">
      <span className="text-base">{icon}</span>
      <span>{text}</span>
      <span className="ml-6 text-[#3495CA]/50 text-xs">◆</span>
    </span>
  )
}

export default function StatsTicker() {
  return (
    <section className="bg-white/[0.04] border-y border-white/[0.08] py-3.5 overflow-hidden">
      <div className="flex animate-ticker">
        {/* Duplicate for seamless loop */}
        {[...stats, ...stats].map((stat, i) => (
          <TickerItem key={i} icon={stat.icon} text={stat.text} />
        ))}
      </div>
    </section>
  )
}
