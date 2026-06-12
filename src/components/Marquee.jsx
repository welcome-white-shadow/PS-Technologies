const ITEMS = [
  'Bonding',
  'Sealing',
  'Shielding',
  'Protection',
  'EMI / RFI',
  'Die-Cutting',
  'Thermal Management',
  'VHB Bonding',
  'Conductive Tapes',
  'Surface Protection',
]

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="relative -mt-px overflow-hidden border-y border-brand-navy/10 bg-white py-5">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
        {loop.map((t, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand-navy/70">
              {t}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
