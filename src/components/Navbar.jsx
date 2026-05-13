import { useState, useEffect } from 'react'
import Logo from './Logo'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'À propos', href: '#about' },
  { label: 'Avis clients', href: '#avis' },
  { label: 'Contact', href: '#devis' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled ? 'bg-white shadow-md border-b border-slate-100 py-3' : 'py-5'
        }`}
        style={
          !scrolled
            ? { background: 'linear-gradient(to bottom, rgba(12,35,71,0.85) 0%, rgba(12,35,71,0.30) 70%, transparent 100%)' }
            : {}
        }
      >
        <div className="max-w-6xl mx-auto px-8 flex items-center justify-between gap-6">

          {/* ── Logo ── */}
          <a href="#" className="flex items-center gap-3 flex-shrink-0">
            <Logo variant={scrolled ? 'dark' : 'light'} size={42} />
            <div className="leading-tight hidden sm:block">
              <span className={`font-outfit font-bold text-[15px] block transition-colors duration-200 ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}>
                Couvreur Andernos
              </span>
              <span className={`text-[10px] font-medium tracking-widest uppercase transition-colors duration-200 ${
                scrolled ? 'text-terracotta-500' : 'text-white/65'
              }`}>
                Andernos-les-Bains · 33510
              </span>
            </div>
          </a>

          {/* ── Nav centré ── */}
          <nav className="hidden lg:flex items-center gap-9 flex-1 justify-center">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`font-sans text-[15px] font-medium transition-colors duration-200 relative group/link ${
                  scrolled ? 'text-slate-600 hover:text-brand-600' : 'text-white hover:text-white/80'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-0.5 left-0 w-0 h-0.5 group-hover/link:w-full transition-all duration-300 rounded-full ${
                  scrolled ? 'bg-brand-500' : 'bg-white'
                }`} />
              </a>
            ))}
          </nav>

          {/* ── CTA droite ── */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            <a
              href="tel:+33605642285"
              className={`font-outfit font-semibold text-sm transition-colors duration-200 ${
                scrolled ? 'text-slate-500 hover:text-brand-600' : 'text-white/75 hover:text-white'
              }`}
            >
              06 05 64 22 85
            </a>
            <a
              href="#devis"
              className={`font-outfit font-semibold text-sm px-6 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 ${
                scrolled
                  ? 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30'
                  : 'bg-white text-brand-800 hover:bg-white/90 hover:shadow-xl hover:shadow-black/20'
              }`}
            >
              Devis gratuit
            </a>
          </div>

          {/* ── Burger mobile ── */}
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden w-10 h-10 flex flex-col gap-1.5 items-center justify-center rounded-xl transition-colors ${
              scrolled ? 'text-slate-800 bg-slate-100' : 'text-white bg-white/10'
            }`}
            aria-label="Menu"
          >
            <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* ── Menu mobile ── */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-white border-t border-slate-100 px-8 py-6 flex flex-col gap-5">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-slate-700 font-sans font-medium text-base hover:text-brand-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2 border-t border-slate-100">
              <a href="tel:+33605642285" className="text-slate-500 text-sm font-outfit font-semibold">
                06 05 64 22 85
              </a>
              <a href="#devis" onClick={() => setOpen(false)} className="btn-primary self-start">
                Devis gratuit
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
