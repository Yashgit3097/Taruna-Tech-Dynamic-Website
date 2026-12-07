import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

function normalizeHref(href, label = '') {
  if (!href) return '/';
  const lowerLabel = label.trim().toLowerCase();
  if (lowerLabel === 'home' || href === '#home') return '/';
  if (lowerLabel === 'about' || href === '#about') return '/about';
  if (lowerLabel === 'services' || href === '#services' || href === '/#services') return '/services';
  if (
    lowerLabel === 'products' ||
    href === '#products' ||
    href === '/#products' ||
    href === '#why-choose' ||
    href === '/#why-choose'
  ) {
    return '/products';
  }
  if (lowerLabel === 'education' || href === '#education' || href === '/#education' || href === '#analytics' || href === '/#analytics') {
    return '/education';
  }
  if (lowerLabel === 'blog' || href === '#blog' || href === '/blog') {
    return '/blog';
  }
  if (lowerLabel === 'careers' || lowerLabel === 'career' || href === '#careers' || href === '/careers') {
    return '/careers';
  }
  if (lowerLabel === 'projects' || href === '#projects' || href === '/projects') {
    return '/projects';
  }
  if (
    lowerLabel === 'global' ||
    lowerLabel === 'global reach' ||
    href === '#global-reach' ||
    href === '/#global-reach' ||
    href === '/global'
  ) {
    return '/global';
  }
  if (lowerLabel === 'contact us' || href === '#contact' || href === '/contact') {
    return '/contact';
  }
  if (href.startsWith('#')) return `/${href}`;
  return href;
}

export default function Navbar({ settings, onNavigate, onApplyNow }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  function isRouteActive(target) {
    return (
      (target === '/' && location.pathname === '/' && !location.hash) ||
      (target === '/about' && location.pathname === '/about') ||
      (target === '/services' && (location.pathname === '/services' || location.pathname.startsWith('/services/'))) ||
      (target === '/products' && location.pathname === '/products') ||
      (target === '/projects' && (location.pathname === '/projects' || location.pathname.startsWith('/projects/'))) ||
      (target === '/education' && (location.pathname === '/education' || location.pathname.startsWith('/education/'))) ||
      (target === '/global' && location.pathname === '/global') ||
      (target === '/blog' && (location.pathname === '/blog' || location.pathname.startsWith('/blog/'))) ||
      (target === '/careers' && location.pathname === '/careers') ||
      (target.startsWith('/#') && location.pathname === '/' && location.hash === target.slice(1))
    );
  }

  function handleNavClick(e, rawHref, label = '') {
    e.preventDefault();
    setMobileOpen(false);
    const target = normalizeHref(rawHref, label);

    if (onNavigate) {
      onNavigate(target);
      return;
    }

    if (target.startsWith('/#')) {
      const hash = target.slice(1);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    navigate(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const navLinks = settings.navLinks || [];
  const isEducationPage = location.pathname === '/education' || location.pathname.startsWith('/education/');

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-[#070615]/85 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label={`${settings.brandName || 'Taruna Technology'} Home`}
            className="shrink-0"
          >
            <BrandLogo
              brandName={settings.brandName}
              brandSubtext={settings.brandSubtext}
              brandTagline={settings.brandTagline}
              logoUrl={settings.logoUrl}
              compact
            />
          </a>

          {/* Desktop Navigation with Smooth Hover Underline & Pill Glow */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((item) => {
              const target = normalizeHref(item.href, item.label);
              const isActive = isRouteActive(target);

              return (
                <a
                  key={item.label}
                  href={target}
                  data-glossy="true"
                  onClick={(e) => handleNavClick(e, item.href, item.label)}
                  className={`px-3 xl:px-3.5 py-2 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap border transition-all duration-200 ${
                    isActive
                      ? 'bg-white/10 border-white/20 text-white shadow-sm'
                      : 'border-transparent text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-purple-400/30 hover:shadow-[0_0_18px_rgba(168,85,247,0.2)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            {isEducationPage && (
              <button
                type="button"
                onClick={() => {
                  if (onApplyNow) {
                    onApplyNow();
                  } else {
                    handleNavClick({ preventDefault: () => {} }, '/education#courses-grid', 'Education');
                  }
                }}
                className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 px-4 lg:px-5 py-2.5 rounded-lg text-xs lg:text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                Apply Now
              </button>
            )}
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact', settings.navCtaLabel)}
              className="hidden sm:inline-flex items-center gap-1.5 btn-gradient px-4 lg:px-5 py-2.5 rounded-lg text-xs lg:text-sm font-semibold text-white shadow-lg shadow-pink-500/20 whitespace-nowrap"
            >
              {settings.navCtaLabel}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden relative w-10 h-10 rounded-xl glass-card border border-white/15 flex items-center justify-center text-slate-200 hover:text-white hover:border-purple-400/50 transition-all cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5 text-pink-300" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#04030c]/75 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-80 max-w-[85vw] h-full bg-[#0b0820]/95 backdrop-blur-2xl border-l border-purple-500/25 p-6 flex flex-col justify-between shadow-2xl animate-fade-slide-up overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <BrandLogo
                  brandName={settings.brandName}
                  brandSubtext={settings.brandSubtext}
                  brandTagline={settings.brandTagline}
                  logoUrl={settings.logoUrl}
                  compact
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {navLinks.map((item) => {
                  const target = normalizeHref(item.href, item.label);
                  const isActive = isRouteActive(target);

                  return (
                    <a
                      key={item.label}
                      href={target}
                      onClick={(e) => handleNavClick(e, item.href, item.label)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-purple-600/25 to-pink-600/20 border border-purple-400/35 text-white'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isActive ? 'text-pink-300 translate-x-0.5' : 'text-slate-500'
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              {isEducationPage && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    if (onApplyNow) {
                      onApplyNow();
                    } else {
                      handleNavClick({ preventDefault: () => {} }, '/education#courses-grid', 'Education');
                    }
                  }}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 px-5 py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 cursor-pointer"
                >
                  Apply Now <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact', settings.navCtaLabel)}
                className="w-full btn-gradient px-5 py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20"
              >
                {settings.navCtaLabel} <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-center text-[11px] tracking-[0.2em] uppercase text-slate-500">
                {settings.brandTagline}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
