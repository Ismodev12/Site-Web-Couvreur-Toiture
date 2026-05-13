import { useState } from 'react'

const services = [
  'Couverture / Rénovation',
  'Zinguerie',
  'Nettoyage & Traitement',
  'Lucarne / Velux',
  'Gouttières',
  'Isolation des combles',
  'Autre',
]

const contactInfos = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Téléphone',
    value: '06 05 64 22 85',
    href: 'tel:+33605642285',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Zone d\'intervention',
    value: 'Andernos-les-Bains & Gironde',
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Disponibilité',
    value: 'Lun — Sam, 7h – 19h',
    href: null,
  },
]

const guarantees = [
  { text: 'Devis 100% gratuit' },
  { text: 'Réponse sous 24h' },
  { text: 'Sans engagement' },
  { text: 'Garantie décennale' },
]

export default function QuoteForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => { e.preventDefault(); setSent(true) }

  return (
    <section
      id="devis"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900 to-[#0a1628]" />
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block font-outfit text-xs font-semibold tracking-[0.2em] uppercase text-sky-300 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full mb-5">
            Devis gratuit
          </span>
          <h2 className="font-outfit font-bold text-white text-4xl md:text-5xl leading-tight mb-4">
            Parlons de votre projet.
          </h2>
          <p className="text-white/50 text-base max-w-md mx-auto">
            Décrivez votre besoin et nous vous rappelons rapidement avec une estimation personnalisée.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Left panel */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Contact card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7 flex flex-col gap-6">
              <h3 className="font-outfit font-semibold text-white text-lg">Nous contacter</h3>
              {contactInfos.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-600/30 border border-brand-500/20 text-brand-300 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-outfit tracking-wide mb-0.5">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="text-white font-outfit font-semibold text-sm hover:text-sky-300 transition-colors">{item.value}</a>
                      : <p className="text-white font-outfit font-semibold text-sm">{item.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Guarantees card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7">
              <h3 className="font-outfit font-semibold text-white text-sm mb-5">Nos engagements</h3>
              <div className="grid grid-cols-2 gap-3">
                {guarantees.map((g, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-brand-600/40 border border-brand-500/30 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-sky-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="text-white/70 text-xs font-sans">{g.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Call CTA card */}
            <a
              href="tel:+33605642285"
              className="group bg-gradient-to-br from-brand-600 to-brand-700 rounded-3xl p-6 flex items-center gap-4 hover:from-brand-500 hover:to-brand-600 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-600/30"
            >
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-white/70 text-xs font-outfit tracking-wide mb-0.5">Appel direct</p>
                <p className="text-white font-outfit font-bold text-lg leading-none">06 05 64 22 85</p>
              </div>
              <svg className="w-5 h-5 text-white/40 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-14 flex flex-col items-center text-center h-full justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-brand-600/40">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-outfit font-bold text-2xl text-white mb-3">Demande envoyée !</h3>
                <p className="text-white/50 max-w-xs leading-relaxed">
                  Nous vous recontactons sous 24h avec votre estimation personnalisée. Merci de votre confiance.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 text-sky-300 hover:text-white text-sm font-outfit font-medium transition-colors underline underline-offset-4"
                >
                  Envoyer une nouvelle demande
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col gap-5 h-full"
              >
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-white/50 text-[11px] font-outfit font-semibold tracking-[0.15em] uppercase">Nom complet</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jean Dupont"
                      className="input-dark"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-white/50 text-[11px] font-outfit font-semibold tracking-[0.15em] uppercase">Téléphone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="06 XX XX XX XX"
                      className="bg-white/8 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-1 focus:ring-brand-400/60 focus:border-brand-400/60 transition-all"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex flex-col gap-2">
                  <label className="text-white/50 text-[11px] font-outfit font-semibold tracking-[0.15em] uppercase">Adresse email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jean@exemple.fr"
                    className="bg-white/8 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-1 focus:ring-brand-400/60 focus:border-brand-400/60 transition-all"
                  />
                </div>

                {/* Row 3 */}
                <div className="flex flex-col gap-2">
                  <label className="text-white/50 text-[11px] font-outfit font-semibold tracking-[0.15em] uppercase">Type de prestation</label>
                  <div className="relative">
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand-400/60 focus:border-brand-400/60 transition-all appearance-none pr-10"
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="" className="bg-brand-950 text-white/60">Sélectionner un service</option>
                      {services.map(s => (
                        <option key={s} value={s} className="bg-brand-950 text-white">{s}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Row 4 */}
                <div className="flex flex-col gap-2 flex-1">
                  <label className="text-white/50 text-[11px] font-outfit font-semibold tracking-[0.15em] uppercase">Votre message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre projet en quelques mots…"
                    className="bg-white/8 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-1 focus:ring-brand-400/60 focus:border-brand-400/60 transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-outfit font-semibold text-sm py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-600/40 hover:-translate-y-0.5"
                >
                  Envoyer ma demande
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
