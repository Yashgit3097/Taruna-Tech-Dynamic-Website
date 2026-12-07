import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import ConsultationModal from '../feedback/ConsultationModal';
import LegalModal from '../feedback/LegalModal';

export default function Footer({ settings, services = [], onNavigate }) {
  const [consultOpen, setConsultOpen] = useState(false);
  const [legalType, setLegalType] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  function go(e, href, label = '') {
    e.preventDefault();
    const lowerLabel = label.trim().toLowerCase();
    const normalized =
      lowerLabel === 'home' || href === '#home'
        ? '/'
        : lowerLabel === 'about' || href === '#about'
        ? '/about'
        : lowerLabel === 'services' || href === '#services' || href === '/#services'
        ? '/services'
        : lowerLabel === 'products' ||
          href === '#products' ||
          href === '/#products' ||
          href === '#why-choose' ||
          href === '/#why-choose'
        ? '/products'
        : lowerLabel === 'education' || href === '#education' || href === '/#education' || href === '#analytics' || href === '/#analytics'
        ? '/education'
        : lowerLabel === 'blog' || href === '#blog' || href === '/blog'
        ? '/blog'
        : lowerLabel === 'projects' || href === '#projects' || href === '/projects'
        ? '/projects'
        : lowerLabel === 'global' ||
          lowerLabel === 'global reach' ||
          href === '#global-reach' ||
          href === '/#global-reach' ||
          href === '/global'
        ? '/global'
        : lowerLabel === 'contact us' || href === '#contact' || href === '/contact'
        ? '/contact'
        : href.startsWith('#')
        ? `/${href}`
        : href;
    if (onNavigate) {
      onNavigate(normalized);
      return;
    }
    if (normalized.startsWith('/#') && location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.querySelector(normalized.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 150);
    } else if (normalized.startsWith('/#')) {
      document.querySelector(normalized.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(normalized);
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <>
      <footer className="border-t border-purple-500/20 bg-[#050411] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo
                brandName={settings.brandName}
                brandSubtext={settings.brandSubtext}
                brandTagline={settings.brandTagline}
                logoUrl={settings.logoUrl}
              />
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                {settings.footerDescription}
              </p>
              <div className="flex items-center gap-2.5 pt-2">
                {(settings.socialLinks || []).map((s, idx) => (
                  <a
                    key={idx}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-xs font-bold uppercase text-slate-300 hover:text-white"
                  >
                    {s.platform.slice(0, 2)}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-5">
                — SERVICES
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
                {services.map((s) => {
                  const sSlug =
                    s.slug ||
                    String(s.title || s.id)
                      .toLowerCase()
                      .trim()
                      .replace(/[^a-z0-9\s-]/g, '')
                      .replace(/\s+/g, '-');
                  return (
                    <li key={s.id}>
                      <Link
                        to={`/services/${sSlug}`}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                        className="hover:text-white transition-colors"
                      >
                        {s.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-5">
                — QUICK LINKS
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
                {(settings.navLinks || []).map((item) => (
                  <li key={item.label}>
                    <a href={item.href} onClick={(e) => go(e, item.href, item.label)} className="hover:text-white transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-5">
                — CONTACT US
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                {settings.consultPhone}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                {settings.consultEmail}
              </p>
              <div className="text-xs text-slate-400 space-y-1 pt-1">
                <p className="font-semibold text-white">🇮🇳 India</p>
                <p className="leading-relaxed">{settings.footerIndiaAddress}</p>
                <p className="text-pink-400">{settings.footerIndiaPhone}</p>
              </div>
              <div className="text-xs text-slate-400 space-y-1 pt-1">
                <p className="font-semibold text-white">🇺🇸 USA</p>
                <p className="leading-relaxed">{settings.footerUsaAddress}</p>
                <p className="text-pink-400">{settings.footerUsaPhone}</p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <span>{settings.footerCopyright}</span>
            <span className="tracking-[0.22em] uppercase text-slate-400">
              • {settings.footerTagline} •
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalType('privacy')}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalType('terms')}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING CONSULTATION BUTTON */}
      <button
        type="button"
        onClick={() => setConsultOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 group cursor-pointer"
        aria-label="Open Consultation Form"
      >
        <span className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-[#120f28] border border-white/10 text-xs font-semibold text-white shadow-lg">
          Consultation
        </span>
        <span className="w-12 h-12 rounded-full btn-gradient flex items-center justify-center text-white shadow-xl shadow-purple-500/30 group-hover:scale-110 transition-transform">
          <MessageSquare className="w-5 h-5" />
        </span>
      </button>

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} services={services} />
      {legalType && <LegalModal type={legalType} settings={settings} onClose={() => setLegalType(null)} />}
    </>
  );
}
