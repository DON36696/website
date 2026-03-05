import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useHoverNav } from '../hooks/useHoverNav'

interface NavLinkProps {
  href: string
  id: string
  label: string
}

function NavLink({ href, id, label }: NavLinkProps) {
  const hoverNav = useHoverNav(id)

  return (
    <a
      href={href}
      className="relative text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium group"
      {...hoverNav}
    >
      {label}
      <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#3495CA] group-hover:w-full transition-all duration-300 rounded-full" />
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-md bg-[#0A0F1E]/80 border-b border-white/10'
          : 'bg-transparent'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#accueil" className="flex items-center">
          {!logoError ? (
            <img
              src="/LOGO-VISORA.png"
              alt="Visora"
              className="h-8 w-auto"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="text-white font-extrabold text-xl tracking-tight">
              Vis<span className="text-[#3495CA]">ora</span>
            </span>
          )}
        </a>

        {/* Nav Links — desktop */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="#accueil" id="accueil" label="Accueil" />
          <NavLink href="#services" id="services" label="Services" />
          <NavLink href="#pourquoi-visora" id="pourquoi-visora" label="Pourquoi Visora" />
          <NavLink href="#contact" id="contact" label="Contact" />
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center border border-[#3495CA] text-[#3495CA] hover:bg-[#3495CA] hover:text-white rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300"
        >
          Demander un diagnostic
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="block w-5 h-0.5 bg-white/60" />
          <span className="block w-5 h-0.5 bg-white/60" />
          <span className="block w-4 h-0.5 bg-white/60" />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`${mobileOpen ? 'flex' : 'hidden'} md:hidden flex-col bg-[#0A0F1E]/95 backdrop-blur-md border-t border-white/10 px-6 py-4 gap-4`}
      >
        {[
          { href: '#accueil', id: 'accueil', label: 'Accueil' },
          { href: '#services', id: 'services', label: 'Services' },
          { href: '#pourquoi-visora', id: 'pourquoi-visora', label: 'Pourquoi Visora' },
          { href: '#contact', id: 'contact', label: 'Contact' },
        ].map((link) => (
          <a
            key={link.id}
            href={link.href}
            className="text-white/70 hover:text-white text-sm font-medium transition-colors py-1"
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="border border-[#3495CA] text-[#3495CA] text-center rounded-full px-5 py-2 text-sm font-semibold mt-2"
          onClick={() => setMobileOpen(false)}
        >
          Demander un diagnostic
        </a>
      </div>
    </motion.nav>
  )
}
