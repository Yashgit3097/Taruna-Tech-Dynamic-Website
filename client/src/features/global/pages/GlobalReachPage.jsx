import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MessageSquare } from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { CountUpText, Reveal } from '../../../components/ui/Reveal';
import { CircuitLines, WireframeGlobe } from '../../../components/ui/BackgroundEffects';
import IconResolver from '../../../components/common/IconResolver';
import ServicesGrid from '../../../components/common/ServicesGrid';
import ConsultationModal from '../../../components/feedback/ConsultationModal';

const COLOR_MAP = {
  purple: {
    dot: 'bg-purple-400',
    sub: 'text-purple-400',
    icon: 'bg-purple-500/15 text-purple-300 border-purple-400/25',
    bar: 'bg-purple-400',
    glow: 'hover:border-purple-400/45 hover:shadow-[0_12px_40px_-10px_rgba(168,85,247,0.3)]',
  },
  blue: {
    dot: 'bg-blue-400',
    sub: 'text-blue-400',
    icon: 'bg-blue-500/15 text-blue-300 border-blue-400/25',
    bar: 'bg-blue-400',
    glow: 'hover:border-blue-400/45 hover:shadow-[0_12px_40px_-10px_rgba(59,130,246,0.3)]',
  },
  cyan: {
    dot: 'bg-cyan-400',
    sub: 'text-cyan-400',
    icon: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    bar: 'bg-cyan-400',
    glow: 'hover:border-cyan-400/45 hover:shadow-[0_12px_40px_-10px_rgba(34,211,238,0.3)]',
  },
  emerald: {
    dot: 'bg-emerald-400',
    sub: 'text-emerald-400',
    icon: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    bar: 'bg-emerald-400',
    glow: 'hover:border-emerald-400/45 hover:shadow-[0_12px_40px_-10px_rgba(16,185,129,0.3)]',
  },
  amber: {
    dot: 'bg-amber-400',
    sub: 'text-amber-400',
    icon: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    bar: 'bg-amber-400',
    glow: 'hover:border-amber-400/45 hover:shadow-[0_12px_40px_-10px_rgba(245,158,11,0.3)]',
  },
  pink: {
    dot: 'bg-pink-400',
    sub: 'text-pink-400',
    icon: 'bg-pink-500/15 text-pink-300 border-pink-400/25',
    bar: 'bg-pink-400',
    glow: 'hover:border-pink-400/45 hover:shadow-[0_12px_40px_-10px_rgba(236,72,153,0.3)]',
  },
};

export default function GlobalReachPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getGlobal);
  const [consultOpen, setConsultOpen] = useState(false);

  if (loading) {
    return <PageLoader />;
  }

  const settings = data?.settings;
  if (error || !settings || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">{error || 'Unable to load Global Reach content.'}</p>
          <Link to="/admin" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Go to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  const hubs = settings.presenceHubs || [];
  const reusableServices = footerServices.length > 0 ? footerServices : settings.globalServices || [];
  const standards = settings.globalStandards || [];
  const impactStats = settings.impactStats || [];
  const partnerPillars = settings.partnerPillars || [];
  const heroPills = settings.heroPills || [];
  const ctaPills = settings.ctaPills || [];

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Global Reach — Taruna Technology | International Software & ERP Delivery"
        description={settings.heroDesc1}
        path="/global"
        keywords="Global software company India, custom ERP worldwide, Taruna Technology global reach"
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative min-h-[88vh] flex items-center pt-28 pb-20 overflow-hidden">
          {settings.heroBgVideoUrl ? (
            <video
              key={settings.heroBgVideoUrl}
              src={resolveMediaUrl(settings.heroBgVideoUrl)}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-55 brightness-110"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/65 via-[#0b0820]/50 to-[#070615]" />
          <div className="absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-purple-600/15 blur-[130px] pointer-events-none" />
          <div className="absolute -right-24 top-1/2 -translate-y-1/2 hidden xl:block opacity-75">
            <WireframeGlobe />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <Reveal>
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-[11px] font-semibold tracking-wider uppercase text-cyan-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    {settings.heroBadge}
                  </span>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] text-white mt-5">
                    <span className="block">{settings.heroTitle1}</span>
                    <span className="block text-amber-400">{settings.heroTitleHighlight}</span>
                    <span className="block">{settings.heroTitle2}</span>
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-5">
                    {settings.heroDesc1}
                  </p>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mt-3">
                    {settings.heroDesc2}
                  </p>

                  <div className="flex flex-wrap gap-2.5 mt-6">
                    {heroPills.map((pill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-xs font-medium text-slate-200"
                      >
                        <IconResolver name={pill.icon || 'Globe'} className="w-3.5 h-3.5 text-purple-300" />
                        {pill.text}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-7">
                    <button
                      type="button"
                      onClick={() => setConsultOpen(true)}
                      className="btn-gradient px-6 py-3 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
                    >
                      Request a Consultation <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to="/services"
                      className="px-6 py-3 rounded-xl glass-card text-sm font-semibold text-slate-200 hover:text-white inline-flex items-center gap-2"
                    >
                      Explore Services <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              {/* Right Column: Live Global Presence List */}
              <div className="lg:col-span-6">
                <Reveal delay={140}>
                  <div className="glass-card rounded-3xl p-6 sm:p-7 border border-white/10 space-y-4">
                    <div className="text-center text-[11px] font-bold tracking-[0.26em] uppercase text-slate-400 pb-2 border-b border-white/10">
                      GLOBAL PRESENCE
                    </div>

                    <div className="space-y-2.5">
                      {hubs.map((hub, idx) => {
                        const c = COLOR_MAP[hub.color] || COLOR_MAP.purple;
                        return (
                          <div
                            key={idx}
                            className="rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 flex items-center justify-between gap-3 hover:border-purple-400/35 hover:bg-white/[0.05] transition-all duration-300"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className={`w-2 h-2 rounded-full shrink-0 ${c.dot} animate-pulse`} />
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-white truncate">{hub.name}</div>
                                <div className={`text-[11px] truncate ${c.sub}`}>{hub.subtitle}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                              {hub.flagUrl ? (
                                <img
                                  src={resolveMediaUrl(hub.flagUrl)}
                                  alt={`${hub.name} flag`}
                                  className="w-7 h-5 rounded object-cover border border-white/15 shadow-sm"
                                  loading="lazy"
                                />
                              ) : (
                                <span className="text-lg">{hub.flag}</span>
                              )}
                              <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold tracking-wider text-slate-300">
                                {hub.status || 'ACTIVE'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <p className="text-center text-[11px] text-slate-400 pt-1">
                      Serving clients across 35+ Countries worldwide
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 2. GLOBAL PRESENCE COUNTRY CARDS */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-amber-400">
                  {settings.presenceEyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 leading-tight">
                  <span className="block">{settings.presenceTitle}</span>
                  <span className="block text-amber-400">{settings.presenceTitleHighlight}</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
                  {settings.presenceSubtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hubs.map((hub, idx) => {
                const c = COLOR_MAP[hub.color] || COLOR_MAP.purple;
                return (
                  <Reveal key={idx} delay={idx * 45}>
                    <div
                      className={`glass-card rounded-2xl p-6 sm:p-7 h-full border border-white/10 transition-all duration-300 hover:-translate-y-1 ${c.glow}`}
                    >
                      <div className="flex items-center gap-3.5 mb-4">
                        {hub.flagUrl ? (
                          <img
                            src={resolveMediaUrl(hub.flagUrl)}
                            alt={`${hub.name} flag`}
                            className="w-11 h-8 rounded-md object-cover border border-white/15 shadow-md shrink-0"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-3xl">{hub.flag}</span>
                        )}
                        <div>
                          <h3 className="font-display text-lg font-bold text-white">{hub.name}</h3>
                          <p className={`text-xs font-semibold ${c.sub}`}>{hub.subtitle}</p>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{hub.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. GLOBAL SOFTWARE SERVICES & SOLUTIONS */}
        <section className="py-20 relative overflow-hidden">
          <CircuitLines />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-amber-400">
                  {settings.servicesEyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 leading-tight">
                  <span className="block">{settings.servicesTitle}</span>
                  <span className="block text-amber-400">{settings.servicesTitleHighlight}</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
                  {settings.servicesSubtitle}
                </p>
              </div>
            </Reveal>

            <ServicesGrid services={reusableServices} />
          </div>
        </section>

        {/* 4. BUILT FOR GLOBAL ENTERPRISE STANDARDS */}
        <section className="py-20 relative overflow-hidden">
          <CircuitLines />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-amber-400">
                  {settings.standardsEyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 leading-tight">
                  <span className="block">{settings.standardsTitle}</span>
                  <span className="block text-amber-400">{settings.standardsTitleHighlight}</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
                  {settings.standardsSubtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {standards.map((std, idx) => {
                const c = COLOR_MAP[std.color] || COLOR_MAP.purple;
                return (
                  <Reveal key={idx} delay={idx * 70}>
                    <div
                      className={`glass-card blog-card-interactive rounded-2xl p-6 h-full border border-white/10 relative overflow-hidden ${c.glow}`}
                    >
                      <span className="absolute right-4 top-3 font-display text-5xl font-extrabold text-white/[0.04] select-none pointer-events-none">
                        {std.number}
                      </span>
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${c.icon}`}>
                        <IconResolver name={std.icon || 'ShieldCheck'} className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-white mb-2">{std.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{std.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. GLOBAL IMPACT NUMBERS */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-amber-400">
                  {settings.impactEyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 leading-tight">
                  <span className="block">{settings.impactTitle}</span>
                  <span className="block text-amber-400">{settings.impactTitleHighlight}</span>
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {impactStats.map((st, idx) => (
                <Reveal key={idx} delay={idx * 65}>
                  <div className="glass-card blog-card-interactive rounded-2xl p-6 text-center border border-white/10 h-full flex flex-col items-center justify-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 mb-1">
                      <IconResolver name={st.icon || 'Globe'} className="w-5 h-5" />
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      <CountUpText value={st.value} />
                    </div>
                    <p className="text-xs text-slate-400">{st.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. TRUSTED GLOBAL SOFTWARE DEVELOPMENT PARTNER */}
        <section className="py-20 relative overflow-hidden">
          <CircuitLines />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-amber-400">
                  {settings.partnerEyebrow}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-3 leading-tight">
                  <span className="block">{settings.partnerTitle}</span>
                  <span className="block text-amber-400">{settings.partnerTitleHighlight}</span>
                </h2>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-6">
              {partnerPillars.map((pil, idx) => {
                const c = COLOR_MAP[pil.color] || COLOR_MAP.purple;
                return (
                  <Reveal key={idx} delay={idx * 80}>
                    <div
                      className={`glass-card blog-card-interactive rounded-2xl p-7 border border-white/10 h-full ${c.glow}`}
                    >
                      <div className={`w-1 h-7 rounded-full mb-4 ${c.bar}`} />
                      <h3 className="font-display text-lg font-bold text-white mb-2.5">{pil.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{pil.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. BOTTOM CONSULTATION CTA */}
        <section className="py-16 pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-purple-500/25 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.16),transparent_70%)] pointer-events-none" />
                <div className="relative z-10 space-y-5">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <Briefcase className="w-3.5 h-3.5" />
                    {settings.ctaBadge}
                  </span>

                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
                    <span className="block">{settings.ctaTitle}</span>
                    <span className="block text-amber-400">{settings.ctaTitleHighlight}</span>
                  </h2>

                  <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
                    {settings.ctaSubtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => setConsultOpen(true)}
                      className="btn-gradient px-6 py-3 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer"
                    >
                      Request a Consultation <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to="/contact"
                      className="px-6 py-3 rounded-xl glass-card text-sm font-semibold text-slate-200 hover:text-white inline-flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" /> Contact Us
                    </Link>
                  </div>

                  {ctaPills.length > 0 && (
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5">
                      {ctaPills.map((pill, idx) => (
                        <span
                          key={idx}
                          className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-300"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}
