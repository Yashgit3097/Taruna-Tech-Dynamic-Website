import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import ConsultationModal from '../feedback/ConsultationModal';
import LegalModal from '../feedback/LegalModal';

function SocialIcon({ platform = '' }) {
  const key = platform.trim().toLowerCase();
  if (key.includes('linkedin')) {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  if (key.includes('facebook')) {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
      </svg>
    );
  }
  if (key.includes('instagram') || key === 'insta') {
    return (
      <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (key.includes('twitter') || key === 'x') {
    return (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (key.includes('youtube')) {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  return <span className="text-xs font-bold uppercase">{platform.slice(0, 2)}</span>;
}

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
        : lowerLabel === 'careers' || lowerLabel === 'career' || href === '#careers' || href === '/careers'
        ? '/careers'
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
      <footer className="border-t border-purple-500/20 bg-[#050411] pt-12 sm:pt-16 pb-20 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
            <div className="col-span-2 lg:col-span-4 space-y-4">
              <BrandLogo
                brandName={settings.brandName}
                brandSubtext={settings.brandSubtext}
                brandTagline={settings.brandTagline}
                logoUrl={settings.logoUrl}
              />
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                {settings.footerDescription}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {(settings.socialLinks || [])
                  .filter((s) => s?.url && String(s.url).trim() !== '')
                  .map((s, idx) => {
                    const rawUrl = String(s.url).trim();
                    const href = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
                    return (
                      <a
                        key={s.platform || idx}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.platform}
                        title={s.platform}
                        className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-300 hover:text-white hover:border-purple-400/50 transition-all"
                      >
                        <SocialIcon platform={s.platform} />
                      </a>
                    );
                  })}
              </div>
            </div>

            <div className="col-span-1 lg:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-4 sm:mb-5">
                — SERVICES
              </h3>
              <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-slate-400">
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
                        className="hover:text-white transition-colors inline-block py-0.5"
                      >
                        {s.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-4 sm:mb-5">
                — QUICK LINKS
              </h3>
              <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-slate-400">
                {(settings.navLinks || []).map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href, item.label)}
                      className="hover:text-white transition-colors inline-block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-4 sm:mb-5">
                — CONTACT US
              </h3>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 sm:gap-5 lg:gap-2.5">
                <a
                  href={`tel:${String(settings.consultPhone || '').replace(/\s+/g, '')}`}
                  className="text-xs sm:text-sm text-slate-300 hover:text-white flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{settings.consultPhone}</span>
                </a>
                <a
                  href={`mailto:${settings.consultEmail || ''}`}
                  className="text-xs sm:text-sm text-slate-300 hover:text-white flex items-center gap-2.5 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{settings.consultEmail}</span>
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 pt-1">
                <div className="text-xs text-slate-400 space-y-1 rounded-xl bg-white/[0.02] border border-white/5 p-3 lg:p-0 lg:bg-transparent lg:border-0">
                  <p className="font-semibold text-white flex items-center gap-2">
                    <svg className="w-4 h-3 rounded-[2px] shrink-0 shadow-sm" viewBox="0 0 24 16" aria-hidden="true">
                      <rect width="24" height="5.33" y="0" fill="#FF9933" />
                      <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
                      <rect width="24" height="5.33" y="10.67" fill="#138808" />
                      <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.6" />
                      <circle cx="12" cy="8" r="0.4" fill="#000080" />
                    </svg>
                    <span>India</span>
                  </p>
                  <p className="leading-relaxed">{settings.footerIndiaAddress}</p>
                  <p className="text-pink-400">{settings.footerIndiaPhone}</p>
                </div>
                <div className="text-xs text-slate-400 space-y-1 rounded-xl bg-white/[0.02] border border-white/5 p-3 lg:p-0 lg:bg-transparent lg:border-0">
                  <p className="font-semibold text-white flex items-center gap-2">
                    <svg className="w-4 h-3 rounded-[2px] shrink-0 shadow-sm" viewBox="0 0 24 16" aria-hidden="true">
                      <rect width="24" height="16" fill="#FFFFFF" />
                      <rect width="24" height="2.28" y="0" fill="#B22234" />
                      <rect width="24" height="2.28" y="4.57" fill="#B22234" />
                      <rect width="24" height="2.28" y="9.14" fill="#B22234" />
                      <rect width="24" height="2.28" y="13.72" fill="#B22234" />
                      <rect width="10.5" height="9.14" x="0" y="0" fill="#3C3B6E" />
                      <circle cx="2.5" cy="2.3" r="0.6" fill="#FFFFFF" />
                      <circle cx="5.2" cy="2.3" r="0.6" fill="#FFFFFF" />
                      <circle cx="7.9" cy="2.3" r="0.6" fill="#FFFFFF" />
                      <circle cx="3.8" cy="4.6" r="0.6" fill="#FFFFFF" />
                      <circle cx="6.6" cy="4.6" r="0.6" fill="#FFFFFF" />
                      <circle cx="2.5" cy="6.9" r="0.6" fill="#FFFFFF" />
                      <circle cx="5.2" cy="6.9" r="0.6" fill="#FFFFFF" />
                      <circle cx="7.9" cy="6.9" r="0.6" fill="#FFFFFF" />
                    </svg>
                    <span>USA</span>
                  </p>
                  <p className="leading-relaxed">{settings.footerUsaAddress}</p>
                  <p className="text-pink-400">{settings.footerUsaPhone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-slate-400">
            <span>{settings.footerCopyright}</span>
            <span className="tracking-[0.18em] sm:tracking-[0.22em] uppercase text-slate-300">
              • {settings.footerTagline} •
            </span>
            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => setLegalType('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalType('terms')}
                className="hover:text-white transition-colors cursor-pointer"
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
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 group cursor-pointer overflow-visible"
        aria-label="Open Consultation Form"
      >
        <span className="pointer-events-none px-3 py-1.5 rounded-lg bg-[#120f28]/95 border border-purple-400/35 text-xs font-semibold text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200">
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
