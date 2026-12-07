import { ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminSectionBanner({ title, description, locationLabel, livePath = '/' }) {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-purple-500/25 bg-gradient-to-r from-purple-600/10 via-transparent to-pink-600/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-[11px] font-semibold text-purple-200">
          <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0" />
          <span>Updates on: {locationLabel}</span>
        </div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white">{title}</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">{description}</p>
      </div>

      {livePath && (
        <Link
          to={livePath}
          target="_blank"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white shrink-0 transition-colors"
        >
          Preview Live Page <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}
