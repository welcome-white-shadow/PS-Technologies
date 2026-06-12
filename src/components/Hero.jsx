import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react'
import SmartImage from './SmartImage.jsx'
import { PILLARS, IMAGES } from '../data/content.js'

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-ink pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy via-brand-ink to-brand-ink" />
      <div className="absolute inset-0 bg-grid-navy bg-[size:42px_42px] opacity-40" />
      <div className="blob left-[-10%] top-[-10%] h-[460px] w-[460px] bg-brand-bright/40 animate-float" />
      <div className="blob right-[-8%] top-[20%] h-[420px] w-[420px] bg-brand-sky/30" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        {/* Left copy */}
        <div>
          <motion.div variants={fade} initial="hidden" animate="show" custom={0}>
            <span className="eyebrow !border-white/20 !bg-white/5 !text-brand-sky">
              <Sparkles size={14} /> Innovative Adhesive Coated Product Solutions
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Bonding{' '}
            <span className="bg-gradient-to-r from-brand-sky to-brand-bright bg-clip-text text-transparent">
              Excellence
            </span>
            <br />
            Across Industries
          </motion.h1>

          <motion.p
            variants={fade}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
          >
            Your trusted partner for{' '}
            <span className="font-semibold text-white">Bonding, Sealing, Shielding & Protection</span>{' '}
            — serving all industrial segments with custom-engineered, high-performance adhesive solutions.
          </motion.p>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#products" className="btn-primary">
              Explore Products <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-ghost !border-white/20 !bg-white/5 !text-white hover:!text-brand-sky">
              Talk to an Expert
            </a>
          </motion.div>

          {/* Pillar chips */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-9 flex flex-wrap gap-2.5"
          >
            {PILLARS.map((p) => (
              <span
                key={p.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white/75 backdrop-blur"
              >
                <p.icon size={15} className="text-brand-sky" />
                {p.label}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-7 inline-flex items-center gap-2 text-sm text-white/55"
          >
            <ShieldCheck size={16} className="text-brand-sky" />
            ISO-Certified Quality Processes • Serving India & Globally
          </motion.div>
        </div>

        {/* Right visual: bento image collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative"
        >
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-brand-bright/30 via-brand-blue/10 to-transparent blur-3xl" />

          <div className="relative grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-10">
              <CollageImg src={IMAGES.heroElectronics} alt="Electronics" label="Electronics" className="h-44 sm:h-52" delay={0.45} />
              <CollageImg src={IMAGES.heroMedical} alt="Medical devices" label="Medical" className="h-36 sm:h-44" delay={0.6} />
            </div>
            <div className="space-y-4">
              <CollageImg src={IMAGES.heroAutomotive} alt="Automotive" label="Automotive" className="h-36 sm:h-44" delay={0.55} />
              <CollageImg src={IMAGES.heroRobotics} alt="Industrial robotics" label="Manufacturing" className="h-44 sm:h-52" delay={0.7} />
            </div>
          </div>

          {/* Floating glass badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-white/15 bg-brand-ink/80 px-5 py-3 text-center shadow-glow backdrop-blur-xl"
          >
            <div className="font-display text-sm font-bold text-white">Custom-Engineered Solutions</div>
            <div className="text-[11px] uppercase tracking-wider text-brand-sky">Serving all industrial segments</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function CollageImg({ src, alt, label, className, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 shadow-card ${className}`}
    >
      <SmartImage src={src} alt={alt} className="h-full w-full" imgClassName="group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/10 to-transparent" />
      <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
        {label}
      </span>
    </motion.div>
  )
}
