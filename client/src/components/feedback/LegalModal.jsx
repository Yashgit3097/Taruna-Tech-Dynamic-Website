import { useEffect } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckSquare,
  Cpu,
  CreditCard,
  FileEdit,
  FileText,
  Info,
  Lock,
  RefreshCw,
  Scale,
  Share2,
  Shield,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { resolveLegalDoc } from '../../data/legalDefaults';

const SECTION_ICONS = {
  CheckSquare,
  Cpu,
  Users,
  Shield,
  Briefcase,
  CreditCard,
  Share2,
  AlertTriangle,
  Info,
  Lock,
  XCircle,
  FileEdit,
  Scale,
  FileText,
};

export default function LegalModal({ type, settings, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!type) return null;

  const saved = type === 'privacy' ? settings?.privacyPolicy : settings?.termsOfService;
  const doc = resolveLegalDoc(type, saved);
  const copyright = settings?.footerCopyright || '© 2026 Taruna Technology. All rights reserved.';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#0d0a1f]/95 border border-purple-500/30 shadow-[0_25px_80px_rgba(0,0,0,0.75)] overflow-hidden animate-[fadeIn_0.2s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="px-6 py-5 border-b border-white/10 bg-[#120e29]/85 flex items-start justify-between gap-4 shrink-0">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-[10px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-2.5">
              <FileText className="w-3 h-3" />
              {doc.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {doc.title}
            </h2>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <RefreshCw className="w-3 h-3 text-purple-400" />
              Last Updated: <span className="text-slate-300 font-medium">{doc.lastUpdated}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {/* Highlight Pills */}
          {Array.isArray(doc.highlights) && doc.highlights.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pb-1">
              {doc.highlights.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  {item}
                </span>
              ))}
            </div>
          )}

          {/* Section Cards */}
          {doc.sections.map((section, idx) => {
            const IconComp = SECTION_ICONS[section.icon] || FileText;
            const bullets = Array.isArray(section.bullets) ? section.bullets.filter(Boolean) : [];

            return (
              <div
                key={idx}
                className="rounded-xl bg-[#13102b]/75 border border-white/[0.08] hover:border-purple-400/30 transition-colors p-5 space-y-3"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-white/[0.06]">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white">
                    {section.title}
                  </h3>
                </div>

                {section.intro && (
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {section.intro}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="space-y-1.5 pl-1">
                    {bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  section.noteType === 'callout' ? (
                    <div className="rounded-lg bg-amber-500/10 border border-amber-400/25 px-4 py-2.5 flex items-center gap-2.5 text-xs text-amber-300">
                      <CreditCard className="w-4 h-4 shrink-0 text-amber-400" />
                      <span>{section.note}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 leading-relaxed pt-0.5">
                      {section.note}
                    </p>
                  )
                )}
              </div>
            );
          })}

          {/* Bottom Last Updated Pill */}
          <div className="rounded-xl bg-[#0e1528]/80 border border-sky-400/20 px-4 py-3 flex items-center gap-2 text-xs text-slate-300">
            <RefreshCw className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>
              Last updated: <strong className="text-white">{doc.lastUpdated}</strong>
            </span>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-6 py-3.5 border-t border-white/10 bg-[#0b081b]/95 flex items-center justify-between gap-4 shrink-0">
          <span className="text-[11px] sm:text-xs text-slate-500 truncate">{copyright}</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
