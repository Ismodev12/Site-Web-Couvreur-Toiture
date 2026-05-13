const services = [
  {
    title: 'Couverture',
    desc: 'Pose, rénovation et faîtage en tuiles, ardoise ou zinc. Finitions impeccables, résultat durable.',
    image: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=700&q=80',
    tag: 'Toiture neuve & rénovation',
  },
  {
    title: 'Zinguerie',
    desc: 'Installation et entretien de gouttières, noues et solins. Matériaux sélectionnés pour la longévité.',
    image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=700&q=80',
    tag: 'Étanchéité & évacuation',
  },
  {
    title: 'Nettoyage & Traitement',
    desc: 'Démoussage, nettoyage haute pression et traitement hydrofuge. Votre toit retrouve son éclat.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80',
    tag: 'Entretien & longévité',
  },
  {
    title: 'Lucarnes & Velux',
    desc: 'Pose de fenêtres de toit et lucarnes pour apporter lumière naturelle et ventilation à vos combles.',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=700&q=80',
    tag: 'Lumière & confort',
  },
  {
    title: 'Gouttières',
    desc: 'Pose, rénovation et entretien de gouttières en PVC, aluminium ou acier galvanisé.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=700&q=80',
    tag: 'Évacuation des eaux',
  },
  {
    title: 'Isolation des combles',
    desc: 'Solutions d\'isolation thermique sur mesure pour réduire vos factures et améliorer votre confort.',
    image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=700&q=80',
    tag: 'Économies d\'énergie',
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-narrow">

        {/* Header */}
        <div className="max-w-xl mb-16">
          <span className="section-tag">Nos prestations</span>
          <h2 className="section-title text-4xl md:text-5xl mt-2 mb-5">
            Un savoir-faire complet<br />
            <span className="text-brand-600">pour votre toiture.</span>
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            De la pose neuve à la rénovation, nous intervenons sur tous types de travaux de couverture en Gironde.
          </p>
        </div>

        {/* Image Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div
              key={i}
              className="group relative rounded-3xl overflow-hidden bg-slate-100 cursor-default shadow-sm hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay always present */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-brand-950/10 to-transparent" />

                {/* Tag pill */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-outfit font-semibold px-3 py-1 rounded-full">
                    {s.tag}
                  </span>
                </div>
              </div>

              {/* Content below image */}
              <div className="bg-white p-6 border-t-0">
                <h3 className="font-outfit font-bold text-slate-900 text-xl mb-2">{s.title}</h3>
                <p className="text-slate-500 text-base leading-relaxed">{s.desc}</p>

                <div className="mt-5 flex items-center gap-2 text-brand-600 font-outfit font-semibold text-sm opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  Demander un devis
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 bg-brand-950 rounded-3xl px-8 md:px-12 py-8">
          <div>
            <p className="font-outfit font-bold text-white text-xl mb-1">Vous avez un projet ?</p>
            <p className="text-white/50 text-base">Obtenez votre devis gratuit en moins de 24h.</p>
          </div>
          <a
            href="#devis"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-brand-700 font-outfit font-bold text-sm px-7 py-3.5 rounded-full hover:bg-brand-50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Demander un devis
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  )
}
