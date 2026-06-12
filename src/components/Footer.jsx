import { ArrowUp } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS, PRODUCTS } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-ink pt-16 pb-8 text-white/70">
      <div className="absolute inset-0 bg-grid-navy bg-[size:42px_42px] opacity-20" />
      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Innovative adhesive coated product solutions — your trusted partner for Bonding,
              Sealing, Shielding & Protection across industries.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-sky">
              ISO-Certified Quality
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigate
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-brand-sky">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {PRODUCTS.slice(0, 6).map((p) => (
                <li key={p.name}>
                  <a href="#products" className="transition-colors hover:text-brand-sky">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} PS Technologies. All rights reserved. • Innovating Tomorrow
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white/70 transition-colors hover:text-brand-sky"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
