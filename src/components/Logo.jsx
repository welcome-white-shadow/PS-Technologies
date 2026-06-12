// Recreated PS Technologies wordmark (SVG, no image asset required).
export default function Logo({ light = false, className = '' }) {
  const text = light ? '#ffffff' : '#0b1e4d'
  const sub = light ? 'rgba(255,255,255,0.7)' : '#1d63d2'
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-bright to-brand-navy shadow-glow">
        <span className="font-display text-lg font-extrabold italic tracking-tight text-white">
          PS
        </span>
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-brand-sky/80 blur-[2px]" />
      </div>
      <div className="leading-none">
        <div
          className="font-display text-lg font-extrabold tracking-tight"
          style={{ color: text }}
        >
          PS TECHNOLOGIES
        </div>
        <div
          className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: sub }}
        >
          Innovating Tomorrow
        </div>
      </div>
    </div>
  )
}
