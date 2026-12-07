export default function PageLoader({ message = 'Loading Experience...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 bg-[#070615] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_58%)]" />
      <div className="pointer-events-none absolute w-80 h-80 rounded-full bg-pink-600/10 blur-[100px]" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6">
        {/* Orbiting Dual-Ring Logo Emblem */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Outer dashed orbit ring */}
          <div className="absolute inset-0 rounded-full border border-dashed border-purple-400/35 animate-spin-slow" />

          {/* Inner gradient spinner ring */}
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-pink-500 border-r-purple-500/70 border-b-cyan-400/60 animate-spin" />

          {/* Center frosted emblem */}
          <div className="w-20 h-20 rounded-full bg-[#100d24]/90 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-[0_0_35px_rgba(168,85,247,0.35)] p-3">
            <img
              src="/logo.png"
              alt="Taruna Technology"
              className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(236,72,153,0.45)]"
            />
          </div>
        </div>

        {/* Brand Name */}
        <div className="flex flex-col items-center text-center leading-none">
          <span className="font-display text-2xl font-extrabold tracking-[0.22em] text-gradient">
            TARUNA
          </span>
          <span className="font-display text-[10px] font-bold tracking-[0.32em] text-slate-300 mt-1">
            TECHNOLOGY
          </span>
        </div>

        {/* Smooth Sliding Progress Bar + Message */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="w-44 h-1 rounded-full bg-white/10 overflow-hidden">
            <div className="w-2/5 h-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 animate-loader-slide" />
          </div>
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-slate-400">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
