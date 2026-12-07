import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { api } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import IconResolver from '../../../components/common/IconResolver';
import ConsultationModal from '../../../components/feedback/ConsultationModal';

const COLOR_STYLES = {
  purple: { iconBox: 'bg-purple-500/15 text-purple-300 border-purple-400/25', check: 'text-purple-400' },
  blue: { iconBox: 'bg-blue-500/15 text-blue-300 border-blue-400/25', check: 'text-blue-400' },
  pink: { iconBox: 'bg-pink-500/15 text-pink-300 border-pink-400/25', check: 'text-pink-400' },
  emerald: { iconBox: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25', check: 'text-emerald-400' },
  amber: { iconBox: 'bg-amber-500/15 text-amber-300 border-amber-400/25', check: 'text-amber-400' },
  cyan: { iconBox: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25', check: 'text-cyan-400' },
  violet: { iconBox: 'bg-violet-500/15 text-violet-300 border-violet-400/25', check: 'text-violet-400' },
  sky: { iconBox: 'bg-sky-500/15 text-sky-300 border-sky-400/25', check: 'text-sky-400' },
};

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'Understanding your requirements and business goals',
  },
  {
    num: '02',
    title: 'Planning',
    desc: 'Creating detailed project roadmap and architecture',
  },
  {
    num: '03',
    title: 'Development',
    desc: 'Agile development with regular progress updates',
  },
  {
    num: '04',
    title: 'Delivery',
    desc: 'Testing, deployment, and ongoing support',
  },
];

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const fetcher = useCallback(() => api.getServiceBySlug(slug), [slug]);
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(fetcher);
  const [consultOpen, setConsultOpen] = useState(false);

  if (loading) {
    return <PageLoader />;
  }

  const service = data?.service;
  const allServices = data?.allServices || footerServices || [];

  if (error || !service || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md space-y-4">
          <h2 className="text-xl font-bold text-white">Service Not Found</h2>
          <p className="text-sm text-slate-400">{error || 'Unable to load service details.'}</p>
          <Link to="/services" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const theme = COLOR_STYLES[service.color] || COLOR_STYLES.purple;
  const offers = Array.isArray(service.offers) && service.offers.length > 0 ? service.offers : [];

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title={`${service.title} — Taruna Technology | IT Services`}
        description={service.description}
        path={`/services/${service.slug}`}
        keywords={`${service.title}, IT services, custom software development, enterprise solutions, Taruna Technology`}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.description,
            provider: {
              '@type': 'Organization',
              name: 'Taruna Technology',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com'}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com'}/services` },
              { '@type': 'ListItem', position: 3, name: service.title, item: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatechnology.com'}/services/${service.slug}` },
            ],
          },
        ]}
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />

      <main className="pt-26 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 mb-8">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-slate-200 font-medium">{service.title}</span>
          </nav>

          {/* 2-Column Layout */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3 space-y-5 lg:sticky lg:top-24">
              <div className="glass-card rounded-2xl p-4 border border-white/10 space-y-2">
                <div className="px-3 pt-1 pb-2 text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400">
                  ALL SERVICES
                </div>
                <div className="space-y-1">
                  {allServices.map((item) => {
                    const itemSlug = item.slug || String(item.id);
                    const isActive = item.id === service.id || itemSlug === slug;
                    return (
                      <Link
                        key={item.id}
                        to={`/services/${itemSlug}`}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-purple-500/20 border border-purple-400/35 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                        }`}
                      >
                        <IconResolver
                          name={item.icon || 'Code2'}
                          className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-purple-300' : 'text-slate-500'}`}
                        />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-3">
                <h3 className="font-display text-sm font-bold text-white">Need This Service?</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Get a consultation and custom quote for your project.
                </p>
                <button
                  type="button"
                  onClick={() => setConsultOpen(true)}
                  className="w-full btn-gradient py-2.5 px-4 rounded-xl text-xs font-semibold text-white cursor-pointer"
                >
                  Get Your Quote
                </button>
              </div>
            </aside>

            {/* Right Main Content */}
            <div className="lg:col-span-9 space-y-6 animate-fade-slide-up">
              {/* 1. Service Header Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${theme.iconBox}`}>
                    <IconResolver name={service.icon || 'Code2'} className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                      {service.title}
                    </h1>
                    <p className="text-xs sm:text-sm font-medium text-purple-300 mt-0.5">
                      {service.subtitle || 'Professional IT Service — Taruna Technology'}
                    </p>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* 2. What We Offer */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-5">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">What We Offer</h2>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {offers.map((offer, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3.5 flex items-center gap-3 hover:border-purple-400/35 transition-colors"
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${theme.check}`} />
                      <span className="text-xs sm:text-sm text-slate-200">{offer}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Our Development Process */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 space-y-5">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">Our Development Process</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {PROCESS_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="rounded-xl bg-white/[0.03] border border-white/10 p-5 text-center space-y-2 hover:border-purple-400/35 transition-colors"
                    >
                      <div className="font-display text-2xl font-extrabold text-purple-400">{step.num}</div>
                      <h3 className="font-display text-sm font-bold text-white">{step.title}</h3>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Ready to Get Started CTA */}
              <div className="glass-card rounded-2xl p-7 sm:p-9 border border-purple-500/20 text-center space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  Ready to Get Started?
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Contact us today for a consultation and let us build the perfect {service.title.toLowerCase()} solution for your business.
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setConsultOpen(true)}
                    className="btn-gradient px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
                  >
                    Get Your Consultation <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    to="/contact"
                    className="px-6 py-3 rounded-xl glass-card text-xs sm:text-sm font-semibold text-slate-200 hover:text-white"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}
