import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import IconResolver from './IconResolver';

const COLOR_MAP = {
  purple: {
    icon: 'bg-purple-500/15 text-purple-300 border-purple-400/25',
    glow: 'hover:border-purple-400/45 hover:shadow-[0_12px_40px_-10px_rgba(168,85,247,0.3)]',
  },
  blue: {
    icon: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
    glow: 'hover:border-blue-400/45 hover:shadow-[0_12px_40px_-10px_rgba(59,130,246,0.3)]',
  },
  cyan: {
    icon: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    glow: 'hover:border-cyan-400/45 hover:shadow-[0_12px_40px_-10px_rgba(34,211,238,0.3)]',
  },
  emerald: {
    icon: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    glow: 'hover:border-emerald-400/45 hover:shadow-[0_12px_40px_-10px_rgba(16,185,129,0.3)]',
  },
  amber: {
    icon: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    glow: 'hover:border-amber-400/45 hover:shadow-[0_12px_40px_-10px_rgba(245,158,11,0.3)]',
  },
  pink: {
    icon: 'bg-pink-500/15 text-pink-300 border-pink-400/25',
    glow: 'hover:border-pink-400/45 hover:shadow-[0_12px_40px_-10px_rgba(236,72,153,0.3)]',
  },
  violet: {
    icon: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
    glow: 'hover:border-violet-400/45 hover:shadow-[0_12px_40px_-10px_rgba(139,92,246,0.3)]',
  },
  sky: {
    icon: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
    glow: 'hover:border-sky-400/45 hover:shadow-[0_12px_40px_-10px_rgba(14,165,233,0.3)]',
  },
};

export default function ServicesGrid({ services = [], columns = 'sm:grid-cols-2 lg:grid-cols-4', linkToServices = true }) {
  return (
    <div className={`grid ${columns} gap-5`}>
      {services.map((srv, idx) => {
        const c = COLOR_MAP[srv.color] || COLOR_MAP.purple;
        const card = (
          <div
            className={`glass-card rounded-2xl p-6 h-full border border-white/10 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1.5 ${c.glow}`}
          >
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${c.icon}`}>
              <IconResolver name={srv.icon || 'Code2'} className="w-5 h-5" />
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-white mb-2">{srv.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed line-clamp-4">{srv.description}</p>
          </div>
        );

        const slug = srv.slug || String(srv.title || srv.id).toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
        return (
          <Reveal key={srv.id ?? idx} delay={idx * 45}>
            {linkToServices ? (
              <Link to={`/services/${slug}`} className="block h-full">
                {card}
              </Link>
            ) : (
              card
            )}
          </Reveal>
        );
      })}
    </div>
  );
}
