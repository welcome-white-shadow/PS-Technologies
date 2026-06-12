import { useState } from 'react'

// Image with graceful fallback (branded gradient + icon) and a loading shimmer.
export default function SmartImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  icon: Icon,
}) {
  const [status, setStatus] = useState('loading') // loading | ok | error

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {status !== 'ok' && (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-brand-navy to-brand-ink">
          {status === 'loading' ? (
            <div className="absolute inset-0 -translate-x-full animate-[shine_1.4s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          ) : (
            Icon && <Icon className="text-white/25" size={46} />
          )}
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setStatus('ok')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-cover transition-all duration-700 ${
          status === 'ok' ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
      <style>{`
        @keyframes shine { 100% { transform: translateX(100%); } }
      `}</style>
    </div>
  )
}
