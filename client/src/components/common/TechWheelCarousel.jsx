import { useEffect, useState } from 'react';
import { resolveMediaUrl } from '../../app/api/apiClient';

const DARK_LOGO_KEYWORDS = ['express', 'github', 'nextjs', 'socketio'];

function needsLightContrast(item) {
  const hay = `${item.name || ''} ${item.logoUrl || ''}`.toLowerCase();
  return DARK_LOGO_KEYWORDS.some((kw) => hay.includes(kw));
}

function SemicircleLogoNode({ item, angleDeg, radiusPx, compact }) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = item.logoUrl ? resolveMediaUrl(item.logoUrl) : '';
  const tooltipText = item.label || item.name;
  const invertLogo = needsLightContrast(item);

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        transform: `translate(-50%, -50%) rotate(${angleDeg}deg) translateY(-${radiusPx}px) rotate(-${angleDeg}deg)`,
      }}
    >
      {/* Pure CSS counter-rotation keeps every logo upright while the wheel spins clockwise */}
      <div className="animate-wheel-ccw">
        <div className="group/item relative flex flex-col items-center">
          {/* Floating Tooltip — visible ONLY while hovering over this logo */}
          <div
            role="tooltip"
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap px-3 py-1 rounded-full bg-[#120d29]/95 border border-purple-400/50 text-[11px] font-semibold text-white shadow-[0_6px_20px_rgba(168,85,247,0.45)] opacity-0 translate-y-1.5 group-hover/item:opacity-100 group-hover/item:translate-y-0 group-focus-within/item:opacity-100 group-focus-within/item:translate-y-0 transition-all duration-200"
          >
            {tooltipText}
          </div>

          <button
            type="button"
            aria-label={tooltipText}
            className={`${
              compact ? 'w-11 h-11 rounded-xl p-2' : 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl p-2.5'
            } glass-card border border-white/15 flex items-center justify-center cursor-pointer transition-all duration-300 ease-out group-hover/item:scale-120 group-hover/item:border-purple-400/65 group-hover/item:shadow-[0_0_26px_rgba(168,85,247,0.55)] focus:outline-none focus:border-purple-400`}
          >
            {src && !imgFailed ? (
              <img
                src={src}
                alt={item.name}
                width={compact ? 24 : 32}
                height={compact ? 24 : 32}
                loading="lazy"
                decoding="async"
                onError={() => setImgFailed(true)}
                className={`${
                  compact ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'
                } object-contain transition-transform duration-300 ${
                  invertLogo ? 'brightness-0 invert opacity-90' : ''
                }`}
              />
            ) : (
              <span className="font-display text-xs font-extrabold text-gradient">
                {(item.name || 'T').slice(0, 3).toUpperCase()}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TechWheelCarousel({ items = [], compact = false }) {
  const [radiusPx, setRadiusPx] = useState(compact ? 98 : 165);

  useEffect(() => {
    if (compact) {
      setRadiusPx(98);
      return;
    }
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 480) setRadiusPx(128);
      else if (w < 640) setRadiusPx(148);
      else setRadiusPx(175);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });
    return () => window.removeEventListener('resize', updateRadius);
  }, [compact]);

  if (!Array.isArray(items) || items.length === 0) return null;

  const wheelDiameter = radiusPx * 2 + 80;
  const stageHeight = compact ? radiusPx + 42 : radiusPx + 56;

  return (
    <div className={compact ? 'pt-3 w-full' : 'mt-5 w-full max-w-4xl mx-auto'}>
      {/* Semicircular Viewport (clips lower half cleanly) */}
      <div
        style={{ height: `${stageHeight}px` }}
        className="group/wheel relative w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]"
      >
        {/* Center Glow */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-64 h-64 rounded-full bg-purple-600/20 blur-[60px]"
        />

        {/* Rotating Circular Wheel anchored so top half forms a semicircle */}
        <div
          style={{
            width: `${wheelDiameter}px`,
            height: `${wheelDiameter}px`,
            top: `${stageHeight - wheelDiameter / 2}px`,
          }}
          className="absolute left-1/2 -translate-x-1/2 animate-wheel-cw group-hover/wheel:[animation-play-state:paused] group-hover/wheel:[&_.animate-wheel-ccw]:[animation-play-state:paused]"
        >
          {/* Decorative Orbit Rings */}
          <div
            style={{ inset: '40px' }}
            className="absolute rounded-full border border-dashed border-purple-400/25 pointer-events-none"
          />
          <div
            style={{ inset: '68px' }}
            className="absolute rounded-full border border-white/10 pointer-events-none"
          />

          {items.map((item, idx) => {
            const angleDeg = (360 / items.length) * idx;
            return (
              <SemicircleLogoNode
                key={`${item.name}-${idx}`}
                item={item}
                angleDeg={angleDeg}
                radiusPx={radiusPx}
                compact={compact}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
