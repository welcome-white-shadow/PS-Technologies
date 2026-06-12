import { Check, BadgeCheck, Factory } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SmartImage from './SmartImage.jsx'
import { PORTFOLIO, STRENGTHS, IMAGES } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          {/* Left: image + floating cards */}
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand-blue/15 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-navy/10 shadow-card">
                <SmartImage
                  src={IMAGES.about}
                  alt="PS Technologies manufacturing facility"
                  icon={Factory}
                  className="aspect-[4/5] w-full"
                  imgClassName="hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent" />
              </div>

              {/* Floating ISO badge */}
              <div className="absolute -right-3 top-6 flex items-center gap-2 rounded-2xl border border-brand-blue/15 bg-white/90 px-4 py-3 shadow-card backdrop-blur sm:-right-6">
                <BadgeCheck className="text-brand-blue" size={26} />
                <div>
                  <div className="font-display text-sm font-bold text-brand-navy">ISO-Certified</div>
                  <div className="text-[11px] text-brand-navy/55">Quality Processes</div>
                </div>
              </div>

              {/* Floating facilities card */}
              <div className="absolute -bottom-5 left-4 max-w-[230px] rounded-2xl border border-white/15 bg-brand-ink/85 px-4 py-3 shadow-glow backdrop-blur-xl sm:left-8">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-sky">
                  In-house Capabilities
                </div>
                <div className="mt-1 text-sm font-medium text-white">
                  Slitting • Die-Cutting • Laminating • Converting
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: copy + portfolio + strengths */}
          <div>
            <Reveal>
              <span className="eyebrow">Company Overview</span>
              <h2 className="section-title mt-5">
                About <span className="gradient-text">PS Technologies</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-brand-navy/70">
                Established as a leading provider of adhesive coated products, PS Technologies caters
                to diverse industrial segments with a comprehensive portfolio — serving clients
                across India and globally with consistent, certified quality.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {PORTFOLIO.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-brand-blue/10 text-brand-blue">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="text-[15px] font-medium text-brand-navy/80">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="mt-9 space-y-4">
              {STRENGTHS.map((s, i) => (
                <Reveal key={s.title} delay={0.15 + i * 0.1}>
                  <div className="group flex gap-5 rounded-2xl border border-brand-navy/10 bg-gradient-to-r from-white to-brand-navy/[0.02] p-5 transition-all duration-300 hover:border-brand-blue/30 hover:shadow-card">
                    <div className="font-display text-3xl font-extrabold text-brand-blue/30 transition-colors group-hover:text-brand-blue">
                      0{i + 1}
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-brand-navy">{s.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-brand-navy/60">{s.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
