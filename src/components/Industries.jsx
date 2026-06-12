import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, Sparkles } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SmartImage from './SmartImage.jsx'
import { INDUSTRIES } from '../data/content.js'

export default function Industries() {
  const [active, setActive] = useState(0)
  const ind = INDUSTRIES[active]

  return (
    <section id="industries" className="relative overflow-hidden bg-brand-ink py-24 sm:py-28">
      <div className="absolute inset-0 bg-grid-navy bg-[size:42px_42px] opacity-25" />
      <div className="blob right-0 top-10 h-96 w-96 bg-brand-blue/25" />
      <div className="blob left-0 bottom-0 h-80 w-80 bg-brand-sky/15" />

      <div className="container-x relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow !border-white/20 !bg-white/5 !text-brand-sky">
            <Sparkles size={14} /> Industry Solutions
          </span>
          <h2 className="section-title mt-5 !text-white">
            Engineered for every{' '}
            <span className="bg-gradient-to-r from-brand-sky to-brand-bright bg-clip-text text-transparent">
              demanding sector
            </span>
          </h2>
        </Reveal>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {INDUSTRIES.map((it, i) => (
            <button
              key={it.id}
              onClick={() => setActive(i)}
              className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                i === active
                  ? 'border-transparent bg-gradient-to-r from-brand-bright to-brand-blue text-white shadow-glow'
                  : 'border-white/15 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white'
              }`}
            >
              <it.icon size={18} />
              {it.name}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="glass-card grid gap-0 overflow-hidden !border-white/10 !bg-white/[0.05] lg:grid-cols-[0.85fr_1.15fr]"
            >
              {/* Image side */}
              <div className="relative min-h-[260px] lg:min-h-full">
                <SmartImage
                  src={ind.image}
                  alt={ind.name}
                  icon={ind.icon}
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-brand-ink/20 lg:to-brand-ink/80" />
                <div className="absolute bottom-0 left-0 p-8">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-bright to-brand-navy text-white shadow-glow">
                    <ind.icon size={26} />
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-extrabold text-white">{ind.name}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">{ind.tagline}</p>
                </div>
              </div>

              {/* Content side */}
              <div className="p-8 sm:p-10">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-sky">
                  Applications
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ind.applications.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/75"
                    >
                      {a}
                    </span>
                  ))}
                </div>

                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-sky">
                      Key Products
                    </div>
                    <ul className="mt-4 space-y-3">
                      {ind.products.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-white/80">
                          <ChevronRight size={16} className="mt-0.5 flex-none text-brand-bright" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-sky">
                      Benefits
                    </div>
                    <ul className="mt-4 space-y-3">
                      {ind.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-white/80">
                          <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-brand-bright/20 text-brand-sky">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
