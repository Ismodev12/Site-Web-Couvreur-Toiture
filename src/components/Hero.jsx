export default function Hero() {
  return (
    <section className="relative min-h-screen flex overflow-hidden">

      {/* ─── LEFT PANEL ──────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col justify-between w-full lg:w-[54%] bg-brand-950 px-8 md:px-14 pt-36 pb-12">

        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Bottom glow */}
        <div className="absolute bottom-0 left-0 w-96 h-64 bg-brand-600/20 blur-3xl rounded-full pointer-events-none" />

        {/* Top content */}
        <div className="relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-white/[0.07] border border-white/10 rounded-full pl-2 pr-5 py-1.5 mb-10">
            <span className="w-6 h-6 bg-terracotta-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9.5L12 3l9 6.5V21H3V9.5z"/>
              </svg>
            </span>
            <span className="font-outfit text-xs font-semibold tracking-[0.15em] uppercase text-white/70">
              Expert Couvreur · Gironde 33510
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-outfit font-extrabold text-white leading-[1.05] mb-7">
            <span className="block text-5xl md:text-6xl xl:text-[4.5rem]">Votre toiture</span>
            <span className="block text-5xl md:text-6xl xl:text-[4.5rem]">entre les mains</span>
            <span
              className="block text-5xl md:text-6xl xl:text-[4.5rem] mt-1"
              style={{
                background: 'linear-gradient(135deg, #7ec0fb 0%, #3a9ef5 50%, #93c5fd 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              d'artisans.
            </span>
          </h1>

          {/* Separator */}
          <div className="flex items-center gap-4 mb-7">
            <div className="h-px w-10 bg-terracotta-500" />
            <p className="text-white/50 text-sm font-sans leading-relaxed max-w-sm">
              Couverture, zinguerie, isolation et rénovation. Plus de 25 ans d'expertise locale à Andernos-les-Bains.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-14">
            <a
              href="#devis"
              className="group inline-flex items-center gap-2.5 bg-white text-brand-800 font-outfit font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-brand-50 transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              Devis gratuit
              <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
            <a
              href="tel:+33605642285"
              className="inline-flex items-center gap-2.5 border border-white/20 text-white font-outfit font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-white/[0.08] hover:border-white/40 transition-all duration-300"
            >
              <svg className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              06 05 64 22 85
            </a>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="relative z-10 border-t border-white/10 pt-8 grid grid-cols-3 gap-4">
          {[
            { value: '25+', label: 'ans d\'expérience' },
            { value: '500+', label: 'chantiers réalisés' },
            { value: '10 ans', label: 'garantie décennale' },
          ].map(stat => (
            <div key={stat.label}>
              <p className="font-outfit font-bold text-white text-2xl md:text-3xl leading-none">{stat.value}</p>
              <p className="text-white/40 text-xs mt-1.5 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── RIGHT PANEL ─────────────────────────────────────────── */}
      <div className="hidden lg:block absolute right-0 top-0 h-full w-[50%]">
        {/* Diagonal clip on left edge */}
        <div
          className="absolute inset-0 z-10"
          style={{ clipPath: 'polygon(6% 0, 100% 0, 100% 100%, 0% 100%)' }}
        >
          {/* Image locale — couvreur en Gironde */}
          <img
            src="/banner-couverture-banner-732x510-c-default.webp"
            alt="Couvreur professionnel posant des tuiles en Gironde"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle left-to-right darkening for blend */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/60 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent" />
        </div>

        {/* Floating trust card — bottom left of image */}
        <div className="absolute bottom-12 left-14 z-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-5 py-4 flex items-center gap-4 shadow-2xl">
          <div className="flex -space-x-2">
            {[
              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
              'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Client satisfait"
                className="w-9 h-9 rounded-full object-cover border-2 border-white/30"
              />
            ))}
          </div>
          <div>
            <div className="flex gap-0.5 mb-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p className="text-white text-xs font-outfit font-semibold leading-tight">+500 clients satisfaits</p>
          </div>
        </div>


      </div>

      {/* Mobile — full-bg image fallback */}
      <div className="absolute inset-0 -z-10 lg:hidden">
        <img
          src="/banner-couverture-banner-732x510-c-default.webp"
          alt="Couvreur professionnel sur toiture"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-brand-950/85" />
      </div>
    </section>
  )
}
