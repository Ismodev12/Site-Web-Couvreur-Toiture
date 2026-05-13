const testimonials = [
  {
    name: 'Sophie Martin',
    location: 'Andernos-les-Bains',
    rating: 5,
    text: 'Travail impeccable, chantier propre et résultat qui dépasse nos attentes. Je les recommande sans la moindre hésitation.',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    name: 'Laurent Bouchard',
    location: 'Biganos',
    rating: 5,
    text: 'Devis rapide, intervention dans les délais, prix honnête. La toiture est parfaite. Sérieux du début à la fin.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    name: 'Marie-Claire Dubois',
    location: 'Lanton',
    rating: 5,
    text: 'Résultat bluffant après le nettoyage — on croirait une toiture neuve ! Personnel très courtois et professionnel.',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  },
]

export default function Testimonials() {
  return (
    <section id="avis" className="section-padding bg-slate-50">
      <div className="container-narrow">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag">Avis clients</span>
          <h2 className="section-title text-4xl md:text-5xl mt-2 mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-slate-500 text-base max-w-md mx-auto">
            Des centaines de propriétaires satisfaits dans toute la Gironde.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl p-8 flex flex-col items-center text-center gap-6 border border-slate-100 shadow-sm cursor-default
                         transition-all duration-500 ease-out
                         hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-600/10 hover:border-brand-100"
            >
              {/* Photo avec anneau animé */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-brand-500/20 scale-100 group-hover:scale-110 transition-transform duration-500" />
                <img
                  src={t.photo}
                  alt={t.name}
                  className="relative w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-md"
                />
              </div>

              {/* Stars */}
              <div className="flex gap-1 justify-center">
                {[...Array(t.rating)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: `${j * 40}ms` }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 text-base leading-relaxed">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="mt-auto pt-5 border-t border-slate-100 w-full">
                <p className="font-outfit font-bold text-slate-900 text-base">{t.name}</p>
                <p className="text-slate-400 text-sm mt-1">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
