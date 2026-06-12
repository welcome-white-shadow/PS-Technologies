import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SmartImage from './SmartImage.jsx'
import ProductModal from './ProductModal.jsx'
import { PRODUCTS } from '../data/content.js'

export default function Products() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="products" className="relative overflow-hidden bg-gradient-to-b from-white to-brand-navy/[0.03] py-24 sm:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Our Product Range</span>
          <h2 className="section-title mt-5">
            Comprehensive Adhesive <span className="gradient-text">Coated Solutions</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-brand-navy/60">
            All products available in rolls, sheets or custom formats with liner options —
            engineered to your exact specification.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.07}>
              <motion.button
                type="button"
                onClick={() => setSelected(p)}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative block h-full w-full overflow-hidden rounded-3xl border border-brand-navy/10 bg-white text-left shadow-[0_10px_40px_-25px_rgba(11,30,77,0.4)] transition-colors duration-300 hover:border-brand-blue/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40"
              >
                {/* Image header */}
                <div className="relative h-44 overflow-hidden">
                  <SmartImage
                    src={p.image}
                    alt={p.name}
                    icon={p.icon}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-brand-navy/10 to-transparent" />
                  <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white/90 text-brand-blue shadow-lg backdrop-blur">
                    <p.icon size={20} />
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold leading-snug text-brand-navy">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/60">{p.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue transition-all duration-300 group-hover:gap-2">
                    Learn more <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
