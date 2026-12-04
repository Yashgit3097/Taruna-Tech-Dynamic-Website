import { useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';

function normalizeHref(href) {
  if (!href) return '/';
  if (href === '#home') return '/';
  if (href === '#about') return '/about';
  if (href === '#services' || href === '/#services') return '/services';
  if (href.startsWith('#')) return `/${href}`;
  return href;
}

export default function Navbar({ settings, onNavigate }) {
  const location = useLocation();
  const navigate = useNavigate();

  function handleNavClick(e, rawHref) {
    e.preventDefault();
    const target = normalizeHref(rawHref);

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

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#070615]/85 backdrop-blur-xl border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="/" onClick={(e) => handleNavClick(e, '/')}>
          <BrandLogo
            brandName={settings.brandName}
            brandSubtext={settings.brandSubtext}
            brandTagline={settings.brandTagline}
            logoUrl={settings.logoUrl}
            compact
          />
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {(settings.navLinks || []).map((item) => {
            const target = normalizeHref(item.href);
            const isActive =
              (target === '/' && location.pathname === '/' && !location.hash) ||
              (target === '/about' && location.pathname === '/about') ||
              (target === '/services' && location.pathname === '/services') ||
              (target.startsWith('/#') && location.pathname === '/' && location.hash === target.slice(1));

            return (
              <a
                key={item.label}
                href={target}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white/10 border border-white/15 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href={normalizeHref(settings.navCtaHref)}
          onClick={(e) => handleNavClick(e, settings.navCtaHref || '/#consultation')}
          className="btn-gradient px-5 py-2.5 rounded-lg text-sm font-semibold text-white shadow-lg shadow-pink-500/20"
        >
          {settings.navCtaLabel}
        </a>
      </div>
    </header>
  );
}
