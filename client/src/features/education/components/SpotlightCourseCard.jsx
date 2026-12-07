import { useRef, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import IconResolver from '../../../components/common/IconResolver';

const COLOR_MAP = {
  purple: {
    glow: 'rgba(168, 85, 247, 0.24)',
    shadow: '0 20px 45px -12px rgba(168, 85, 247, 0.32)',
    iconBox: 'bg-purple-500/15 text-purple-300 border-purple-400/25',
    badge: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
    tag: 'bg-purple-500/10 text-purple-300 border-purple-400/20',
    link: 'text-purple-400',
  },
  violet: {
    glow: 'rgba(139, 92, 246, 0.24)',
    shadow: '0 20px 45px -12px rgba(139, 92, 246, 0.32)',
    iconBox: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
    badge: 'bg-violet-500/20 text-violet-200 border-violet-400/35',
    tag: 'bg-violet-500/10 text-violet-300 border-violet-400/20',
    link: 'text-violet-400',
  },
  blue: {
    glow: 'rgba(59, 130, 246, 0.24)',
    shadow: '0 20px 45px -12px rgba(59, 130, 246, 0.32)',
    iconBox: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
    badge: 'bg-blue-500/20 text-blue-200 border-blue-400/35',
    tag: 'bg-blue-500/10 text-blue-300 border-blue-400/20',
    link: 'text-blue-400',
  },
  cyan: {
    glow: 'rgba(6, 182, 212, 0.24)',
    shadow: '0 20px 45px -12px rgba(6, 182, 212, 0.32)',
    iconBox: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35',
    tag: 'bg-cyan-500/10 text-cyan-300 border-cyan-400/20',
    link: 'text-cyan-400',
  },
  emerald: {
    glow: 'rgba(16, 185, 129, 0.24)',
    shadow: '0 20px 45px -12px rgba(16, 185, 129, 0.32)',
    iconBox: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
    tag: 'bg-emerald-500/10 text-emerald-300 border-emerald-400/20',
    link: 'text-emerald-400',
  },
  sky: {
    glow: 'rgba(14, 165, 233, 0.24)',
    shadow: '0 20px 45px -12px rgba(14, 165, 233, 0.32)',
    iconBox: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
    badge: 'bg-sky-500/20 text-sky-200 border-sky-400/35',
    tag: 'bg-sky-500/10 text-sky-300 border-sky-400/20',
    link: 'text-sky-400',
  },
  amber: {
    glow: 'rgba(245, 158, 11, 0.22)',
    shadow: '0 20px 45px -12px rgba(245, 158, 11, 0.28)',
    iconBox: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    badge: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
    tag: 'bg-amber-500/10 text-amber-300 border-amber-400/20',
    link: 'text-amber-400',
  },
  pink: {
    glow: 'rgba(236, 72, 153, 0.24)',
    shadow: '0 20px 45px -12px rgba(236, 72, 153, 0.32)',
    iconBox: 'bg-pink-500/15 text-pink-300 border-pink-400/25',
    badge: 'bg-pink-500/20 text-pink-200 border-pink-400/35',
    tag: 'bg-pink-500/10 text-pink-300 border-pink-400/20',
    link: 'text-pink-400',
  },
};

export default function SpotlightCourseCard({ course, onExplore }) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const theme = COLOR_MAP[course.color] || COLOR_MAP.purple;

  function handleMouseMove(e) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onExplore?.(course)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExplore?.(course);
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        boxShadow: hovered ? theme.shadow : 'none',
        transform: hovered ? 'translateY(-6px) scale(1.03)' : 'translateY(0) scale(1)',
      }}
      className="relative rounded-2xl bg-[#100d24]/80 backdrop-blur-xl border border-white/10 p-6 h-full flex flex-col justify-between overflow-hidden transition-all duration-300 group cursor-pointer"
    >
      {/* Mouse-tracking glossy radial spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${theme.glow}, transparent 65%)`,
        }}
      />

      {/* Mouse-tracking specular glass sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.08), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-2 mb-5">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${theme.iconBox}`}>
            <IconResolver name={course.icon} className="w-5 h-5" />
          </div>
          {course.badge && (
            <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${theme.badge}`}>
              {course.badge}
            </span>
          )}
        </div>

        <h3 className="font-display text-base sm:text-lg font-bold text-white mb-2">{course.title}</h3>
        <p className="text-xs text-slate-400 leading-relaxed mb-4">{course.description}</p>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-300">
            <Clock className="w-3 h-3" />
            {course.duration}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-300">
            {course.level}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {(course.tags || []).map((tag, idx) => (
            <span
              key={idx}
              className={`px-2 py-0.5 rounded-md border text-[10px] font-medium ${theme.tag}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <span
        className={`relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold ${theme.link} group-hover:gap-2.5 transition-all`}
      >
        Explore Course <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </div>
  );
}
