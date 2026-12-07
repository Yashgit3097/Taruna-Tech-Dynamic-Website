import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { Reveal } from '../../../components/ui/Reveal';
import IconResolver from '../../../components/common/IconResolver';
import RequestDemoModal from '../components/RequestDemoModal';

const COLOR_STYLES = {
  purple: {
    iconBox: 'bg-purple-500/15 text-purple-300 border-purple-400/25',
    pill: 'bg-purple-500/15 text-purple-300 border-purple-400/25',
    check: 'text-purple-400',
    borderHover: 'hover:border-purple-500/40',
  },
  pink: {
    iconBox: 'bg-pink-500/15 text-pink-300 border-pink-400/25',
    pill: 'bg-pink-500/15 text-pink-300 border-pink-400/25',
    check: 'text-pink-400',
    borderHover: 'hover:border-pink-500/40',
  },
  blue: {
    iconBox: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
    pill: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
    check: 'text-blue-400',
    borderHover: 'hover:border-blue-500/40',
  },
  amber: {
    iconBox: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    pill: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    check: 'text-amber-400',
    borderHover: 'hover:border-amber-500/40',
  },
  cyan: {
    iconBox: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    pill: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    check: 'text-cyan-400',
    borderHover: 'hover:border-cyan-500/40',
  },
};

const HERO_PILLS = [
  { icon: 'LayoutGrid', label: 'ERP' },
  { icon: 'Users', label: 'CRM' },
  { icon: 'Code2', label: 'Custom Software' },
  { icon: 'Smartphone', label: 'Mobile Apps' },
  { icon: 'Globe', label: 'Dynamic Websites' },
];

export default function ProductsPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getProducts);
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (loading) {
    return <PageLoader />;
  }

  const settings = data?.settings;
  if (error || !settings || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">{error || 'Unable to load site content.'}</p>
          <Link to="/admin" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Go to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  const products = data?.products || [];

  const scrollToProduct = (idx) => {
    const el = document.getElementById(`product-card-${idx}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Software Products — Taruna Technology | ERP, CRM, Billing & Custom Apps"
        description="Ready-to-deploy enterprise software products built for scale: ERP Solutions, CRM Solutions, Billing System, Customized Software, and Dynamic Websites."
        path="/products"
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />
      <main>

      {/* 1. PRODUCTS HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {settings.productsHeroBgVideoUrl ? (
          <video
            key={settings.productsHeroBgVideoUrl}
            src={resolveMediaUrl(settings.productsHeroBgVideoUrl)}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-65 brightness-110"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/55 via-[#0b0820]/40 to-[#070615]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.16),transparent_65%)]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-medium text-slate-200 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              {settings.productsHeroBadge}
            </span>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.08] text-white mb-6">
              <span className="block">{settings.productsHeroTitle}</span>
              <span className="block text-gradient">{settings.productsHeroTitleHighlight}</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-9">
              {settings.productsHeroDescription}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {HERO_PILLS.map((pill, idx) => (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => scrollToProduct(Math.min(idx, Math.max(0, products.length - 1)))}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs font-medium text-slate-200 hover:border-purple-400/40 cursor-pointer"
                >
                  <IconResolver name={pill.icon} className="w-3.5 h-3.5 text-purple-300" />
                  {pill.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right Edge Quick Jump Pills */}
        <div className="hidden xl:flex flex-col gap-2.5 absolute right-6 top-1/2 -translate-y-1/2 z-20">
          {products.slice(0, 4).map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => scrollToProduct(idx)}
              className="px-3.5 py-2 rounded-xl glass-card text-[11px] font-semibold text-slate-200 hover:text-white hover:border-purple-400/40 text-left cursor-pointer"
            >
              {p.title}
            </button>
          ))}
        </div>
      </section>

      {/* 2. CORE SOFTWARE SOLUTIONS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-amber-400 mb-3">
              {settings.productsSectionEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              {settings.productsSectionTitle}{' '}
              <span className="text-gradient">{settings.productsSectionTitleHighlight}</span>
            </h2>
          </Reveal>

          <div className="space-y-8">
            {products.map((prod, idx) => {
              const style = COLOR_STYLES[prod.color] || COLOR_STYLES.purple;
              return (
                <Reveal key={prod.id} delay={idx * 70}>
                  <div
                    id={`product-card-${idx}`}
                    className={`glass-card rounded-3xl p-7 sm:p-9 grid lg:grid-cols-12 gap-8 items-center ${style.borderHover}`}
                  >
                    <div className="lg:col-span-5 space-y-5">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${style.iconBox}`}>
                          <IconResolver name={prod.icon} className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                              {prod.title}
                            </h3>
                            {prod.badge && (
                              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/25 border border-purple-400/40 text-[10px] font-bold text-purple-200">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                          <span className={`inline-block mt-1.5 px-3 py-0.5 rounded-full border text-[11px] font-medium ${style.pill}`}>
                            {prod.subtitle}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{prod.description}</p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(prod)}
                          className="btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                        >
                          Request Demo
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateWithLoader('/#consultation')}
                          className="glass-card inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
                        >
                          Get Quote
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-3.5">
                        KEY FEATURES
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {(prod.features || []).map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 flex items-center gap-2.5 text-xs text-slate-200"
                          >
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${style.check}`} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM 5-STAR CTA CARD */}
      <section className="py-16 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-10 sm:p-14 text-center">
            <div className="flex items-center justify-center gap-1 text-amber-400 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-3">
              {settings.productsCtaTitle}
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto mb-8">
              {settings.productsCtaSubtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => navigateWithLoader('/#consultation')}
                className="btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
              >
                Get Your Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateWithLoader('/services')}
                className="glass-card inline-flex items-center gap-1.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white cursor-pointer"
              >
                View All Services
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />

      {selectedProduct && (
        <RequestDemoModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
