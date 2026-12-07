import { resolveMediaUrl } from '../../app/api/apiClient';

export function CircuitTMark({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 72" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tarunaGrad" x1="0" y1="0" x2="64" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      {/* Left T-arm */}
      <path
        d="M8 10C8 7.8 9.8 6 12 6H27V44L17 54"
        stroke="url(#tarunaGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 10V18C8 20.2 9.8 22 12 22H21V42"
        stroke="url(#tarunaGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right T-arm */}
      <path
        d="M56 10C56 7.8 54.2 6 52 6H37V44L47 54"
        stroke="url(#tarunaGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 10V18C56 20.2 54.2 22 52 22H43V42"
        stroke="url(#tarunaGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center trace */}
      <path
        d="M32 14V58"
        stroke="url(#tarunaGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Circuit nodes */}
      <circle cx="15" cy="57" r="4" stroke="url(#tarunaGrad)" strokeWidth="3" fill="#070615" />
      <circle cx="32" cy="63" r="4" stroke="url(#tarunaGrad)" strokeWidth="3" fill="#070615" />
      <circle cx="49" cy="57" r="4" stroke="url(#tarunaGrad)" strokeWidth="3" fill="#070615" />
    </svg>
  );
}

export default function BrandLogo({
  brandName = 'TARUNA',
  brandSubtext = 'TECHNOLOGY',
  brandTagline = 'INSPIRING THE INTELLIGENCE',
  logoUrl = '',
  compact = false,
}) {
  if (logoUrl) {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-500/15 via-white/[0.08] to-pink-500/15 border border-purple-400/25 backdrop-blur-md shadow-[0_0_22px_rgba(168,85,247,0.22)] hover:border-purple-400/45 hover:shadow-[0_0_28px_rgba(236,72,153,0.3)] transition-all duration-300 ${
          compact ? 'px-3 py-1.5' : 'px-4 py-2'
        }`}
      >
        <img
          src={resolveMediaUrl(logoUrl)}
          alt={brandName}
          className={compact ? 'h-11 sm:h-12 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]' : 'h-14 sm:h-16 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]'}
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${
        compact
          ? 'px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-500/12 via-white/[0.05] to-blue-500/12 border border-purple-400/20 backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.18)] hover:border-purple-400/40 transition-all duration-300'
          : ''
      }`}
    >
      <CircuitTMark className={compact ? 'w-11 h-12' : 'w-12 h-14'} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.18em] bg-gradient-to-r from-pink-500 via-purple-400 to-blue-400 bg-clip-text text-transparent ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {brandName}
        </span>
        <span
          className={`font-display font-bold tracking-[0.22em] text-white mt-0.5 ${
            compact ? 'text-[10px]' : 'text-xs'
          }`}
        >
          {brandSubtext}
        </span>
        <span className="text-[8px] tracking-[0.22em] text-slate-400 mt-0.5 uppercase">
          {brandTagline}
        </span>
      </div>
    </div>
  );
}
