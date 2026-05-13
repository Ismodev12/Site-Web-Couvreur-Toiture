const stats = [
  { value: '25+', label: "Années d'expérience" },
  { value: '500+', label: 'Chantiers réalisés' },
  { value: '10 ans', label: 'Garantie décennale' },
]

const engagements = [
  'Devis gratuit sous 24h',
  'Artisans qualifiés & assurés',
  'Matériaux haut de gamme',
  'Respect des délais garanti',
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-slate-50 overflow-hidden">
      <div className="container-narrow">

        {/* ── Header centré ── */}
        <div className="text-center mb-14">
          <span className="section-tag">Notre expertise</span>
          <h2 className="section-title text-4xl md:text-5xl mt-2 mb-5">
            Pourquoi nous faire confiance ?
          </h2>
          <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
            Depuis 25 ans, nous posons des toitures en Gironde avec la même exigence. Notre réputation, ce sont nos chantiers.
          </p>
        </div>

        {/* ── Bento Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-auto gap-5">

          {/* Block 1 — Grand bloc sombre (texte + CTA) */}
          <div className="md:col-span-7 bg-brand-950 rounded-3xl p-8 md:p-10 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-600/20 blur-3xl rounded-full pointer-events-none" />

            <div className="relative z-10">
              <p className="text-white/40 text-xs font-outfit tracking-widest uppercase mb-4">Notre histoire</p>
              <p className="text-white text-lg md:text-xl leading-relaxed font-sans font-light max-w-lg">
                "La toiture n'est pas seulement une technique — c'est un engagement. Chaque tuile posée, chaque joint scellé porte notre signature."
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-4 mt-8">
              {engagements.map(e => (
                <div key={e} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-brand-600/50 border border-brand-500/40 flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-sky-300" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="text-white/70 text-sm font-sans">{e}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Block 2 — Image artisan */}
          <div className="md:col-span-5 relative rounded-3xl overflow-hidden min-h-[320px]">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85"
              alt="Artisan couvreur sur une toiture"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-outfit font-bold text-white text-lg leading-tight">Couvreur Andernos</p>
              <p className="text-white/60 text-sm mt-0.5">Andernos-les-Bains, Gironde</p>
            </div>
          </div>

          {/* Block 3 — Stats (3 cases) */}
          {stats.map((s, i) => (
            <div
              key={i}
              className="md:col-span-4 bg-white border border-slate-100 rounded-3xl px-7 py-8 flex flex-col justify-center hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5 transition-all duration-300 group"
            >
              <p className="font-outfit font-extrabold text-brand-600 text-4xl md:text-5xl leading-none group-hover:scale-105 transition-transform duration-300 origin-left">
                {s.value}
              </p>
              <p className="text-slate-500 text-base mt-3">{s.label}</p>
            </div>
          ))}

        </div>

        {/* ── CTA final ── */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <a href="#devis" className="btn-primary">
            Obtenir un devis gratuit
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a href="tel:+33605642285" className="font-outfit font-semibold text-slate-600 hover:text-brand-600 transition-colors text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            06 05 64 22 85
          </a>
        </div>

      </div>
    </section>
  )
}
