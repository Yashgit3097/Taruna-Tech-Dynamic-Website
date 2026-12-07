import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Search } from 'lucide-react';
import { api, resolveMediaUrl } from '../../../app/api/apiClient';
import { usePageData } from '../../../hooks/usePageData';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import PageLoader from '../../../components/feedback/PageLoader';
import SeoHead from '../../../components/common/SeoHead';
import { CircuitLines, WireframeGlobe } from '../../../components/ui/BackgroundEffects';
import { Reveal } from '../../../components/ui/Reveal';
import IconResolver from '../../../components/common/IconResolver';

const COLOR_STYLES = {
  purple: { bg: 'bg-purple-500/15 text-purple-400', link: 'text-purple-400' },
  blue: { bg: 'bg-blue-500/15 text-blue-400', link: 'text-blue-400' },
  pink: { bg: 'bg-pink-500/15 text-pink-400', link: 'text-pink-400' },
  emerald: { bg: 'bg-emerald-500/15 text-emerald-400', link: 'text-emerald-400' },
  amber: { bg: 'bg-amber-500/15 text-amber-400', link: 'text-amber-400' },
  cyan: { bg: 'bg-cyan-500/15 text-cyan-400', link: 'text-cyan-400' },
  violet: { bg: 'bg-violet-500/15 text-violet-400', link: 'text-violet-400' },
  sky: { bg: 'bg-sky-500/15 text-sky-400', link: 'text-sky-400' },
};

const DEFAULT_STEPS = [
  {
    step: '01',
    tabLabel: 'Discover',
    phaseLabel: 'PHASE 01: INCEPTION & DISCOVERY',
    tags: 'Requirements • Workflow • Goals',
    title: 'Understand Your Business',
    description:
      'We dive deep into your operational processes, pain points, and commercial objectives to blueprint the optimal technology foundation.',
    pillars: [
      { title: 'Requirements Audit', desc: 'Comprehensive study of business logic, stakeholder needs, and operational bottlenecks.' },
      { title: 'Workflow Mapping', desc: 'Diagramming user journeys, role permissions, approval flows, and data handoffs.' },
      { title: 'Goal & KPI Alignment', desc: 'Defining crystal-clear performance benchmarks, milestone dates, and ROI metrics.' },
    ],
    deliverables: [
      'Scope of Work & Requirements Document',
      'Technical Feasibility Assessment',
      'Strategic Project Roadmap',
    ],
  },
];

export default function ServicesPage() {
  const { data, brand, contact, footerServices, loading, error, navigateWithLoader } = usePageData(api.getServices);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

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

  const services = data?.services || [];
  const processSteps =
    settings.servicesProcessSteps && settings.servicesProcessSteps.length > 0
      ? settings.servicesProcessSteps
      : DEFAULT_STEPS;
  const activeStep = processSteps[activeStepIdx] || processSteps[0];

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="IT Services & Solutions — Taruna Technology | ERP, CRM, Mobile & Web"
        description="Explore end-to-end IT services from Taruna Technology: customized software, mobile apps, ERP, CRM, SEO marketing, web hosting, and agile product delivery."
        path="/services"
      />
      <Navbar settings={brand} onNavigate={navigateWithLoader} />
      <main>

      {/* 1. SERVICES HERO + LIVE PERFORMANCE CARD */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
        {settings.servicesHeroBgVideoUrl ? (
          <>
            <video
              key={settings.servicesHeroBgVideoUrl}
              src={resolveMediaUrl(settings.servicesHeroBgVideoUrl)}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60 brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/60 via-[#0b0820]/45 to-[#070615]" />
          </>
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <WireframeGlobe />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.14),transparent_55%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-[11px] font-bold tracking-[0.2em] uppercase text-purple-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                {settings.servicesHeroBadge}
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] text-white mb-6">
                <span className="block">{settings.servicesHeroTitle}</span>
                <span className="block text-gradient">{settings.servicesHeroTitleHighlight}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mb-4">
                {settings.servicesHeroDescription}
              </p>
              <p className="text-xs sm:text-sm font-medium text-purple-300/90 mb-8">
                {settings.servicesHeroSubnote}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateWithLoader('/#consultation')}
                  className="btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
                >
                  Get Your Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#services-grid"
                  className="glass-card px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white hover:border-purple-400/40"
                >
                  Explore Services
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <div className="glass-card rounded-2xl p-6 shadow-2xl border border-white/10">
                {/* macOS Window Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-mono text-slate-400">taruna · performance</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    LIVE
                  </span>
                </div>

                {/* Top 2 Stat Boxes */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-purple-300">
                      {settings.servicesPerfStat1Value}
                    </div>
                    <p className="text-xs font-semibold text-white mt-1">{settings.servicesPerfStat1Label}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{settings.servicesPerfStat1Sub}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-cyan-300">
                      {settings.servicesPerfStat2Value}
                    </div>
                    <p className="text-xs font-semibold text-white mt-1">{settings.servicesPerfStat2Label}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{settings.servicesPerfStat2Sub}</p>
                  </div>
                </div>

                {/* Project Growth Chart */}
                <div className="mb-5">
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <span className="tracking-widest uppercase text-slate-400 font-semibold">PROJECT GROWTH</span>
                    <span className="text-purple-300 font-semibold">↑ {settings.servicesPerfRoi}</span>
                  </div>
                  <svg viewBox="0 0 360 80" className="w-full h-20 overflow-visible">
                    <defs>
                      <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 64 Q45 55 90 58 T180 42 T270 34 T360 12 L360 80 L0 80 Z"
                      fill="url(#growthFill)"
                    />
                    <path
                      d="M0 64 Q45 55 90 58 T180 42 T270 34 T360 12"
                      fill="none"
                      stroke="#c084fc"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="360" cy="12" r="4" fill="#e879f9" />
                  </svg>
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                  </div>
                </div>

                {/* Bottom Tags */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-purple-300 font-medium">
                      Enterprise Software
                    </span>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/25 text-cyan-300 font-medium">
                      AI &amp; Cloud
                    </span>
                  </div>
                  <span className="text-slate-500 text-[11px]">+9 more</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. SERVICES 3-COLUMN GRID */}
      <section id="services-grid" className="relative py-20 overflow-hidden">
        <CircuitLines />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => {
              const style = COLOR_STYLES[svc.color] || COLOR_STYLES.purple;
              return (
                <Reveal key={svc.id} delay={(idx % 3) * 80}>
                  <div className="glass-card rounded-2xl p-7 h-full flex flex-col justify-between group hover:-translate-y-1">
                    <div>
                      <div className={`w-11 h-11 rounded-xl ${style.bg} flex items-center justify-center mb-5`}>
                        <IconResolver name={svc.icon} className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2.5">{svc.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">{svc.description}</p>
                    </div>
                    <Link
                      to={`/services/${svc.slug || svc.id}`}
                      onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${style.link} group-hover:gap-2.5 transition-all`}
                    >
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK — INTERACTIVE 6-STEP PROCESS */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-[11px] font-bold tracking-[0.2em] uppercase text-purple-300 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              {settings.servicesProcessBadge}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              {settings.servicesProcessTitle}{' '}
              <span className="text-gradient block">{settings.servicesProcessTitleHighlight}</span>
            </h2>
            <p className="text-sm text-slate-400">{settings.servicesProcessSubtitle}</p>
          </Reveal>

          {/* 6 Interactive Step Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {processSteps.map((st, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'btn-gradient text-white shadow-lg shadow-pink-500/25'
                      : 'glass-card text-slate-300 hover:text-white'
                  }`}
                >
                  <span className={`text-[11px] px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20' : 'bg-white/5 text-slate-400'}`}>
                    {st.step}
                  </span>
                  {st.tabLabel}
                  {isActive && (
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-pink-500" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div
            key={activeStep.step}
            className="glass-card rounded-3xl p-7 sm:p-10 border border-purple-500/30 shadow-2xl transition-all duration-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-purple-500/25 border border-purple-400/30 flex items-center justify-center text-purple-200">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300">
                    {activeStep.phaseLabel}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Step {activeStep.step} of {String(processSteps.length).padStart(2, '0')}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                {activeStep.tags}
              </span>
            </div>

            <div className="mb-8">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3 flex items-baseline gap-3">
                <span className="text-purple-400">{activeStep.step}</span>
                <span>{activeStep.title}</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
                {activeStep.description}
              </p>
            </div>

            <div className="mb-8">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 flex items-center gap-2 mb-4">
                <Layers className="w-3.5 h-3.5 text-purple-400" />
                KEY FOCUS PILLARS
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {(activeStep.pillars || []).map((pillar, pIdx) => (
                  <div key={pIdx} className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="w-6 h-6 rounded-md bg-purple-500/20 text-purple-300 text-xs font-bold flex items-center justify-center">
                        {pIdx + 1}
                      </span>
                      <h4 className="text-sm font-bold text-white">{pillar.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 flex items-center gap-1.5 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  KEY DELIVERABLES
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {(activeStep.deliverables || []).map((del, dIdx) => (
                    <span
                      key={dIdx}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {del}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigateWithLoader('/#consultation')}
                className="btn-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white cursor-pointer"
              >
                Discuss This Phase
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA CARD */}
      <section className="py-16 px-4 sm:px-6">
        <Reveal>
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-10 sm:p-14 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mb-3">
              {settings.servicesCtaTitle}
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto mb-8">
              {settings.servicesCtaSubtitle}
            </p>
            <button
              type="button"
              onClick={() => navigateWithLoader('/#consultation')}
              className="btn-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white cursor-pointer"
            >
              {settings.servicesCtaButtonLabel || 'Get Your Consultation'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>
      </main>

      <Footer settings={{ ...brand, ...contact }} services={footerServices} onNavigate={navigateWithLoader} />
    </div>
  );
}
