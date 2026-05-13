import Logo from './Logo'

const footerLinks = [
  {
    title: 'Services',
    links: [
      { label: 'Couverture', href: '#services' },
      { label: 'Zinguerie', href: '#services' },
      { label: 'Nettoyage & Traitement', href: '#services' },
      { label: 'Lucarnes & Velux', href: '#services' },
      { label: 'Gouttières', href: '#services' },
      { label: 'Isolation combles', href: '#services' },
    ],
  },
  {
    title: 'Navigation',
    links: [
      { label: 'Accueil', href: '#' },
      { label: 'À propos', href: '#about' },
      { label: 'Avis clients', href: '#avis' },
      { label: 'Devis gratuit', href: '#devis' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Logo variant="light" size={44} />
              <div>
                <span className="font-outfit font-bold text-white block leading-tight">Couvreur Andernos</span>
                <span className="text-terracotta-400/60 text-[10px] tracking-widest uppercase">Andernos-les-Bains · 33510</span>
              </div>
            </div>
            <p className="text-brand-200/60 text-sm leading-relaxed max-w-xs mb-6">
              Votre expert en couverture en Gironde. Plus de 25 ans d'expérience pour des toitures durables et élégantes.
            </p>
            <div className="flex flex-col gap-3">
              <a href="tel:+33605642285" className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group">
                <span className="w-8 h-8 bg-white/10 group-hover:bg-brand-600 rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <span className="font-outfit font-semibold text-sm">06 05 64 22 85</span>
              </a>
              <div className="flex items-center gap-3 text-white/50">
                <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                <span className="text-sm">33510 Andernos-les-Bains</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map(col => (
            <div key={col.title}>
              <h4 className="font-outfit font-semibold text-white text-sm mb-5 tracking-wide">{col.title}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-brand-200/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-200/40 text-xs">
            © {new Date().getFullYear()} Couvreur Andernos-les-Bains. Tous droits réservés.
          </p>
          <p className="text-brand-200/30 text-xs">
            Garantie décennale · Artisan qualifié · Gironde (33)
          </p>
        </div>
      </div>
    </footer>
  )
}
