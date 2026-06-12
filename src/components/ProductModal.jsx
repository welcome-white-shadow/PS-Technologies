import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Check, ArrowRight } from 'lucide-react'
import SmartImage from './SmartImage.jsx'

export default function ProductModal({ product, onClose }) {
  // Close on Escape + lock body scroll while open.
  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] grid place-items-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-brand-ink/70 backdrop-blur-sm" />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 grid max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl sm:grid-cols-[0.9fr_1.1fr]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand-navy shadow-lg backdrop-blur transition-colors hover:bg-white hover:text-brand-blue"
            >
              <X size={18} />
            </button>

            {/* Image side */}
            <div className="relative min-h-[200px] sm:min-h-full">
              <SmartImage
                src={product.image}
                alt={product.name}
                icon={product.icon}
                className="absolute inset-0 h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-brand-ink/30" />
              <div className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-xl bg-white/90 text-brand-blue shadow-lg backdrop-blur">
                <product.icon size={22} />
              </div>
            </div>

            {/* Content side */}
            <div className="max-h-[90vh] overflow-y-auto p-7 sm:p-8">
              <span className="eyebrow">Product</span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-brand-navy">
                {product.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-navy/65">{product.long}</p>

              <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
                Key Features
              </div>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-brand-navy/80">
                    <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-brand-blue/10 text-brand-blue">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
                Available Formats
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.formats.map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-full border border-brand-navy/12 bg-brand-navy/[0.03] px-3 py-1.5 text-xs font-medium text-brand-navy/75"
                  >
                    {fmt}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="btn-primary mt-7 w-full"
              >
                Request a Quote <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
