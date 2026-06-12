import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS } from '../data/content.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-brand-navy/10 bg-white/80 py-3 shadow-[0_8px_30px_-15px_rgba(11,30,77,0.25)] backdrop-blur-xl'
            : 'py-5'
        }`}
      >
        <nav className="container-x flex items-center justify-between">
          <a href="#home" aria-label="PS Technologies home">
            <Logo light={!scrolled} />
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-brand-navy/80 hover:bg-brand-blue/5 hover:text-brand-blue'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <a href="#contact" className="btn-primary !px-6 !py-3 text-sm">
              Get a Quote <ArrowRight size={16} />
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 place-items-center rounded-xl transition-colors lg:hidden ${
              scrolled ? 'bg-brand-blue/5 text-brand-navy' : 'bg-white/10 text-white'
            }`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer — portaled to <body> so no backdrop-blur ancestor breaks position:fixed */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <div className="lg:hidden">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[100] bg-brand-ink/70 backdrop-blur-sm"
              />

              {/* Drawer sliding in from the left */}
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                className="fixed bottom-0 left-0 top-0 z-[110] flex h-full w-[82%] max-w-xs flex-col bg-white shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-brand-navy/10 px-5 py-4">
                  <Logo />
                  <button
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="grid h-10 w-10 place-items-center rounded-xl bg-brand-blue/5 text-brand-navy"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-1 flex-col gap-1 p-4">
                  {NAV_LINKS.map((l, i) => (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.06 }}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-brand-navy transition-colors hover:bg-brand-blue/5 hover:text-brand-blue"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                      {l.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="border-t border-brand-navy/10 p-4">
                  <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                    Get a Quote <ArrowRight size={16} />
                  </a>
                </div>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
