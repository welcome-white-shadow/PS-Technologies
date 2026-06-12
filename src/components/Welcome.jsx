import Reveal from './Reveal.jsx'
import { COMMITMENTS } from '../data/content.js'

export default function Welcome() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">Welcome Message</span>
            <h2 className="section-title mt-5">
              Welcome to <span className="gradient-text">PS Technologies</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-navy/70">
              We specialize in high-performance adhesive coated products tailored to the unique
              demands of every industrial sector. With expertise in{' '}
              <span className="font-semibold text-brand-navy">
                Pressure-Sensitive Adhesives (PSA), custom die-cutting, EMI/RFI shielding
              </span>{' '}
              and specialized tape applications, we deliver reliable, innovative solutions that
              enhance efficiency, durability and performance.
            </p>
            <p className="mt-5 text-base leading-relaxed text-brand-navy/60">
              Whether you need high-bond tapes, complex die-cut gaskets, or conductive shielding
              solutions, PS Technologies is your one-stop partner.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {COMMITMENTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="group h-full rounded-3xl border border-brand-navy/10 bg-gradient-to-b from-white to-brand-navy/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-card">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-blue/10 p-3 text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <c.icon size={24} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-brand-navy">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/60">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
