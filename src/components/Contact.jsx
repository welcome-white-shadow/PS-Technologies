import { useState } from 'react'
import { Mail, Phone, MapPin, Send, ArrowRight, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal.jsx'

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'info@pstechnologies.com', href: 'mailto:info@pstechnologies.com' },
  { icon: Phone, label: 'Phone', value: '+91 00000 00000', href: 'tel:+910000000000' },
  { icon: MapPin, label: 'Location', value: 'Serving India & Globally', href: null },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-navy p-2">
          <div className="absolute inset-0 bg-grid-navy bg-[size:42px_42px] opacity-30" />
          <div className="blob right-0 top-0 h-72 w-72 bg-brand-bright/30" />
          <div className="relative grid gap-10 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-2">
            {/* Left: pitch + info */}
            <div>
              <span className="eyebrow !border-white/20 !bg-white/5 !text-brand-sky">Get In Touch</span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Let's build your next{' '}
                <span className="bg-gradient-to-r from-brand-sky to-brand-bright bg-clip-text text-transparent">
                  bonding solution
                </span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
                From high-bond tapes to complex die-cut gaskets and conductive shielding — tell us
                your requirement and our engineers will craft a custom solution.
              </p>

              <div className="mt-9 space-y-4">
                {CONTACT_INFO.map((c) => {
                  const inner = (
                    <div className="flex items-center gap-4">
                      <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-white/[0.06] text-brand-sky">
                        <c.icon size={20} />
                      </span>
                      <div>
                        <div className="text-xs uppercase tracking-wider text-white/45">{c.label}</div>
                        <div className="text-[15px] font-semibold text-white">{c.value}</div>
                      </div>
                    </div>
                  )
                  return c.href ? (
                    <a key={c.label} href={c.href} className="block transition-opacity hover:opacity-80">
                      {inner}
                    </a>
                  ) : (
                    <div key={c.label}>{inner}</div>
                  )
                })}
              </div>
            </div>

            {/* Right: form */}
            <Reveal>
              <form
                onSubmit={onSubmit}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" placeholder="Your name" />
                  <Field label="Company" name="company" placeholder="Company name" required={false} />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Email" name="email" type="email" placeholder="you@email.com" />
                  <Field label="Phone" name="phone" placeholder="+91 ..." required={false} />
                </div>
                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Requirement
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your application..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-brand-sky/60 focus:bg-white/[0.09]"
                  />
                </div>
                <button type="submit" className="btn-primary mt-6 w-full">
                  {sent ? (
                    <>
                      Request Sent <CheckCircle2 size={18} />
                    </>
                  ) : (
                    <>
                      Send Request <Send size={16} />
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-white/40">
                  We'll get back to you within one business day.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', placeholder, required = true }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-brand-sky/60 focus:bg-white/[0.09]"
      />
    </div>
  )
}
